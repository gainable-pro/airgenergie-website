import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { applyRefreshedAdminCookies, logAdminAudit, verifyAdminRequest } from '@/lib/admin-auth';

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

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

  // Envoi unitaire validé manuellement d'un rappel d'entretien conforme CNIL/RGPD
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

    const { data: cust } = await ctx.db
      .from('am_customers')
      .select('*')
      .eq('id', eq.customer_id)
      .single();

    if (!cust || !cust.email) {
      return NextResponse.json({ error: 'Ce client ne possède pas d’adresse e-mail enregistrée.' }, { status: 400 });
    }
    if (cust.marketing_opt_out) {
      return NextResponse.json(
        { error: 'Envoi bloqué : ce client s’est désinscrit des communications commerciales (RGPD).' },
        { status: 403 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.airgenergie.fr';
    const bookingUrl = `${baseUrl}/reservation-en-ligne/${encodeURIComponent(
      eq.recommended_service_id || 'preventive'
    )}?utm_source=retention&utm_medium=email&utm_campaign=rappel_annuel_entretien#reserve`;
    const unsubscribeUrl = `${baseUrl}/api/unsubscribe?token=${encodeURIComponent(cust.unsubscribe_token)}`;

    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'Air G Énergie <contact@airgenergie.com>',
      to: [cust.email],
      replyTo: 'contact@airgenergie.fr',
      subject: `Rappel d'entretien périodique — ${eq.equipment_label} | Air G Énergie`,
      headers: {
        'List-Unsubscribe': `<${unsubscribeUrl}>`,
      },
      html: `
        <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;padding:24px;background:#F8FAFC;border-radius:12px;">
          <div style="background:#0091DA;color:#FFF;padding:18px 22px;border-radius:10px 10px 0 0;">
            <h2 style="margin:0;font-size:19px;">Air G Énergie — Suivi d'entretien</h2>
          </div>
          <div style="background:#FFF;padding:24px;border:1px solid #E2E8F0;border-top:none;border-radius:0 0 10px 10px;color:#1E293B;line-height:1.6;">
            <p>Bonjour <strong>${cust.full_name}</strong>,</p>
            <p>Votre dernier entretien enregistré pour votre équipement (<strong>${eq.equipment_label}</strong>) date du <strong>${
        eq.last_service_date ? new Date(eq.last_service_date).toLocaleDateString('fr-FR') : 'dernier passage'
      }</strong>.</p>
            <p>Afin de préserver les performances de votre installation, réduire votre consommation électrique et maintenir votre attestation réglementaire Cerfa (Décret n° 2020-912), vous pouvez réserver directement votre créneau en ligne en 2 minutes :</p>
            <p style="text-align:center;margin:24px 0;">
              <a href="${bookingUrl}" style="background:#0091DA;color:#FFF;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;">
                Choisir mon créneau d'entretien →
              </a>
            </p>
            <p style="font-size:13px;color:#64748B;">Artisan frigoriste certifié RGE QualiPAC — 3 rue du Pourra, 13140 Miramas • Tél : 04 13 41 49 01.</p>
            <hr style="border:none;border-top:1px solid #E2E8F0;margin:20px 0;" />
            <p style="font-size:11px;color:#94A3B8;text-align:center;">
              Conformément au RGPD, vous recevez ce rappel suite à votre précédente intervention chez Air G Énergie.
              <a href="${unsubscribeUrl}" style="color:#64748B;text-decoration:underline;">Se désinscrire en 1 clic</a>.
            </p>
          </div>
        </div>
      `,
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
    });

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  return NextResponse.json({ error: 'Action invalide' }, { status: 400 });
}
