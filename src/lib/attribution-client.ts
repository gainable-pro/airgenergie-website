'use client';

import { classifyAcquisitionChannel, AcquisitionChannel } from './acquisition-math';

export interface StoredAttribution {
  visitorId: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
  landingPage: string;
  referrer: string;
  acquisitionChannel: AcquisitionChannel;
  capturedAt: string;
}

export interface ConsentState {
  analytics: boolean;
  ads: boolean;
  decidedAt: string;
}

const ATTR_KEY = 'airg_attribution_v1';
const CONSENT_KEY = 'airg_consent_v2';
const VISITOR_KEY = 'airg_visitor_id';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    __airgGoogleAdsTagId?: string;
    __airgGoogleAdsDevisLabel?: string;
  }
}

function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return 'ssr';
  try {
    let vid = sessionStorage.getItem(VISITOR_KEY);
    if (!vid) {
      vid = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
      sessionStorage.setItem(VISITOR_KEY, vid);
    }
    return vid;
  } catch {
    return `v_${Date.now().toString(36)}`;
  }
}

export function getStoredConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as ConsentState) : null;
  } catch {
    return null;
  }
}

export function saveConsentState(consent: { analytics: boolean; ads: boolean }): ConsentState {
  const state: ConsentState = {
    analytics: consent.analytics,
    ads: consent.ads,
    decidedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
    } catch {}
    window.dataLayer = window.dataLayer || [];
    const updatePayload = {
      analytics_storage: state.analytics ? 'granted' : 'denied',
      ad_storage: state.ads ? 'granted' : 'denied',
      ad_user_data: state.ads ? 'granted' : 'denied',
      ad_personalization: state.ads ? 'granted' : 'denied',
    };
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', updatePayload);
    } else {
      window.dataLayer.push({ event: 'consent_update', ...updatePayload });
    }
    if (typeof window.fbq === 'function') {
      window.fbq('consent', state.ads ? 'grant' : 'revoke');
    }
  }
  return state;
}

export function captureAndGetAttribution(): StoredAttribution {
  if (typeof window === 'undefined') {
    return {
      visitorId: 'ssr',
      utmSource: '',
      utmMedium: '',
      utmCampaign: '',
      utmTerm: '',
      utmContent: '',
      gclid: '',
      gbraid: '',
      wbraid: '',
      landingPage: '/',
      referrer: '',
      acquisitionChannel: 'direct',
      capturedAt: new Date().toISOString(),
    };
  }

  const visitorId = getOrCreateVisitorId();
  let existing: StoredAttribution | null = null;
  try {
    const raw = localStorage.getItem(ATTR_KEY) || sessionStorage.getItem(ATTR_KEY);
    if (raw) existing = JSON.parse(raw) as StoredAttribution;
  } catch {}

  const url = new URL(window.location.href);
  const sp = url.searchParams;
  const hasNewParams =
    sp.has('gclid') ||
    sp.has('gbraid') ||
    sp.has('wbraid') ||
    sp.has('utm_source') ||
    sp.has('utm_medium') ||
    sp.has('utm_campaign');

  const rawRef = document.referrer || '';
  const isInternalOrStripeRef =
    rawRef.includes('airgenergie.fr') ||
    rawRef.includes('airgenergie.com') ||
    rawRef.includes('stripe.com') ||
    rawRef.includes(window.location.host);

  if (existing && !hasNewParams) {
    return { ...existing, visitorId };
  }

  const utmSource = sp.get('utm_source') || existing?.utmSource || '';
  const utmMedium = sp.get('utm_medium') || existing?.utmMedium || '';
  const utmCampaign = sp.get('utm_campaign') || existing?.utmCampaign || '';
  const utmTerm = sp.get('utm_term') || existing?.utmTerm || '';
  const utmContent = sp.get('utm_content') || existing?.utmContent || '';
  const gclid = sp.get('gclid') || existing?.gclid || '';
  const gbraid = sp.get('gbraid') || existing?.gbraid || '';
  const wbraid = sp.get('wbraid') || existing?.wbraid || '';
  const referrer = !isInternalOrStripeRef && rawRef ? rawRef : existing?.referrer || '';
  const landingPage = existing?.landingPage || `${url.pathname}${url.search}`;

  const acquisitionChannel = classifyAcquisitionChannel({
    gclid,
    gbraid,
    wbraid,
    utmSource,
    utmMedium,
    utmCampaign,
    referrer,
    landingPage,
  });

  const next: StoredAttribution = {
    visitorId,
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
    gclid,
    gbraid,
    wbraid,
    landingPage,
    referrer,
    acquisitionChannel,
    capturedAt: existing?.capturedAt || new Date().toISOString(),
  };

  try {
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(next));
    const consent = getStoredConsent();
    if (consent?.ads || consent?.analytics) {
      localStorage.setItem(ATTR_KEY, JSON.stringify(next));
    }
  } catch {}

  return next;
}

export type FunnelStepName =
  | 'page_view'
  | 'view_service'
  | 'click_phone'
  | 'click_google_reviews'
  | 'click_gainable_badge'
  | 'devis_step_property'
  | 'devis_step_surface'
  | 'devis_step_system'
  | 'begin_booking'
  | 'select_slot'
  | 'begin_checkout'
  | 'payment_confirmed'
  | 'booking_validated'
  | 'devis_rdv_confirmed';

export async function trackFunnelStep(params: {
  stepNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  stepName: FunnelStepName;
  serviceId?: string;
  valueEur?: number;
  transactionId?: string;
}) {
  if (typeof window === 'undefined') return;
  const attr = captureAndGetAttribution();
  const consent = getStoredConsent();
  const deviceType = window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop';

  // Anti-doublon client strict pour la conversion purchase ou RDV devis (transaction_id)
  if (params.transactionId) {
    try {
      const dedupKey = `airg_conv_sent_${params.transactionId}`;
      if (localStorage.getItem(dedupKey) || sessionStorage.getItem(dedupKey)) {
        return;
      }
      sessionStorage.setItem(dedupKey, '1');
      if (consent?.ads || consent?.analytics) {
        localStorage.setItem(dedupKey, '1');
      }
    } catch {}
  }

  const dlEventName =
    params.stepName === 'payment_confirmed'
      ? 'purchase'
      : params.stepName === 'devis_rdv_confirmed'
        ? 'generate_lead'
        : params.stepName;

  // Push DataLayer (GTM / GA4 / Google Ads Consent Mode v2)
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: dlEventName,
    funnel_step: params.stepNumber,
    step_name: params.stepName,
    service_id: params.serviceId || undefined,
    page_path: window.location.pathname,
    value: params.valueEur ?? undefined,
    currency: params.valueEur !== undefined ? 'EUR' : undefined,
    transaction_id: params.transactionId || undefined,
    acquisition_channel: attr.acquisitionChannel,
  });

  // Envoi direct gtag (GA4 + Google Ads Tag AW-...) si chargé
  if (typeof window.gtag === 'function') {
    window.gtag('event', dlEventName, {
      event_category: params.serviceId === 'devis' ? 'landing_devis_clim' : 'booking_funnel',
      service_id: params.serviceId || undefined,
      page_path: window.location.pathname,
      value: params.valueEur ?? 0,
      currency: 'EUR',
      transaction_id: params.transactionId || undefined,
    });

    if (
      params.stepName === 'devis_rdv_confirmed' &&
      window.__airgGoogleAdsTagId &&
      window.__airgGoogleAdsDevisLabel
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${window.__airgGoogleAdsTagId}/${window.__airgGoogleAdsDevisLabel}`,
        value: params.valueEur ?? 0,
        currency: 'EUR',
        transaction_id: params.transactionId || undefined,
      });
    }
  }

  // Envoi Meta Pixel (fbq) si configuré et consenti
  if (typeof window.fbq === 'function' && consent?.ads) {
    if (params.stepName === 'payment_confirmed') {
      window.fbq('track', 'Purchase', { value: params.valueEur ?? 0, currency: 'EUR' });
    } else if (params.stepName === 'devis_rdv_confirmed') {
      window.fbq('track', 'Schedule', { content_name: 'RDV Devis Installation Clim' });
      window.fbq('track', 'Lead', { content_name: 'RDV Devis Installation Clim' });
    } else if (params.stepName === 'click_phone') {
      window.fbq('track', 'Contact', { content_name: 'Appel Telephonique 0413414901' });
    } else if (params.stepName === 'click_google_reviews') {
      window.fbq('trackCustom', 'ClickGoogleReviews', { page_path: window.location.pathname });
    }
  }

  // Télémétrie interne first-party vers Acquisition Manager
  try {
    await fetch('/api/tracking/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        visitor_id: attr.visitorId,
        step_number: params.stepNumber,
        step_name: params.stepName,
        service_id: params.serviceId || null,
        page_path: window.location.pathname,
        acquisition_channel: attr.acquisitionChannel,
        utm_source: attr.utmSource || null,
        utm_medium: attr.utmMedium || null,
        utm_campaign: attr.utmCampaign || null,
        utm_term: attr.utmTerm || null,
        gclid: consent?.ads ? attr.gclid || null : null,
        gbraid: consent?.ads ? attr.gbraid || null : null,
        wbraid: consent?.ads ? attr.wbraid || null : null,
        device_type: deviceType,
        consent_granted: Boolean(consent?.analytics || consent?.ads),
      }),
    });
  } catch {}
}
