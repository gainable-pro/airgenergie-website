import crypto from 'crypto';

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

/**
 * Remontée serveur de la conversion principale "Réservation effectivement payée"
 * via l'API officielle Google Data Manager (datamanager.googleapis.com/v1/events:ingest),
 * conformément au skill officiel data-manager-api-event-ingestion.
 * Dédupliquée strictement par transactionId === stripe_session_id.
 */
export async function sendGoogleAdsServerConversion(input: ServerConversionEventInput): Promise<{
  sent: boolean;
  mode: string;
  transactionId: string;
}> {
  const customerId = (process.env.GOOGLE_ADS_CUSTOMER_ID || '').replace(/-/g, '').trim();
  const conversionEventId = (process.env.GOOGLE_ADS_CONVERSION_EVENT_ID || '').trim();
  const oauthRefreshToken = (process.env.GOOGLE_ADS_REFRESH_TOKEN || '').trim();
  const clientId = (process.env.GOOGLE_OAUTH_CLIENT_ID || process.env.GOOGLE_ADS_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_OAUTH_CLIENT_SECRET || process.env.GOOGLE_ADS_CLIENT_SECRET || '').trim();

  // Si les identifiants OAuth Google Ads ne sont pas encore connectés, on prépare l'ID de déduplication sans erreur
  if (!customerId || !conversionEventId || !oauthRefreshToken || !clientId || !clientSecret) {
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

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: oauthRefreshToken,
        grant_type: 'refresh_token',
      }),
    });

    if (!tokenRes.ok) {
      console.warn('[GoogleDataManager] Échec rafraîchissement token OAuth:', tokenRes.status);
      return { sent: false, mode: 'oauth_token_error', transactionId: input.transactionId };
    }

    const { access_token } = (await tokenRes.json()) as { access_token: string };

    const userIdentifiers: Array<Record<string, string>> = [];
    if (input.consentAdsGranted) {
      if (input.clientEmail && input.clientEmail.includes('@')) {
        userIdentifiers.push({ emailAddress: sha256Normalized(input.clientEmail) });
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

    const consentStatus = input.consentAdsGranted ? 'CONSENT_GRANTED' : 'CONSENT_DENIED';

    const payload = {
      destinations: [
        {
          operatingAccount: {
            accountType: 'GOOGLE_ADS',
            accountId: customerId,
          },
          productDestinationId: conversionEventId,
        },
      ],
      events: [
        {
          transactionId: input.transactionId,
          eventTimestamp: input.eventTimestampIso,
          conversionValue: Number(input.conversionValueEur.toFixed(2)),
          currency: 'EUR',
          eventSource: 'WEB',
          consent: {
            adUserData: consentStatus,
            adPersonalization: consentStatus,
          },
          ...(Object.keys(adIdentifiers).length > 0 ? { adIdentifiers } : {}),
          ...(userIdentifiers.length > 0 ? { userData: { userIdentifiers } } : {}),
        },
      ],
      encoding: 'HEX',
      validateOnly: process.env.GOOGLE_ADS_CONVERSION_VALIDATE_ONLY === 'true',
    };

    const ingestRes = await fetch('https://datamanager.googleapis.com/v1/events:ingest', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!ingestRes.ok) {
      const errTxt = await ingestRes.text();
      console.warn('[GoogleDataManager] Réponse non-200:', ingestRes.status, errTxt.slice(0, 300));
      return { sent: false, mode: `api_error_${ingestRes.status}`, transactionId: input.transactionId };
    }

    return { sent: true, mode: 'data_manager_api_v1', transactionId: input.transactionId };
  } catch (err) {
    console.warn('[GoogleDataManager] Exception:', err);
    return { sent: false, mode: 'exception', transactionId: input.transactionId };
  }
}
