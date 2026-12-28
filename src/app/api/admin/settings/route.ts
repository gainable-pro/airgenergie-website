import { NextRequest, NextResponse } from 'next/server';
import { hasConfiguredResendKey } from '@/lib/email';
import Stripe from 'stripe';
import {
  applyRefreshedAdminCookies,
  encryptOAuthToken,
  logAdminAudit,
  serverIngest,
  verifyAdminRequest,
} from '@/lib/admin-auth';
import { estimateDistanceFromMiramasKm } from '@/lib/acquisition-math';

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const [settingsRes, oauthRes, logsRes, pixelCacheRes] = await Promise.all([
    ctx.db.from('am_settings').select('*').eq('id', 1).single(),
    ctx.db.from('am_oauth_connections').select('provider, account_identifier, status, last_synced_at, updated_at'),
    ctx.db.from('am_audit_logs').select('*').order('created_at', { ascending: false }).limit(40),
    ctx.db.from('am_crm_cache').select('payload').eq('cache_key', 'public_pixel_config').maybeSingle(),
  ]);

  const pixelPayload = (pixelCacheRes.data?.payload || {}) as Record<string, unknown>;

  const res = NextResponse.json({
    settings: {
      ...(settingsRes.data || {}),
      google_ads_tag_id: String(pixelPayload.googleAdsTagId || ''),
      google_ads_devis_label: String(pixelPayload.googleAdsDevisLabel || ''),
      meta_pixel_id: String(pixelPayload.metaPixelId || ''),
    },
    oauthConnections: oauthRes.data || [],
    auditLogs: logsRes.data || [],
    envStatus: {
      stripeLiveConfigured: Boolean(process.env.STRIPE_SECRET_KEY?.startsWith('sk_live_')),
      stripeWebhookConfigured: Boolean(process.env.STRIPE_WEBHOOK_SECRET),
      googleCalendarConfigured: Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL),
      progbatConfigured: Boolean(process.env.PROGBAT_API_TOKEN),
      resendConfigured: await hasConfiguredResendKey(),
      openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
      googleCloudProjectConfigured: Boolean(process.env.GOOGLE_PROJECT_ID),
      googleOAuthClientConfigured: Boolean(process.env.GOOGLE_OAUTH_CLIENT_ID),
    },
  });
  return applyRefreshedAdminCookies(res, ctx);
}

export async function POST(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();

  if (body.action === 'update_settings') {
    const {
      ads_global_budget_cap_eur,
      ads_monthly_budget_cap_eur,
      ads_daily_budget_cap_eur,
      default_hourly_labor_cost_eur,
      default_fuel_cost_per_km_eur,
      gtm_container_id,
      ga4_measurement_id,
      google_ads_customer_id,
      google_ads_conversion_action_id,
      google_ads_tag_id,
      google_ads_devis_label,
      meta_pixel_id,
      gbp_location_id,
      ads_kill_switch,
      automations_enabled,
    } = body;

    const { error } = await ctx.db
      .from('am_settings')
      .update({
        ads_global_budget_cap_eur: Number(ads_global_budget_cap_eur ?? 2000),
        ads_monthly_budget_cap_eur: Number(ads_monthly_budget_cap_eur ?? 500),
        ads_daily_budget_cap_eur: Number(ads_daily_budget_cap_eur ?? 25),
        default_hourly_labor_cost_eur: Number(default_hourly_labor_cost_eur ?? 45),
        default_fuel_cost_per_km_eur: Number(default_fuel_cost_per_km_eur ?? 0.32),
        gtm_container_id: gtm_container_id || null,
        ga4_measurement_id: ga4_measurement_id || null,
        google_ads_customer_id: google_ads_customer_id ? String(google_ads_customer_id).replace(/-/g, '') : null,
        google_ads_conversion_action_id: google_ads_conversion_action_id || null,
        gbp_location_id: gbp_location_id || null,
        ads_kill_switch: Boolean(ads_kill_switch),
        automations_enabled: Boolean(automations_enabled),
      })
      .eq('id', 1);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    const { data: prevPixel } = await ctx.db
      .from('am_crm_cache')
      .select('payload')
      .eq('cache_key', 'public_pixel_config')
      .maybeSingle();
    const prevObj = (prevPixel?.payload || {}) as Record<string, unknown>;

    await ctx.db.from('am_crm_cache').upsert(
      {
        cache_key: 'public_pixel_config',
        payload: {
          gtmId: String(gtm_container_id || '').trim(),
          ga4Id: String(ga4_measurement_id || '').trim(),
          googleAdsTagId:
            google_ads_tag_id !== undefined
              ? String(google_ads_tag_id || '').trim()
              : String(prevObj.googleAdsTagId || ''),
          googleAdsDevisLabel:
            google_ads_devis_label !== undefined
              ? String(google_ads_devis_label || '').trim()
              : String(prevObj.googleAdsDevisLabel || ''),
          metaPixelId:
            meta_pixel_id !== undefined
              ? String(meta_pixel_id || '').trim()
              : String(prevObj.metaPixelId || ''),
        },
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'cache_key' }
    );

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_GLOBAL_SETTINGS', 'am_settings', '1', {
      ads_global_budget_cap_eur,
      ads_daily_budget_cap_eur,
      ads_kill_switch,
    });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  if (body.action === 'save_oauth_token' && body.provider && body.refreshToken) {
    const encrypted = encryptOAuthToken(String(body.refreshToken).trim());
    await ctx.db.from('am_oauth_connections').upsert({
      provider: body.provider,
      account_identifier: body.accountIdentifier || null,
      encrypted_refresh_token: encrypted,
      status: 'connected',
      last_synced_at: new Date().toISOString(),
    });

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SAVE_ENCRYPTED_OAUTH_TOKEN', 'am_oauth_connections', body.provider);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  if (body.action === 'sync_stripe_live') {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) return NextResponse.json({ error: 'STRIPE_SECRET_KEY absente' }, { status: 400 });
    const stripe = new Stripe(stripeKey, { apiVersion: '2024-06-20' });

    let synced = 0;
    for await (const s of stripe.checkout.sessions.list({
      limit: 50,
      expand: ['data.payment_intent.latest_charge.balance_transaction', 'data.invoice'],
    })) {
      const meta = s.metadata || {};
      const isPaid = s.payment_status === 'paid';
      const gross = (s.amount_total || 0) / 100;
      const pi = s.payment_intent && typeof s.payment_intent === 'object' ? s.payment_intent : null;
      const ch = pi?.latest_charge && typeof pi.latest_charge === 'object' ? pi.latest_charge : null;
      const bt = ch?.balance_transaction && typeof ch.balance_transaction === 'object' ? ch.balance_transaction : null;
      const inv = s.invoice && typeof s.invoice === 'object' ? s.invoice : null;

      const fee = bt ? (bt.fee || 0) / 100 : 0;
      const refunded = ch ? (ch.amount_refunded || 0) / 100 : 0;
      const net = isPaid ? Math.round((gross - refunded - fee) * 100) / 100 : 0;
      const ht = isPaid ? Math.round(((gross - refunded) / 1.2) * 100) / 100 : 0;
      const city = meta.clientVille || s.customer_details?.address?.city || 'Miramas';
      const distKm = estimateDistanceFromMiramasKm(city);

      let payStatus = 'expired';
      if (isPaid) payStatus = refunded >= gross && gross > 0 ? 'refunded' : refunded > 0 ? 'partially_refunded' : 'paid';
      else if (s.status === 'open') payStatus = 'checkout_started';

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
        client_name: meta.clientNom || s.customer_details?.name || 'Visiteur Checkout',
        client_email: meta.clientEmail || s.customer_details?.email || '',
        client_phone: meta.clientTelephone || s.customer_details?.phone || '',
        client_city: city,
        amount_quoted_ttc: Number(meta.totalAmount || gross || 0),
        amount_paid_ttc: isPaid ? gross : 0,
        amount_ht: ht,
        amount_refunded_ttc: refunded,
        stripe_fee_eur: fee,
        amount_net_collected_eur: net,
        payment_status: payStatus,
        intervention_status: payStatus === 'refunded' ? 'cancelled' : isPaid ? 'scheduled' : 'abandoned_checkout',
        funnel_step: isPaid ? 7 : 5,
        acquisition_channel: meta.acquisitionChannel || 'organic_or_direct_historical',
        invoice_pdf_url: inv?.invoice_pdf || '',
        hosted_invoice_url: inv?.hosted_invoice_url || '',
        booked_at: new Date(s.created * 1000).toISOString(),
        raw_metadata: meta,
      });
      synced++;
      if (synced >= 100) break;
    }

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'MANUAL_STRIPE_LIVE_SYNC', 'am_stripe_payments', null, { synced });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, synced }), ctx);
  }

  return NextResponse.json({ error: 'Action invalide' }, { status: 400 });
}
