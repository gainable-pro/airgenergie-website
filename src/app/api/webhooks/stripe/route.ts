import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { fulfillPaidBooking } from '@/lib/booking-fulfillment';
import { serverIngest } from '@/lib/admin-auth';
import {
  classifyAcquisitionChannel,
  estimateDistanceFromMiramasKm,
} from '@/lib/acquisition-math';
import { sendGoogleAdsServerConversion } from '@/lib/google-conversions-server';
import { syncBookingsToEquipmentsWithServiceRole } from '@/lib/maintenance-reminders-server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  apiVersion: '2024-06-20',
});

function normalizePhone(p?: string | null): string {
  if (!p) return '';
  const digits = p.replace(/[^0-9+]/g, '');
  if (digits.startsWith('0') && digits.length === 10) return `+33${digits.slice(1)}`;
  return digits;
}

function mapEquipmentType(serviceId?: string): string {
  const map: Record<string, string> = {
    preventive: 'mono-split',
    curative: 'mono-split',
    'double-split': 'bi-split',
    'tri-split': 'tri-split',
    gainable: 'gainable',
    'curative-gainable': 'gainable',
    console: 'console',
    'curative-console': 'console',
    cassette: 'cassette',
    'curative-cassette': 'cassette',
    'pac-air-eau': 'pac-air-eau',
    thermodynamique: 'thermodynamique',
    'entretien-vmc': 'vmc',
    'reprogrammation-thermostat': 'thermostat-airzone',
    vrv: 'vrv',
    diagnostic: 'diagnostic',
  };
  return map[serviceId || ''] || 'climatisation';
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature') ?? '';
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET ?? '';

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Signature invalide';
    console.error('⚠️ Webhook signature verification failed:', msg);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Idempotence SQL persistante (protège contre les redémarrages serverless Vercel)
  const idemp = await serverIngest('check_webhook_idempotency', {
    stripe_event_id: event.id,
    event_type: event.type,
    details: { created: event.created },
  });

  if (idemp && idemp.already_processed === true) {
    return NextResponse.json({ received: true, deduplicated: true });
  }

  // 1. Paiement confirmé (Checkout Session Completed)
  if (event.type === 'checkout.session.completed') {
    const rawSession = event.data.object as Stripe.Checkout.Session;

    // Récupération complète avec frais Stripe réels (balance_transaction) et facture PDF
    const fullSession = await stripe.checkout.sessions
      .retrieve(rawSession.id, {
        expand: ['invoice', 'payment_intent.latest_charge.balance_transaction'],
      })
      .catch(() => rawSession);

    if (fullSession.payment_status === 'paid' && fullSession.metadata) {
      const meta = fullSession.metadata;
      const invoice =
        fullSession.invoice && typeof fullSession.invoice === 'object'
          ? (fullSession.invoice as Stripe.Invoice)
          : null;
      const pi =
        fullSession.payment_intent && typeof fullSession.payment_intent === 'object'
          ? (fullSession.payment_intent as Stripe.PaymentIntent)
          : null;
      const ch =
        pi?.latest_charge && typeof pi.latest_charge === 'object'
          ? (pi.latest_charge as Stripe.Charge)
          : null;
      const bt =
        ch?.balance_transaction && typeof ch.balance_transaction === 'object'
          ? (ch.balance_transaction as Stripe.BalanceTransaction)
          : null;

      const invoicePdf = invoice?.invoice_pdf || invoice?.hosted_invoice_url || null;
      const hostedInvoiceUrl = invoice?.hosted_invoice_url || null;

      const grossTTC = (fullSession.amount_total || 0) / 100;
      const stripeFeeEur = bt ? (bt.fee || 0) / 100 : 0;
      const refundedTTC = ch ? (ch.amount_refunded || 0) / 100 : 0;
      const netCollectedEur = Math.round((grossTTC - refundedTTC - stripeFeeEur) * 100) / 100;
      const amountHT = Math.round(((grossTTC - refundedTTC) / 1.2) * 100) / 100;
      const city = meta.clientVille || fullSession.customer_details?.address?.city || 'Miramas';
      const distKm = estimateDistanceFromMiramasKm(city);

      const channel =
        meta.acquisitionChannel ||
        classifyAcquisitionChannel({
          gclid: meta.gclid,
          gbraid: meta.gbraid,
          wbraid: meta.wbraid,
          utmSource: meta.utmSource,
          utmMedium: meta.utmMedium,
          utmCampaign: meta.utmCampaign,
          referrer: meta.referrer,
        });

      await serverIngest('upsert_booking_payment', {
        stripe_session_id: fullSession.id,
        stripe_payment_intent_id: pi?.id || '',
        stripe_charge_id: ch?.id || '',
        stripe_invoice_id: invoice?.id || '',
        stripe_customer_id:
          typeof fullSession.customer === 'string'
            ? fullSession.customer
            : fullSession.customer?.id || '',
        service_id: meta.serviceId || 'preventive',
        service_name: meta.serviceName || 'Entretien climatisation',
        composition: meta.composition || '',
        is_vrv: meta.isVrv === 'true',
        duration_mins: parseInt(meta.durationMins || '45', 10) || 45,
        travel_mins: Math.max(20, Math.round(distKm * 0.9)),
        distance_km: distKm,
        scheduled_date: meta.date || '',
        time_slot: meta.timeSlot || '',
        slot_start_time: meta.slotStartTime || '',
        client_name: meta.clientNom || fullSession.customer_details?.name || 'Client',
        client_email: meta.clientEmail || fullSession.customer_details?.email || '',
        client_phone: meta.clientTelephone || fullSession.customer_details?.phone || '',
        phone_normalized: normalizePhone(meta.clientTelephone || fullSession.customer_details?.phone),
        client_address: meta.clientAdresse || fullSession.customer_details?.address?.line1 || '',
        client_postal_code:
          meta.clientCodePostal || fullSession.customer_details?.address?.postal_code || '',
        client_city: city,
        client_notes: meta.clientNotes || '',
        amount_quoted_ttc: Number(meta.totalAmount || grossTTC),
        amount_paid_ttc: grossTTC,
        amount_ht: amountHT,
        tva_rate: 20.0,
        amount_refunded_ttc: refundedTTC,
        stripe_fee_eur: stripeFeeEur,
        amount_net_collected_eur: netCollectedEur,
        payment_status: 'paid',
        intervention_status: 'scheduled',
        funnel_step: 7,
        acquisition_channel: channel,
        utm_source: meta.utmSource || '',
        utm_medium: meta.utmMedium || '',
        utm_campaign: meta.utmCampaign || '',
        utm_term: meta.utmTerm || '',
        utm_content: meta.utmContent || '',
        gclid: meta.gclid || '',
        gbraid: meta.gbraid || '',
        wbraid: meta.wbraid || '',
        landing_page: meta.landingPage || '',
        referrer: meta.referrer || '',
        consent_ads_granted: meta.consentAds === 'true',
        invoice_pdf_url: invoicePdf || '',
        hosted_invoice_url: hostedInvoiceUrl || '',
        paid_at: new Date().toISOString(),
        booked_at: new Date(fullSession.created * 1000).toISOString(),
        equipment_type: mapEquipmentType(meta.serviceId),
        units_total: 1,
        raw_metadata: meta,
      });

      // Exécution du fulfillment existant (Google Calendar + Leads + Emails PDF + ProGBat)
      await fulfillPaidBooking({
        session: fullSession,
        invoicePdf,
        hostedInvoiceUrl,
      });

      // Remontée serveur dédupliquée de la conversion payée vers Google Ads Data Manager API
      await sendGoogleAdsServerConversion({
        transactionId: fullSession.id,
        conversionValueEur: grossTTC,
        eventTimestampIso: new Date().toISOString(),
        gclid: meta.gclid || null,
        gbraid: meta.gbraid || null,
        wbraid: meta.wbraid || null,
        clientEmail: meta.clientEmail || fullSession.customer_details?.email || null,
        clientPhone: meta.clientTelephone || fullSession.customer_details?.phone || null,
        consentAdsGranted: meta.consentAds === 'true',
      });
      // Programmation systématique immédiate du rappel J-2 mois (Entretiens uniquement, Curatif -> Préventif)
      await syncBookingsToEquipmentsWithServiceRole();
    }
  }

  // 2. Abandon / expiration de session Stripe Checkout
  if (event.type === 'checkout.session.expired') {
    const expiredSession = event.data.object as Stripe.Checkout.Session;
    const meta = expiredSession.metadata || {};
    const quoted = (expiredSession.amount_total || 0) / 100;
    await serverIngest('upsert_booking_payment', {
      stripe_session_id: expiredSession.id,
      service_id: meta.serviceId || 'preventive',
      service_name: meta.serviceName || 'Entretien climatisation',
      client_name: meta.clientNom || 'Visiteur Checkout',
      client_email: meta.clientEmail || '',
      client_phone: meta.clientTelephone || '',
      phone_normalized: normalizePhone(meta.clientTelephone),
      client_city: meta.clientVille || 'Miramas',
      scheduled_date: meta.date || '',
      time_slot: meta.timeSlot || '',
      amount_quoted_ttc: quoted,
      amount_paid_ttc: 0,
      amount_ht: 0,
      payment_status: 'expired',
      intervention_status: 'abandoned_checkout',
      funnel_step: 5,
      acquisition_channel: meta.acquisitionChannel || 'direct',
      booked_at: new Date(expiredSession.created * 1000).toISOString(),
      raw_metadata: meta,
    });
  }

  // 3. Échec de paiement carte
  if (event.type === 'payment_intent.payment_failed') {
    const failedPi = event.data.object as Stripe.PaymentIntent;
    const sessions = await stripe.checkout.sessions.list({ payment_intent: failedPi.id, limit: 1 }).catch(() => null);
    const linked = sessions?.data?.[0];
    if (linked) {
      const meta = linked.metadata || {};
      await serverIngest('upsert_booking_payment', {
        stripe_session_id: linked.id,
        stripe_payment_intent_id: failedPi.id,
        service_id: meta.serviceId || 'preventive',
        service_name: meta.serviceName || 'Entretien climatisation',
        client_name: meta.clientNom || 'Client',
        client_email: meta.clientEmail || '',
        client_phone: meta.clientTelephone || '',
        phone_normalized: normalizePhone(meta.clientTelephone),
        client_city: meta.clientVille || 'Miramas',
        scheduled_date: meta.date || '',
        time_slot: meta.timeSlot || '',
        amount_quoted_ttc: (linked.amount_total || 0) / 100,
        amount_paid_ttc: 0,
        amount_ht: 0,
        payment_status: 'failed',
        intervention_status: 'payment_failed',
        failure_reason: failedPi.last_payment_error?.message || failedPi.last_payment_error?.decline_code || 'payment_failed',
        funnel_step: 5,
        acquisition_channel: meta.acquisitionChannel || 'direct',
        booked_at: new Date(linked.created * 1000).toISOString(),
        raw_metadata: meta,
      });
    }
  }

  // 4. Remboursement total ou partiel (Étape 9 du parcours)
  if (event.type === 'charge.refunded') {
    const charge = event.data.object as Stripe.Charge;
    const piId = typeof charge.payment_intent === 'string' ? charge.payment_intent : charge.payment_intent?.id;
    if (piId) {
      const sessions = await stripe.checkout.sessions
        .list({ payment_intent: piId, limit: 1, expand: ['data.payment_intent.latest_charge.balance_transaction'] })
        .catch(() => null);
      const linked = sessions?.data?.[0];
      if (linked) {
        const meta = linked.metadata || {};
        const gross = (charge.amount || 0) / 100;
        const refunded = (charge.amount_refunded || 0) / 100;
        const bt =
          charge.balance_transaction && typeof charge.balance_transaction === 'object'
            ? (charge.balance_transaction as Stripe.BalanceTransaction)
            : null;
        const fee = bt ? (bt.fee || 0) / 100 : 0;
        const isFullRefund = refunded >= gross && gross > 0;
        const netRemaining = Math.round((gross - refunded - fee) * 100) / 100;
        const htRemaining = Math.round(((gross - refunded) / 1.2) * 100) / 100;

        await serverIngest('upsert_booking_payment', {
          stripe_session_id: linked.id,
          stripe_payment_intent_id: piId,
          stripe_charge_id: charge.id,
          service_id: meta.serviceId || 'preventive',
          service_name: meta.serviceName || 'Entretien climatisation',
          client_name: meta.clientNom || linked.customer_details?.name || 'Client',
          client_email: meta.clientEmail || linked.customer_details?.email || '',
          client_phone: meta.clientTelephone || linked.customer_details?.phone || '',
          phone_normalized: normalizePhone(meta.clientTelephone || linked.customer_details?.phone),
          client_city: meta.clientVille || 'Miramas',
          scheduled_date: meta.date || '',
          time_slot: meta.timeSlot || '',
          amount_quoted_ttc: gross,
          amount_paid_ttc: gross,
          amount_ht: htRemaining,
          amount_refunded_ttc: refunded,
          stripe_fee_eur: fee,
          amount_net_collected_eur: netRemaining,
          payment_status: isFullRefund ? 'refunded' : 'partially_refunded',
          intervention_status: isFullRefund ? 'cancelled' : 'scheduled',
          funnel_step: 9,
          acquisition_channel: meta.acquisitionChannel || 'direct',
          refunded_at: new Date().toISOString(),
          booked_at: new Date(linked.created * 1000).toISOString(),
          raw_metadata: meta,
        });

        // Si remboursement intégral : retire immédiatement le rappel programmé
        if (isFullRefund) {
          await syncBookingsToEquipmentsWithServiceRole();
        }
      }
    }
  }

  return NextResponse.json({ received: true });
}
