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

function sha256Normalized(value: string): string {
  return crypto.createHash('sha256').update(value.trim().toLowerCase(), 'utf8').digest('hex');
}

function normalizePhoneE164(phone: string): string {
  const digits = phone.replace(/[^0-9+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('0') && digits.length === 10) return `+33${digits.slice(1)}`;
  return digits;
}

function formatGoogleAdsDateTime(iso: string): string {
  // Format officiel Google Ads API : "yyyy-mm-dd hh:mm:ss+00:00"
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}+00:00`;
}

async function resolveGoogleAdsServerCredentials(): Promise<{
  customerId: string;
  projectId: string;
  conversionActionId: string;
  clientId: string;
  clientSecret: string;
  refreshToken: string;
} | null> {
  let customerId = (process.env.GOOGLE_ADS_CUSTOMER_ID || '').replace(/-/g, '').trim();
  let projectId = (process.env.GOOGLE_PROJECT_ID || 'airgenergie-calendar').trim();
  let conversionActionId = (process.env.GOOGLE_ADS_CONVERSION_EVENT_ID || '').trim();
  let clientId = (process.env.GOOGLE_OAUTH_CLIENT_ID || process.env.GOOGLE_ADS_CLIENT_ID || '').trim();
  let clientSecret = (process.env.GOOGLE_OAUTH_CLIENT_SECRET || process.env.GOOGLE_ADS_CLIENT_SECRET || '').trim();
  let refreshToken = (process.env.GOOGLE_ADS_REFRESH_TOKEN || '').trim();

  // Charger automatiquement la connexion OAuth chiffrée depuis Supabase (am_oauth_connections)
  if (!customerId || !conversionActionId || !refreshToken || !clientId || !clientSecret) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const secret = getDerivedServerIngestSecret();
    if (url && anonKey && secret) {
      try {
        const supabase = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
        const { data } = await supabase.rpc('am_server_get_google_ads_oauth', { p_secret: secret });
        if (data && typeof data === 'object') {
          const row = data as Record<string, string | null>;
          if (!customerId && row.account_identifier) customerId = row.account_identifier.replace(/[^0-9]/g, '').trim();
          if (row.google_project_id) projectId = row.google_project_id.trim();
          if (!conversionActionId && row.conversion_action_id) conversionActionId = row.conversion_action_id.trim();
          if (!clientId && row.oauth_client_id) clientId = row.oauth_client_id.trim();
          if (!clientSecret && row.encrypted_client_secret) clientSecret = decryptOAuthToken(row.encrypted_client_secret);
          if (!refreshToken && row.encrypted_refresh_token) refreshToken = decryptOAuthToken(row.encrypted_refresh_token);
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

/**
 * Remontée serveur de la conversion principale "Réservation payée Stripe"
 * directement vers Google Ads API v26 (uploadClickConversions),
 * dédupliquée strictement par orderId === stripe_session_id.
 */
export async function sendGoogleAdsServerConversion(input: ServerConversionEventInput): Promise<{
  sent: boolean;
  mode: string;
  transactionId: string;
}> {
  const creds = await resolveGoogleAdsServerCredentials();
  if (!creds) {
    return {
      sent: false,
      mode: 'queued_until_google_ads_oauth_connected',
      transactionId: input.transactionId,
    };
  }

  // Respect strict du Consent Mode RGPD : si aucun click ID ni consentement publicitaire, on n'envoie pas de PII
  if (!input.consentAdsGranted && !input.gclid && !input.gbraid && !input.wbraid) {
    return {
      sent: false,
      mode: 'skipped_no_ads_consent_or_click_id',
      transactionId: input.transactionId,
    };
  }

  // uploadClickConversions exige au moins un identifiant de clic (gclid, gbraid, wbraid) ou userIdentifiers avec consentement
  const userIdentifiers: Array<Record<string, string>> = [];
  if (input.consentAdsGranted) {
    if (input.clientEmail && input.clientEmail.includes('@')) {
      userIdentifiers.push({ hashedEmail: sha256Normalized(input.clientEmail) });
    }
    if (input.clientPhone) {
      const e164 = normalizePhoneE164(input.clientPhone);
      if (e164.length >= 10) {
        userIdentifiers.push({ hashedPhoneNumber: sha256Normalized(e164) });
      }
    }
  }

  if (!input.gclid && !input.gbraid && !input.wbraid && userIdentifiers.length === 0) {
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
    const consentStatus = input.consentAdsGranted ? 'GRANTED' : 'DENIED';

    const conversionPayload: Record<string, unknown> = {
      conversionAction: `customers/${creds.customerId}/conversionActions/${creds.conversionActionId}`,
      conversionDateTime: formatGoogleAdsDateTime(input.eventTimestampIso),
      conversionValue: Number(input.conversionValueEur.toFixed(2)),
      currencyCode: 'EUR',
      orderId: input.transactionId,
      consent: {
        adUserData: consentStatus,
        adPersonalization: consentStatus,
      },
      ...(input.gclid ? { gclid: input.gclid } : {}),
      ...(input.gbraid ? { gbraid: input.gbraid } : {}),
      ...(input.wbraid ? { wbraid: input.wbraid } : {}),
      ...(userIdentifiers.length > 0 ? { userIdentifiers } : {}),
    };

    const uploadRes = await fetch(
      `https://googleads.googleapis.com/v26/customers/${creds.customerId}:uploadClickConversions`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${access_token}`,
          'Content-Type': 'application/json',
          'x-goog-user-project': creds.projectId,
        },
        body: JSON.stringify({
          conversions: [conversionPayload],
          partialFailure: true,
          validateOnly: process.env.GOOGLE_ADS_CONVERSION_VALIDATE_ONLY === 'true',
        }),
      }
    );

    if (!uploadRes.ok) {
      const errTxt = await uploadRes.text();
      console.warn('[GoogleAdsConversion] Réponse non-200:', uploadRes.status, errTxt.slice(0, 300));
      return { sent: false, mode: `api_error_${uploadRes.status}`, transactionId: input.transactionId };
    }

    return { sent: true, mode: 'google_ads_api_v26_upload_click_conversions', transactionId: input.transactionId };
  } catch (err) {
    console.warn('[GoogleAdsConversion] Exception:', err);
    return { sent: false, mode: 'exception', transactionId: input.transactionId };
  }
}
