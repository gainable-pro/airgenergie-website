import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import Stripe from 'stripe';
import {
  applyRefreshedAdminCookies,
  logAdminAudit,
  serverIngest,
  verifyAdminRequest,
} from '@/lib/admin-auth';
import { estimateDistanceFromMiramasKm } from '@/lib/acquisition-math';
import {
  buildMaintenanceReminderEmail,
  isEligibleMaintenanceEquipment,
} from '@/lib/maintenance-reminders';
import { normalizeNameKey, syncBookingsToEquipments } from '@/lib/maintenance-reminders-server';

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  // Synchronise automatiquement toutes les réservations payées (antérieures + nouvelles) dans l'échéancier
  await syncBookingsToEquipments(ctx.db);

  const [customersRes, equipmentsRes, leadsRes] = await Promise.all([
    ctx.db.from('am_customers').select('*').order('ltv_net_ttc', { ascending: false }),
    ctx.db.from('am_customer_equipments').select('*').order('next_recommended_date', { ascending: true }),
    ctx.db.from('leads').select('*').order('created_at', { ascending: false }).limit(200),
  ]);

  const customers = customersRes.data || [];
  const equipments = equipmentsRes.data || [];
  const paidCustomers = customers.filter((c) => c.paid_bookings_count > 0);
  const recurringCustomers = paidCustomers.filter((c) => c.paid_bookings_count >= 2);
  const avgLtvTTC =
    paidCustomers.length > 0
      ? Math.round(
          (paidCustomers.reduce((a, c) => a + Number(c.ltv_net_ttc || 0), 0) / paidCustomers.length) * 100
        ) / 100
      : 0;

  const eligibleEquipmentsCount = equipments.filter((eq) => isEligibleMaintenanceEquipment(eq)).length;

  const res = NextResponse.json({
    customers,
    equipments,
    leads: leadsRes.data || [],
    summary: {
      totalCustomers: customers.length,
      paidCustomersCount: paidCustomers.length,
      recurringCustomersCount: recurringCustomers.length,
      recurringRatePct:
        paidCustomers.length > 0 ? Math.round((recurringCustomers.length / paidCustomers.length) * 1000) / 10 : 0,
      avgLtvTTC,
      equipmentsTrackedCount: equipments.length,
      eligibleEquipmentsCount,
    },
  });
  return applyRefreshedAdminCookies(res, ctx);
}

export async function POST(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();

  if (body.action === 'update_lead_status' && body.leadId) {
    const { error } = await ctx.db.from('leads').update({ status: body.status }).eq('id', body.leadId);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  // Synchronisation complète des réservations & clients Stripe (24 mois + liste complète des Clients Stripe pour récupérer 100% des e-mails)
  if (body.action === 'sync_stripe_full_year') {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json({ error: 'STRIPE_SECRET_KEY absente dans les variables serveur.' }, { status: 400 });
    }
    const stripe = new Stripe(stripeKey, { apiVersion: '2024-06-20' });
    const twoYearsAgoUnix = Math.floor((Date.now() - 730 * 24 * 60 * 60 * 1000) / 1000);

    // 0. Récupérer TOUS les clients Stripe (stripe.customers.list) pour compléter 100% des e-mails manquants
    const { data: localCustomers } = await ctx.db
      .from('am_customers')
      .select('id, full_name, email, stripe_customer_id');

    const localByNormName = new Map<string, Array<{ id: string; email: string | null; stripe_customer_id: string | null }>>();
    const localByStripeId = new Map<string, { id: string; email: string | null }>();
    for (const lc of localCustomers || []) {
      const nk = normalizeNameKey(lc.full_name);
      if (nk) {
        const list = localByNormName.get(nk) || [];
        list.push(lc);
        localByNormName.set(nk, list);
      }
      if (lc.stripe_customer_id) {
        localByStripeId.set(lc.stripe_customer_id, lc);
      }
    }

    let emailsBackfilled = 0;
    let scannedStripeCustomers = 0;
    for await (const sc of stripe.customers.list({ limit: 100 })) {
      scannedStripeCustomers++;
      const scEmail = sc.email ? sc.email.trim().toLowerCase() : '';
      if (!scEmail) continue;

      const candidateNames = [normalizeNameKey(sc.name), normalizeNameKey(sc.description)].filter(Boolean);
      const matchedIds = new Set<string>();

      const byId = localByStripeId.get(sc.id);
      if (byId && !byId.email) matchedIds.add(byId.id);

      for (const cn of candidateNames) {
        const list = localByNormName.get(cn) || [];
        for (const lc of list) {
          if (!lc.email) matchedIds.add(lc.id);
        }
      }

      for (const cid of matchedIds) {
        const { error } = await ctx.db
          .from('am_customers')
          .update({ email: scEmail, stripe_customer_id: sc.id })
          .eq('id', cid);
        if (!error) emailsBackfilled++;
      }

      if (scannedStripeCustomers >= 2000) break;
    }

    let scannedSessions = 0;
    let syncedPaid = 0;
    let syncedCharges = 0;
    const seenPaymentIntents = new Set<string>();

    // 1. Toutes les Checkout Sessions payées sur 24 mois (site Next.js)
    for await (const s of stripe.checkout.sessions.list({
      limit: 100,
      created: { gte: twoYearsAgoUnix },
      expand: ['data.payment_intent.latest_charge.balance_transaction', 'data.invoice'],
    })) {
      scannedSessions++;
      if (s.payment_status !== 'paid') continue;

      const meta = s.metadata || {};
      const gross = (s.amount_total || 0) / 100;
      const pi = s.payment_intent && typeof s.payment_intent === 'object' ? s.payment_intent : null;
      const ch = pi?.latest_charge && typeof pi.latest_charge === 'object' ? pi.latest_charge : null;
      const bt = ch?.balance_transaction && typeof ch.balance_transaction === 'object' ? ch.balance_transaction : null;
      const inv = s.invoice && typeof s.invoice === 'object' ? s.invoice : null;

      if (pi?.id) seenPaymentIntents.add(pi.id);
      if (ch?.id) seenPaymentIntents.add(ch.id);

      const fee = bt ? (bt.fee || 0) / 100 : 0;
      const refunded = ch ? (ch.amount_refunded || 0) / 100 : 0;
      const net = Math.round((gross - refunded - fee) * 100) / 100;
      const ht = Math.round(((gross - refunded) / 1.2) * 100) / 100;
      const city = meta.clientVille || s.customer_details?.address?.city || 'Miramas';
      const distKm = estimateDistanceFromMiramasKm(city);

      const payStatus =
        refunded >= gross && gross > 0 ? 'refunded' : refunded > 0 ? 'partially_refunded' : 'paid';

      await serverIngest('upsert_booking_payment', {
        stripe_session_id: s.id,
        stripe_payment_intent_id: pi?.id || '',
        stripe_charge_id: ch?.id || '',
        stripe_invoice_id: inv?.id || '',
        service_id: meta.serviceId || 'preventive',
        service_name: meta.serviceName || 'Entretien climatisation',
        composition: meta.composition || '',
        is_vrv: meta.isVrv === 'true',
        duration_mins: parseInt(meta.durationMins || '45', 10) || 45,
        travel_mins: Math.max(20, Math.round(distKm * 0.9)),
        distance_km: distKm,
        scheduled_date: meta.date || new Date(s.created * 1000).toISOString().slice(0, 10),
        time_slot: meta.timeSlot || '',
        client_name: meta.clientNom || s.customer_details?.name || 'Client',
        client_email: meta.clientEmail || s.customer_details?.email || '',
        client_phone: meta.clientTelephone || s.customer_details?.phone || '',
        client_city: city,
        amount_quoted_ttc: Number(meta.totalAmount || gross || 0),
        amount_paid_ttc: gross,
        amount_ht: ht,
        amount_refunded_ttc: refunded,
        stripe_fee_eur: fee,
        amount_net_collected_eur: net,
        payment_status: payStatus,
        intervention_status: payStatus === 'refunded' ? 'cancelled' : 'scheduled',
        funnel_step: 7,
        acquisition_channel: meta.acquisitionChannel || 'organic_or_direct_historical',
        invoice_pdf_url: inv?.invoice_pdf || '',
        hosted_invoice_url: inv?.hosted_invoice_url || '',
        booked_at: new Date(s.created * 1000).toISOString(),
        raw_metadata: meta,
      });

      syncedPaid++;
      if (scannedSessions >= 1500) break;
    }

    // 2. Toutes les Charges Stripe payées sur 12 mois hors Checkout Sessions (ex: anciennes réservations Wix avant oct. 2026)
    const inferServiceFromCharge = (desc: string, amountEur: number): { id: string; name: string } => {
      const d = (desc || '').toLowerCase();
      if (d.includes('diag')) return { id: 'diagnostic', name: desc || 'Diagnostic & Rapport de panne' };
      if (d.includes('curat') || d.includes('vapeur') || Math.round(amountEur) === 192) {
        return { id: 'curative', name: desc || 'Entretien de climatisation curatif' };
      }
      if (d.includes('gainable') || Math.round(amountEur) === 220) {
        return { id: 'gainable', name: desc || 'Entretien climatisation Gainable' };
      }
      if (d.includes('tri-split') || d.includes('trisplit')) {
        return { id: 'tri-split', name: desc || 'Tri-split Entretien de climatisation' };
      }
      if (d.includes('double') || d.includes('bi-split') || d.includes('bisplit')) {
        return { id: 'double-split', name: desc || 'Double-split Entretien de climatisation' };
      }
      if (d.includes('pac') || d.includes('pompe')) {
        return { id: 'pac-air-eau', name: desc || 'Entretien Pompe à Chaleur Air/Eau' };
      }
      if (d.includes('vmc') || Math.round(amountEur) === 230) {
        return { id: 'entretien-vmc', name: desc || 'Entretien annuel VMC' };
      }
      if (d.includes('console')) {
        return { id: 'console', name: desc || 'Entretien de climatisation console' };
      }
      if (d.includes('cassette')) {
        return { id: 'cassette', name: desc || 'Entretien de climatisation cassette' };
      }
      if (d.includes('vrv') || d.includes('drv')) {
        return { id: 'vrv-drv', name: desc || 'Entretien Système VRV / DRV' };
      }
      return { id: 'preventive', name: desc || 'Entretien de climatisation préventif' };
    };

    let scannedCharges = 0;
    for await (const ch of stripe.charges.list({
      limit: 100,
      created: { gte: twoYearsAgoUnix },
      expand: ['data.balance_transaction', 'data.customer'],
    })) {
      scannedCharges++;
      if (!ch.paid || ch.status !== 'succeeded') continue;
      const piId = typeof ch.payment_intent === 'string' ? ch.payment_intent : ch.payment_intent?.id || '';
      const stripeCust = ch.customer && typeof ch.customer === 'object' && !('deleted' in ch.customer) ? ch.customer : null;

      const email =
        ch.billing_details?.email ||
        ch.receipt_email ||
        stripeCust?.email ||
        ch.metadata?.clientEmail ||
        '';
      const name = ch.billing_details?.name || stripeCust?.name || ch.metadata?.clientNom || 'Client Stripe';

      // Enrichit l'e-mail manquant d'un client existant si on l'a trouvé sur Stripe (même si déjà importé)
      if (email && name && name !== 'Client Stripe') {
        await ctx.db
          .from('am_customers')
          .update({ email: email.trim().toLowerCase() })
          .is('email', null)
          .ilike('full_name', name.trim());
      }

      if (seenPaymentIntents.has(ch.id) || (piId && seenPaymentIntents.has(piId))) continue;
      if (!email && name === 'Client Stripe') continue;

      const gross = (ch.amount || 0) / 100;
      const refunded = (ch.amount_refunded || 0) / 100;
      const bt = ch.balance_transaction && typeof ch.balance_transaction === 'object' ? ch.balance_transaction : null;
      const fee = bt ? (bt.fee || 0) / 100 : 0;
      const net = Math.round((gross - refunded - fee) * 100) / 100;
      const ht = Math.round(((gross - refunded) / 1.2) * 100) / 100;
      const city = ch.metadata?.clientVille || ch.billing_details?.address?.city || 'Miramas';
      const distKm = estimateDistanceFromMiramasKm(city);
      const inferred = inferServiceFromCharge(ch.description || ch.metadata?.serviceName || '', gross);
      const payStatus =
        refunded >= gross && gross > 0 ? 'refunded' : refunded > 0 ? 'partially_refunded' : 'paid';

      await serverIngest('upsert_booking_payment', {
        stripe_session_id: `ch_${ch.id}`,
        stripe_payment_intent_id: piId,
        stripe_charge_id: ch.id,
        stripe_invoice_id: '',
        service_id: ch.metadata?.serviceId || inferred.id,
        service_name: ch.metadata?.serviceName || inferred.name,
        composition: ch.metadata?.composition || '',
        is_vrv: inferred.id === 'vrv-drv',
        duration_mins: 45,
        travel_mins: Math.max(20, Math.round(distKm * 0.9)),
        distance_km: distKm,
        scheduled_date: ch.metadata?.date || new Date(ch.created * 1000).toISOString().slice(0, 10),
        time_slot: ch.metadata?.timeSlot || '',
        client_name: name,
        client_email: email,
        client_phone: ch.billing_details?.phone || ch.metadata?.clientTelephone || '',
        client_city: city,
        amount_quoted_ttc: gross,
        amount_paid_ttc: gross,
        amount_ht: ht,
        amount_refunded_ttc: refunded,
        stripe_fee_eur: fee,
        amount_net_collected_eur: net,
        payment_status: payStatus,
        intervention_status: payStatus === 'refunded' ? 'cancelled' : 'scheduled',
        funnel_step: 7,
        acquisition_channel: 'stripe_historical_charge',
        invoice_pdf_url: ch.receipt_url || '',
        hosted_invoice_url: ch.receipt_url || '',
        booked_at: new Date(ch.created * 1000).toISOString(),
        raw_metadata: ch.metadata || {},
      });

      syncedCharges++;
      if (scannedCharges >= 1500) break;
    }

    // Déduplique et synchronise am_bookings -> am_customer_equipments immédiatement après import
    const eqSync = await syncBookingsToEquipments(ctx.db);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SYNC_STRIPE_FULL_YEAR', 'am_stripe_payments', null, {
      scannedStripeCustomers,
      emailsBackfilled,
      scannedSessions,
      syncedPaid,
      scannedCharges,
      syncedCharges,
      deduplicated: eqSync.deduplicated,
    });

    return applyRefreshedAdminCookies(
      NextResponse.json({
        ok: true,
        scanned: scannedSessions + scannedCharges,
        syncedPaid: syncedPaid + syncedCharges,
        syncedSessions: syncedPaid,
        syncedHistoricalCharges: syncedCharges,
        emailsBackfilled,
        deduplicated: eqSync.deduplicated,
      }),
      ctx
    );
  }

  // Mise à jour de la programmation d'un équipement (forfait/lien cible ou date anniversaire)
  if (body.action === 'update_equipment_schedule' && body.equipmentId) {
    const patch: Record<string, any> = {};
    if (body.recommendedServiceId) patch.recommended_service_id = String(body.recommendedServiceId);
    if (body.nextRecommendedDate) patch.next_recommended_date = String(body.nextRecommendedDate);

    if (Object.keys(patch).length === 0) {
      return NextResponse.json({ error: 'Aucune modification fournie.' }, { status: 400 });
    }

    const { error } = await ctx.db
      .from('am_customer_equipments')
      .update(patch)
      .eq('id', body.equipmentId);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_EQUIPMENT_SCHEDULE', 'am_customer_equipments', body.equipmentId, patch);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  // Mise à jour directe de l'e-mail d'un client depuis le planificateur
  if (body.action === 'update_customer_email' && body.customerId && typeof body.email === 'string') {
    const cleanEmail = body.email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return NextResponse.json({ error: 'Adresse e-mail invalide.' }, { status: 400 });
    }
    const { error } = await ctx.db
      .from('am_customers')
      .update({ email: cleanEmail })
      .eq('id', body.customerId);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_CUSTOMER_EMAIL', 'am_customers', body.customerId, {
      email: cleanEmail,
    });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, email: cleanEmail }), ctx);
  }

  // Envoi manuel d'un rappel d'entretien conforme CNIL/RGPD (avec règle Curatif -> Préventif & personnalisation libre)
  if (body.action === 'send_retention_reminder' && body.equipmentId) {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: 'RESEND_API_KEY manquante.' }, { status: 500 });
    }

    const { data: eq } = await ctx.db
      .from('am_customer_equipments')
      .select('*')
      .eq('id', body.equipmentId)
      .single();
    if (!eq) return NextResponse.json({ error: 'Équipement introuvable' }, { status: 404 });

    if (!isEligibleMaintenanceEquipment(eq)) {
      return NextResponse.json(
        { error: 'Envoi bloqué : cette prestation (Diagnostic / Devis / Dépannage) est exclue des rappels d’entretien.' },
        { status: 400 }
      );
    }

    const { data: cust } = await ctx.db
      .from('am_customers')
      .select('*')
      .eq('id', eq.customer_id)
      .single();

    let recipientEmail = (cust?.email || '').trim().toLowerCase();
    if (typeof body.overrideEmail === 'string' && body.overrideEmail.trim().includes('@')) {
      recipientEmail = body.overrideEmail.trim().toLowerCase();
      if (cust && (!cust.email || cust.email.toLowerCase() !== recipientEmail)) {
        await ctx.db.from('am_customers').update({ email: recipientEmail }).eq('id', cust.id);
      }
    }

    if (!cust || !recipientEmail) {
      return NextResponse.json({ error: 'Ce client ne possède pas d’adresse e-mail enregistrée. Saisissez-la dans « Aperçu & Éditer ».' }, { status: 400 });
    }
    if (cust.marketing_opt_out) {
      return NextResponse.json(
        { error: 'Envoi bloqué : ce client s’est désinscrit des communications commerciales (RGPD).' },
        { status: 403 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.airgenergie.fr';
    const built = buildMaintenanceReminderEmail(eq, { ...cust, email: recipientEmail }, baseUrl, {
      subject: typeof body.customSubject === 'string' ? body.customSubject : undefined,
      customPlainMessage: typeof body.customPlainMessage === 'string' ? body.customPlainMessage : undefined,
      targetServiceSlug: typeof body.targetServiceSlug === 'string' ? body.targetServiceSlug : undefined,
    });

    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'Air G Énergie <contact@airgenergie.com>',
      to: [recipientEmail],
      replyTo: 'contact@airgenergie.fr',
      subject: built.subject,
      headers: {
        'List-Unsubscribe': `<${built.unsubscribeUrl}>`,
      },
      html: built.html,
    });

    await ctx.db
      .from('am_customer_equipments')
      .update({
        last_reminder_sent_at: new Date().toISOString(),
        reminder_status: 'sent',
      })
      .eq('id', eq.id);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SEND_RETENTION_REMINDER', 'am_customer_equipments', eq.id, {
      customer_id: cust.id,
      is_curative_to_preventive: built.isCurativeToPreventive,
      target_service: built.targetServiceSlug,
    });

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  // Exécution manuelle de tous les rappels arrivés à échéance (J-2 mois avant anniversaire)
  if (body.action === 'run_due_reminders') {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: 'RESEND_API_KEY manquante.' }, { status: 500 });
    }

    const [equipmentsRes, customersRes] = await Promise.all([
      ctx.db.from('am_customer_equipments').select('*').neq('reminder_status', 'sent'),
      ctx.db.from('am_customers').select('*'),
    ]);

    const customersMap = new Map<string, any>();
    for (const c of customersRes.data || []) customersMap.set(c.id, c);

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.airgenergie.fr';
    const resend = new Resend(process.env.RESEND_API_KEY);
    let sentCount = 0;

    for (const eq of equipmentsRes.data || []) {
      if (!isEligibleMaintenanceEquipment(eq)) continue;
      const cust = customersMap.get(eq.customer_id);
      if (!cust || !cust.email || cust.marketing_opt_out) continue;

      const built = buildMaintenanceReminderEmail(eq, cust, baseUrl);
      if (!built.schedule.isDueNow) continue;

      await resend.emails.send({
        from: 'Air G Énergie <contact@airgenergie.com>',
        to: [cust.email],
        replyTo: 'contact@airgenergie.fr',
        subject: built.subject,
        headers: {
          'List-Unsubscribe': `<${built.unsubscribeUrl}>`,
        },
        html: built.html,
      });

      await ctx.db
        .from('am_customer_equipments')
        .update({
          last_reminder_sent_at: new Date().toISOString(),
          reminder_status: 'sent',
        })
        .eq('id', eq.id);

      sentCount++;
    }

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'RUN_DUE_RETENTION_REMINDERS', 'am_customer_equipments', null, {
      sentCount,
    });

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, sentCount }), ctx);
  }

  return NextResponse.json({ error: 'Action invalide' }, { status: 400 });
}
