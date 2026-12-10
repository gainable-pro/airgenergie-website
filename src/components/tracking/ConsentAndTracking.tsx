'use client';

import React, { useEffect, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { Cookie } from 'lucide-react';
import {
  captureAndGetAttribution,
  getStoredConsent,
  saveConsentState,
  trackFunnelStep,
} from '@/lib/attribution-client';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || '';
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || '';

export default function ConsentAndTracking() {
  const pathname = usePathname();
  const [showBanner, setShowBanner] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analyticsOpt, setAnalyticsOpt] = useState(true);
  const [adsOpt, setAdsOpt] = useState(true);

  useEffect(() => {
    const existing = getStoredConsent();
    if (!existing) {
      setShowBanner(true);
    }
    captureAndGetAttribution();
    trackFunnelStep({
      stepNumber: pathname?.startsWith('/reservation-en-ligne/') ? 2 : 1,
      stepName: pathname?.startsWith('/reservation-en-ligne/') ? 'view_service' : 'page_view',
      serviceId: pathname?.startsWith('/reservation-en-ligne/')
        ? pathname.replace('/reservation-en-ligne/', '').split('/')[0]
        : undefined,
    });
  }, [pathname]);

  // Tracking global de TOUS les clics sur le numéro de téléphone (header, hero, encart orange, footer)
  useEffect(() => {
    const onTelClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.('a[href^="tel:"]') as HTMLAnchorElement | null;
      if (!link) return;
      const serviceSlug = pathname?.startsWith('/reservation-en-ligne/')
        ? pathname.replace('/reservation-en-ligne/', '').split('/')[0]
        : undefined;
      trackFunnelStep({
        stepNumber: 3,
        stepName: 'click_phone',
        serviceId: serviceSlug,
      });
    };
    document.addEventListener('click', onTelClick, true);
    return () => document.removeEventListener('click', onTelClick, true);
  }, [pathname]);

  const handleAcceptAll = () => {
    saveConsentState({ analytics: true, ads: true });
    setShowBanner(false);
    setCustomizing(false);
  };

  const handleRejectAll = () => {
    saveConsentState({ analytics: false, ads: false });
    setShowBanner(false);
    setCustomizing(false);
  };

  const handleSaveCustom = () => {
    saveConsentState({ analytics: analyticsOpt, ads: adsOpt });
    setShowBanner(false);
    setCustomizing(false);
  };

  return (
    <>
      {/* Google Consent Mode v2 Default Initialization (Denied by default per CNIL/RGPD) */}
      {(GTM_ID || GA4_ID) && (
        <Script id="airg-consent-mode-v2" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            var saved = null;
            try { saved = JSON.parse(localStorage.getItem('airg_consent_v2')); } catch(e) {}
            gtag('consent', 'default', {
              'ad_storage': saved && saved.ads ? 'granted' : 'denied',
              'ad_user_data': saved && saved.ads ? 'granted' : 'denied',
              'ad_personalization': saved && saved.ads ? 'granted' : 'denied',
              'analytics_storage': saved && saved.analytics ? 'granted' : 'denied',
              'wait_for_update': 500
            });
          `}
        </Script>
      )}

      {GTM_ID && (
        <Script
          id="airg-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      )}

      {GA4_ID && !GTM_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="airg-ga4" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA4_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {/* Bouton discret permanent de gestion des cookies (exigence CNIL) */}
      {!showBanner && (
        <button
          type="button"
          onClick={() => setShowBanner(true)}
          aria-label="Gérer mes préférences cookies"
          style={{
            position: 'fixed',
            bottom: '12px',
            left: '12px',
            zIndex: 9990,
            background: 'rgba(15, 23, 42, 0.82)',
            color: '#F8FAFC',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '999px',
            padding: '0.35rem 0.75rem',
            fontSize: '0.72rem',
            fontWeight: 600,
            cursor: 'pointer',
            backdropFilter: 'blur(6px)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
        >
          <Cookie size={13} />
          <span>Cookies</span>
        </button>
      )}

      {/* Bandeau RGPD / CNIL avec égalité visuelle stricte Accepter / Refuser */}
      {showBanner && (
        <div
          role="dialog"
          aria-label="Gestion du consentement aux cookies"
          style={{
            position: 'fixed',
            bottom: '16px',
            left: '16px',
            right: '16px',
            maxWidth: '680px',
            margin: '0 auto',
            zIndex: 9999,
            background: '#FFFFFF',
            border: '1px solid #CBD5E1',
            borderRadius: '1rem',
            padding: '1.25rem 1.4rem',
            boxShadow: '0 20px 45px rgba(15, 23, 42, 0.18)',
            color: '#0F172A',
          }}
        >
          <div style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: '0.35rem', color: '#0F172A' }}>
            Respect de votre vie privée — Air G Énergie
          </div>
          <p style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.5, margin: '0 0 0.9rem 0' }}>
            Nous utilisons des cookies nécessaires au fonctionnement de la réservation en ligne et, avec votre accord,
            des traceurs de mesure d&apos;audience et de performance publicitaire (Google Analytics / Google Ads) pour
            améliorer nos services dans les Bouches-du-Rhône.
          </p>

          {customizing && (
            <div
              style={{
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '0.75rem',
                padding: '0.85rem',
                marginBottom: '0.9rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                fontSize: '0.83rem',
              }}
            >
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span><strong>Fonctionnement & Paiement Stripe</strong> (obligatoire)</span>
                <input type="checkbox" checked disabled />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                <span><strong>Mesure d&apos;audience</strong> (statistiques de visite anonymisées)</span>
                <input
                  type="checkbox"
                  checked={analyticsOpt}
                  onChange={(e) => setAnalyticsOpt(e.target.checked)}
                />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                <span><strong>Mesure des conversions Google Ads</strong> (attribution publicitaire)</span>
                <input
                  type="checkbox"
                  checked={adsOpt}
                  onChange={(e) => setAdsOpt(e.target.checked)}
                />
              </label>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', justifyContent: 'flex-end' }}>
            {!customizing ? (
              <button
                type="button"
                onClick={() => setCustomizing(true)}
                style={{
                  padding: '0.55rem 0.95rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #CBD5E1',
                  background: '#F8FAFC',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.83rem',
                  cursor: 'pointer',
                }}
              >
                Personnaliser
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSaveCustom}
                style={{
                  padding: '0.55rem 0.95rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #0091DA',
                  background: '#EFF6FF',
                  color: '#006BA6',
                  fontWeight: 700,
                  fontSize: '0.83rem',
                  cursor: 'pointer',
                }}
              >
                Enregistrer mes choix
              </button>
            )}

            <button
              type="button"
              onClick={handleRejectAll}
              style={{
                padding: '0.55rem 1.05rem',
                borderRadius: '0.5rem',
                border: '1.5px solid #0F172A',
                background: '#FFFFFF',
                color: '#0F172A',
                fontWeight: 700,
                fontSize: '0.83rem',
                cursor: 'pointer',
              }}
            >
              Tout refuser
            </button>

            <button
              type="button"
              onClick={handleAcceptAll}
              style={{
                padding: '0.55rem 1.05rem',
                borderRadius: '0.5rem',
                border: '1.5px solid #0091DA',
                background: '#0091DA',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.83rem',
                cursor: 'pointer',
              }}
            >
              Tout accepter
            </button>
          </div>
        </div>
      )}
    </>
  );
}
