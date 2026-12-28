import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { decryptOAuthToken, getDerivedServerIngestSecret } from '@/lib/admin-auth';

export interface ServerConversionEventInput {
  transactionId: string; // Stripe Checkout Session ID (unique deduplication key)
  conversionValueEur: number;
  eventTimestampIso: string;
  gclid?: string | null;
  gbraid?: string | null;
  wbraid?: string | null;
  clientEmail?: string | null;
  clientPhone?: string | null;
  consentAdsGranted: boolean;
}

export interface ServerConversionResult {
  sent: boolean;
  mode: string;
  transactionId: string;
  requestId?: string | null;
  missingScope?: boolean;
  apiNotEnabled?: boolean;
  enableApiUrl?: string | null;
  errorDetail?: string;
}

function normalizeEmailForGoogle(email: string): string {
  const clean = email.trim().toLowerCase();
  const parts = clean.split('@');
  if (parts.length !== 2) return clean;
  let [local, domain] = parts;
  if (domain === 'gmail.com' || domain === 'googlemail.com') {
    const plusIdx = local.indexOf('+');
    if (plusIdx > 0) local = local.slice(0, plusIdx);
    local = local.replace(/\./g, '');
    domain = 'gmail.com';
  }
  return `${local}@${domain}`;
}

function sha256Normalized(value: string): string {
  return crypto.createHash('sha256').update(value.trim().toLowerCase(), 'utf8').digest('hex');
}

function normalizePhoneE164(phone: string): string {
  const digits = phone.replace(/[^0-9+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('0') && digits.length === 10) return `+33${digits.slice(1)}`;
  return digits;
}

function formatRfc3339(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return new Date().toISOString();
  return d.toISOString();
}

function getServerSupabaseRpcClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const secret = getDerivedServerIngestSecret();
  if (!url || !anonKey || !secret) return null;
  return {
    secret,
    supabase: createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    }),
  };
}

async function resolveGoogleAdsServerCredentials(): Promise<{
  customerId: string;
  projectId: string;
  conversionActionId: string;
  clientId: string;
  clientSecret: string;
  refreshToken: string;
} | null> {
  let customerId = (process.env.GOOGLE_ADS_CUSTOMER_ID || '').replace(/[^0-9]/g, '').trim();
  let projectId = (process.env.GOOGLE_PROJECT_ID || 'airgenergie-calendar').trim();
  let conversionActionId = (process.env.GOOGLE_ADS_CONVERSION_EVENT_ID || '').replace(/[^0-9]/g, '').trim();
  let clientId = (process.env.GOOGLE_OAUTH_CLIENT_ID || process.env.GOOGLE_ADS_CLIENT_ID || '').trim();
  let clientSecret = (process.env.GOOGLE_OAUTH_CLIENT_SECRET || process.env.GOOGLE_ADS_CLIENT_SECRET || '').trim();
  let refreshToken = (process.env.GOOGLE_ADS_REFRESH_TOKEN || '').trim();

  if (!customerId || !conversionActionId || !refreshToken || !clientId || !clientSecret) {
    const rpcCtx = getServerSupabaseRpcClient();
    if (rpcCtx) {
      try {
        const { data } = await rpcCtx.supabase.rpc('am_server_get_google_ads_oauth', {
          p_secret: rpcCtx.secret,
        });
        if (data && typeof data === 'object') {
          const row = data as Record<string, string | null>;
          if (!customerId && row.account_identifier) {
            customerId = row.account_identifier.replace(/[^0-9]/g, '').trim();
          }
          if (row.google_project_id) projectId = row.google_project_id.trim();
          if (!conversionActionId && row.conversion_action_id) {
            conversionActionId = row.conversion_action_id.replace(/[^0-9]/g, '').trim();
          }
          if (!clientId && row.oauth_client_id) clientId = row.oauth_client_id.trim();
          if (!clientSecret && row.encrypted_client_secret) {
            clientSecret = decryptOAuthToken(row.encrypted_client_secret);
          }
          if (!refreshToken && row.encrypted_refresh_token) {
            refreshToken = decryptOAuthToken(row.encrypted_refresh_token);
          }
        }
      } catch (e) {
        console.warn('[GoogleAdsConversion] Impossible de charger OAuth Supabase:', e);
      }
    }
  }

  if (!customerId || !conversionActionId || !refreshToken || !clientId || !clientSecret) {
    return null;
  }

  return { customerId, projectId, conversionActionId, clientId, clientSecret, refreshToken };
}

async function markBookingConversionSent(stripeSessionId: string, requestId: string) {
  const rpcCtx = getServerSupabaseRpcClient();
  if (!rpcCtx) return;
  try {
    await rpcCtx.supabase.rpc('am_server_mark_ads_conversion_sent', {
      p_secret: rpcCtx.secret,
      p_stripe_session_id: stripeSessionId,
      p_tx_id: requestId,
    });
  } catch (err) {
    console.warn('[GoogleAdsConversion] Impossible de marquer ads_conversion_sent_at:', err);
  }
}

/**
 * Remontée serveur officielle de la conversion principale "Réservation payée Stripe"
 * via Google Data Manager API v1 (`https://datamanager.googleapis.com/v1/events:ingest`),
 * remplaçant `uploadClickConversions` (désactivé par Google pour les nouvelles intégrations).
 * Dédupliquée strictement par `transactionId === stripe_session_id`.
 */
export async function sendGoogleAdsServerConversion(
  input: ServerConversionEventInput
): Promise<ServerConversionResult> {
  const creds = await resolveGoogleAdsServerCredentials();
  if (!creds) {
    return {
      sent: false,
      mode: 'queued_until_google_ads_oauth_connected',
      transactionId: input.transactionId,
    };
  }

  if (!input.consentAdsGranted && !input.gclid && !input.gbraid && !input.wbraid) {
    return {
      sent: false,
      mode: 'skipped_no_ads_consent_or_click_id',
      transactionId: input.transactionId,
    };
  }

  const userIdentifiers: Array<Record<string, string>> = [];
  if (input.consentAdsGranted) {
    if (input.clientEmail && input.clientEmail.includes('@')) {
      userIdentifiers.push({ emailAddress: sha256Normalized(normalizeEmailForGoogle(input.clientEmail)) });
    }
    if (input.clientPhone) {
      const e164 = normalizePhoneE164(input.clientPhone);
      if (e164.length >= 10) {
        userIdentifiers.push({ phoneNumber: sha256Normalized(e164) });
      }
    }
  }

  const adIdentifiers: Record<string, string> = {};
  if (input.gclid) adIdentifiers.gclid = input.gclid;
  if (input.gbraid) adIdentifiers.gbraid = input.gbraid;
  if (input.wbraid) adIdentifiers.wbraid = input.wbraid;

  if (Object.keys(adIdentifiers).length === 0 && userIdentifiers.length === 0) {
    return {
      sent: false,
      mode: 'skipped_non_ads_organic_booking',
      transactionId: input.transactionId,
    };
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: creds.clientId,
        client_secret: creds.clientSecret,
        refresh_token: creds.refreshToken,
        grant_type: 'refresh_token',
      }),
    });

    if (!tokenRes.ok) {
      console.warn('[GoogleAdsConversion] Échec rafraîchissement token OAuth:', tokenRes.status);
      return { sent: false, mode: 'oauth_token_error', transactionId: input.transactionId };
    }

    const { access_token } = (await tokenRes.json()) as { access_token: string };
    const consentStatus = input.consentAdsGranted ? 'CONSENT_GRANTED' : 'CONSENT_DENIED';
    const validateOnly = process.env.GOOGLE_ADS_CONVERSION_VALIDATE_ONLY === 'true';

    const eventRecord: Record<string, unknown> = {
      eventSource: 'WEB',
      eventTimestamp: formatRfc3339(input.eventTimestampIso),
      transactionId: input.transactionId,
      conversionValue: Number(input.conversionValueEur.toFixed(2)),
      currency: 'EUR',
      ...(Object.keys(adIdentifiers).length > 0 ? { adIdentifiers } : {}),
      ...(userIdentifiers.length > 0 ? { userData: { userIdentifiers } } : {}),
    };

    const ingestPayload: Record<string, unknown> = {
      destinations: [
        {
          operatingAccount: {
            accountType: 'GOOGLE_ADS',
            accountId: creds.customerId,
          },
          loginAccount: {
            accountType: 'GOOGLE_ADS',
            accountId: creds.customerId,
          },
          productDestinationId: String(creds.conversionActionId),
        },
      ],
      events: [eventRecord],
      consent: {
        adUserData: consentStatus,
        adPersonalization: consentStatus,
      },
      ...(userIdentifiers.length > 0 ? { encoding: 'HEX' } : {}),
      validateOnly,
    };

    let uploadRes = await fetch('https://datamanager.googleapis.com/v1/events:ingest', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${access_token}`,
        'Content-Type': 'application/json',
        'x-goog-user-project': creds.projectId,
      },
      body: JSON.stringify(ingestPayload),
    });

    let rawBody = await uploadRes.text();

    // Si Google rejette le formatage de userData (400) mais qu'un gclid/gbraid/wbraid valide est présent,
    // on retente immédiatement avec l'identifiant publicitaire seul pour ne jamais perdre la conversion.
    if (!uploadRes.ok && uploadRes.status === 400 && Object.keys(adIdentifiers).length > 0 && userIdentifiers.length > 0) {
      const fallbackEvent: Record<string, unknown> = {
        eventSource: 'WEB',
        eventTimestamp: formatRfc3339(input.eventTimestampIso),
        transactionId: input.transactionId,
        conversionValue: Number(input.conversionValueEur.toFixed(2)),
        currency: 'EUR',
        adIdentifiers,
      };
      const fallbackPayload: Record<string, unknown> = {
        destinations: ingestPayload.destinations,
        events: [fallbackEvent],
        consent: ingestPayload.consent,
        validateOnly,
      };
      uploadRes = await fetch('https://datamanager.googleapis.com/v1/events:ingest', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${access_token}`,
          'Content-Type': 'application/json',
          'x-goog-user-project': creds.projectId,
        },
        body: JSON.stringify(fallbackPayload),
      });
      rawBody = await uploadRes.text();
    }
    if (!uploadRes.ok) {
      const isScopeError =
        uploadRes.status === 403 && rawBody.includes('ACCESS_TOKEN_SCOPE_INSUFFICIENT');
      const isApiNotEnabled =
        uploadRes.status === 403 &&
        (rawBody.includes('SERVICE_DISABLED') ||
          rawBody.includes('datamanager.googleapis.com') ||
          rawBody.includes('has not been used in project'));
      const enableApiUrl = isApiNotEnabled
        ? `https://console.cloud.google.com/apis/library/datamanager.googleapis.com?project=${encodeURIComponent(creds.projectId)}`
        : null;

      let cleanErr = rawBody.slice(0, 300);
      try {
        const parsedErr = JSON.parse(rawBody) as { error?: { message?: string; status?: string } };
        if (parsedErr?.error?.message) {
          cleanErr = parsedErr.error.message;
        }
      } catch {
        // keep raw text fallback
      }

      console.warn(
        '[GoogleAdsConversion] Erreur Data Manager API:',
        uploadRes.status,
        cleanErr
      );
      return {
        sent: false,
        mode: isScopeError
          ? 'missing_datamanager_oauth_scope'
          : isApiNotEnabled
            ? 'datamanager_api_not_enabled'
            : `api_error_${uploadRes.status}`,
        missingScope: isScopeError,
        apiNotEnabled: isApiNotEnabled,
        enableApiUrl,
        errorDetail: cleanErr,
        transactionId: input.transactionId,
      };
    }

    let requestId = input.transactionId;
    try {
      const parsed = JSON.parse(rawBody) as { requestId?: string };
      if (parsed?.requestId) requestId = parsed.requestId;
    } catch {
      // ignore JSON parse failure on empty body
    }

    if (!validateOnly) {
      await markBookingConversionSent(input.transactionId, requestId);
    }

    return {
      sent: true,
      mode: 'google_data_manager_api_v1_events_ingest',
      transactionId: input.transactionId,
      requestId,
    };
  } catch (err) {
    console.warn('[GoogleAdsConversion] Exception:', err);
    return {
      sent: false,
      mode: 'exception',
      errorDetail: err instanceof Error ? err.message : 'exception',
      transactionId: input.transactionId,
    };
  }
}

/**
 * Rattrapage automatique des réservations payées issues de Google Ads
 * dont la conversion n'avait pas encore été confirmée (`ads_conversion_sent_at IS NULL`).
 */
export async function backfillPendingGoogleAdsConversions(): Promise<{
  attempted: number;
  sent: number;
  missingScope: boolean;
  apiNotEnabled: boolean;
  enableApiUrl: string | null;
  firstErrorDetail: string | null;
  results: ServerConversionResult[];
}> {
  const rpcCtx = getServerSupabaseRpcClient();
  if (!rpcCtx) {
    return {
      attempted: 0,
      sent: 0,
      missingScope: false,
      apiNotEnabled: false,
      enableApiUrl: null,
      firstErrorDetail: null,
      results: [],
    };
  }

  const { data } = await rpcCtx.supabase.rpc('am_server_list_pending_ads_conversions', {
    p_secret: rpcCtx.secret,
  });

  const rows = Array.isArray(data) ? data : [];
  if (rows.length === 0) {
    return {
      attempted: 0,
      sent: 0,
      missingScope: false,
      apiNotEnabled: false,
      enableApiUrl: null,
      firstErrorDetail: null,
      results: [],
    };
  }

  const results: ServerConversionResult[] = [];
  let sent = 0;
  let missingScope = false;
  let apiNotEnabled = false;
  let enableApiUrl: string | null = null;
  let firstErrorDetail: string | null = null;

  for (const r of rows) {
    const res = await sendGoogleAdsServerConversion({
      transactionId: String(r.stripe_session_id),
      conversionValueEur: Number(r.amount_paid_ttc || 0),
      eventTimestampIso: String(r.updated_at || r.booked_at || new Date().toISOString()),
      gclid: r.gclid || null,
      gbraid: r.gbraid || null,
      wbraid: r.wbraid || null,
      clientEmail: r.client_email || null,
      clientPhone: r.client_phone || null,
      consentAdsGranted: Boolean(r.consent_ads_granted),
    });
    results.push(res);
    if (res.sent) {
      sent++;
    } else if (!firstErrorDetail && res.errorDetail) {
      firstErrorDetail = res.errorDetail;
    }
    if (res.missingScope) {
      missingScope = true;
      break;
    }
    if (res.apiNotEnabled) {
      apiNotEnabled = true;
      enableApiUrl = res.enableApiUrl || null;
      break;
    }
  }

  return {
    attempted: rows.length,
    sent,
    missingScope,
    apiNotEnabled,
    enableApiUrl,
    firstErrorDetail,
    results,
  };
}
