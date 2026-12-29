'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ADS_ENTRETIEN_CITIES_22 } from '@/lib/seo-data';
import {
  Megaphone,
  PauseCircle,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  PlusCircle,
  Link2,
  Download,
  RefreshCw,
  Copy,
  Check,
} from 'lucide-react';

interface EligibleService {
  service_id: string;
  catalog_name: string;
  catalog_price_ttc: number;
  landing_path: string;
}

interface ProposalRow {
  id: string;
  campaign_name: string;
  service_id: string;
  target_url: string;
  geo_cities: string[];
  geo_radius_km: number;
  daily_budget_eur: number;
  monthly_budget_cap_eur: number;
  max_cpc_eur: number;
  ad_groups_json: Array<{ name: string; defaultMaxCpcEur: number; status?: string }>;
  rsa_ads_json: Array<{ headlines: string[]; descriptions: string[]; finalUrl: string }>;
  keywords_json: Array<{ adGroup?: string; matchType: string; rawText?: string; text: string }>;
  negative_keywords: string[];
  api_status: string;
  google_ads_campaign_id: string | null;
  created_at: string;
}

interface LiveCampaignStatusRow {
  id: string;
  resourceName: string;
  name: string;
  status: string;
  dailyBudgetEur: number;
}

interface OAuthState {
  status: string;
  account_identifier?: string | null;
  google_project_id?: string | null;
  oauth_client_id?: string | null;
  conversion_action_id?: string | null;
  last_synced_at?: string | null;
}

interface AdsMetricRow {
  metric_date: string;
  campaign_id: string;
  campaign_name: string;
  campaign_status: string;
  impressions: number;
  clicks: number;
  cost_eur: number;
  conversions: number;
  conversion_value_eur: number;
  synced_at?: string | null;
}

interface SearchTermRow {
  searchTerm: string;
  status: string;
  campaignName: string;
  impressions: number;
  clicks: number;
  costEur: number;
  conversions: number;
}

interface PendingAdsCheckout {
  id: string;
  clientName: string;
  clientCity: string | null;
  clientPostalCode: string | null;
  hasPhone: boolean;
  clientPhone: string | null;
  serviceName: string;
  composition: string | null;
  amountQuotedTtc: number;
  paymentStatus: string;
  scheduledDate: string | null;
  timeSlot: string | null;
  bookedAt: string;
}

interface PaidAdsBooking {
  id: string;
  stripeSessionId: string | null;
  clientName: string;
  clientEmail: string | null;
  clientCity: string | null;
  clientPostalCode: string | null;
  clientPhone: string | null;
  serviceName: string;
  composition: string | null;
  amountPaidTtc: number;
  scheduledDate: string | null;
  timeSlot: string | null;
  bookedAt: string;
  hasGclid: boolean;
  adsConversionSentAt: string | null;
  adsConversionTxId: string | null;
}

interface DevisLandingStats {
  uniqueVisitors: number;
  adsVisitors: number;
  phoneClickVisitors: number;
  phoneTotalClicks: number;
  phoneClickRatePct: number;
  googleReviewsVisitors: number;
  googleTotalClicks: number;
  googleReviewsClickRatePct: number;
  gainableBadgeClicks: number;
  slotSelections: number;
  rdvConfirmed: number;
  rdvConversionRatePct: number;
}

interface AdsSiteStats {
  uniqueVisitors: number;
  mobilePct: number;
  gclidConsentPct: number;
  phoneClicks: number;
  phoneClickEvents?: number;
  phoneClickRatePct?: number;
  googleReviewsClicks?: number;
  googleReviewsEvents?: number;
  googleReviewsClickRatePct?: number;
  devisRdvAdsCount?: number;
  slotSelections: number;
  pendingCheckoutsCount: number;
  pendingCheckouts: PendingAdsCheckout[];
  paidBookingsCount: number;
  paidBookings?: PaidAdsBooking[];
  pendingConversionsUploadCount?: number;
  paidRevenueTtc: number;
  latestVisitAt: string | null;
  oldUrlVisits: number;
  newUrlVisits: number;
  devisLandingStats?: DevisLandingStats;
}

interface OfficialGoogleForecast {
  fetchedAt: string;
  geoLabel: string;
  campaignName: string;
  dailyBudgetEur: number;
  maxCpcEur: number;
  keywordsCount: number;
  currentImpressionSharePct: number | null;
  lostByBudgetPct: number | null;
  lostByRankPct: number | null;
  jan2027Forecast: {
    impressions: number | null;
    clicks: number | null;
    costEur: number | null;
    avgCpcEur: number | null;
    ctrPct: number | null;
  } | null;
  historicalMarketVolumes13: {
    december: number;
    january: number;
    february: number;
    march: number;
    april: number;
    janVsDecPct: number | null;
    topKeywords: Array<{ keyword: string; dec: number; jan: number; feb: number; mar: number; apr: number }>;
  } | null;
  apiNote?: string | null;
}

interface SyncHealthState {
  tokenExpired: boolean;
  missingDataManagerScope?: boolean;
  staleSyncHours: number | null;
  lastSyncError: string | null;
  canOneClickReconnect: boolean;
}

const STATUS_BADGES_FR: Record<string, { label: string; bg: string; color: string; border: string }> = {
  PENDING_MANUAL_VALIDATION: {
    label: '⏳ Brouillon interne — À valider par vous',
    bg: '#EFF6FF',
    color: '#1E40AF',
    border: '#BFDBFE',
  },
  APPROVED_PAUSED_ONLY: {
    label: '🔒 Pré-validée en interne — En attente connexion Google Ads (Non envoyée)',
    bg: '#FFFBEB',
    color: '#92400E',
    border: '#FDE68A',
  },
  PUSHED_TO_ADS_PAUSED: {
    label: '✅ Créée dans votre Google Ads (EN PAUSE — 0 € dépensé)',
    bg: '#ECFDF5',
    color: '#065F46',
    border: '#A7F3D0',
  },
  REJECTED: {
    label: '❌ Écartée',
    bg: '#FEF2F2',
    color: '#991B1B',
    border: '#FECACA',
  },
};

function GoogleAdsContent() {
  const searchParams = useSearchParams();
  const [services, setServices] = useState<EligibleService[]>([]);
  const [proposals, setProposals] = useState<ProposalRow[]>([]);
  const [liveCampaigns, setLiveCampaigns] = useState<LiveCampaignStatusRow[]>([]);
  const [confirmToggleCampId, setConfirmToggleCampId] = useState<string | null>(null);
  const [togglingCampId, setTogglingCampId] = useState<string | null>(null);
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});
  const [metrics, setMetrics] = useState<AdsMetricRow[]>([]);
  const [searchTerms, setSearchTerms] = useState<SearchTermRow[]>([]);
  const [googleForecast, setGoogleForecast] = useState<OfficialGoogleForecast | null>(null);
  const [adsSiteStats, setAdsSiteStats] = useState<AdsSiteStats | null>(null);
  const [syncHealth, setSyncHealth] = useState<SyncHealthState>({
    tokenExpired: false,
    staleSyncHours: null,
    lastSyncError: null,
    canOneClickReconnect: false,
  });
  const [totalSpent, setTotalSpent] = useState<number>(0);
  const [killSwitch, setKillSwitch] = useState<boolean>(false);
  const [updatingUrls, setUpdatingUrls] = useState<boolean>(false);
  const [cleaningConversions, setCleaningConversions] = useState<boolean>(false);
  const [globalCap, setGlobalCap] = useState<number>(2000);
  const [dailyCap, setDailyCap] = useState<number>(25);
  const [oauth, setOauth] = useState<OAuthState>({ status: 'disconnected', google_project_id: 'airgenergie-calendar' });

  // Formulaire de connexion OAuth 2.0 Google Ads
  const [showOAuthSetup, setShowOAuthSetup] = useState<boolean>(false);
  const [customerIdInput, setCustomerIdInput] = useState<string>('');
  const [projectIdInput, setProjectIdInput] = useState<string>('airgenergie-calendar');
  const [clientIdInput, setClientIdInput] = useState<string>('');
  const [clientSecretInput, setClientSecretInput] = useState<string>('');
  const [copiedUri, setCopiedUri] = useState<boolean>(false);
  const [syncingLive, setSyncingLive] = useState<boolean>(false);

  // Formulaire Générateur de Campagne en un coup (par défaut sur la locomotive Stripe : Entretien Clim Préventif)
  const [selectedService, setSelectedService] = useState<string>('preventive');
  const [citiesText, setCitiesText] = useState<string>(() =>
    ADS_ENTRETIEN_CITIES_22.map((c) => c.label).join(', ')
  );
  const [radiusKm, setRadiusKm] = useState<number>(45);
  const [dailyBudget, setDailyBudget] = useState<number>(16);
  const [maxCpc, setMaxCpc] = useState<number>(2.0);
  const [msg, setMsg] = useState<string | null>(() => {
    if (searchParams.get('oauth') === 'connected') {
      return '✅ Compte Google Ads reconnecté avec succès via OAuth 2.0 ! Synchronisation automatique lancée.';
    }
    if (searchParams.get('oauth_error')) {
      return `⚠️ Connexion OAuth interrompue : ${searchParams.get('oauth_error')}`;
    }
    return null;
  });

  const redirectUri =
    typeof window !== 'undefined'
      ? `${window.location.origin}/api/admin/oauth/google/callback`
      : 'https://www.airgenergie.fr/api/admin/oauth/google/callback';

  const load = useCallback(async () => {
    const res = await fetch('/api/admin/google-ads');
    if (res.ok) {
      const json = await res.json();
      setServices(json.eligibleServices || []);
      setProposals(json.proposals || []);
      setLiveCampaigns(json.liveCampaigns || []);
      setMetrics(json.metrics || []);
      setSearchTerms(json.searchTerms || []);
      setGoogleForecast(json.googleForecast || null);
      setAdsSiteStats(json.adsSiteStats || null);
      if (json.syncHealth) {
        setSyncHealth(json.syncHealth);
      }
      setTotalSpent(json.totalSpentEur || 0);
      setKillSwitch(Boolean(json.settings?.ads_kill_switch));
      setGlobalCap(Number(json.settings?.ads_global_budget_cap_eur || 2000));
      setDailyCap(Number(json.settings?.ads_daily_budget_cap_eur || 25));
      if (json.oauthConnection) {
        setOauth(json.oauthConnection);
        setCustomerIdInput(json.oauthConnection.account_identifier || json.settings?.google_ads_customer_id || '');
        setProjectIdInput(json.oauthConnection.google_project_id || 'airgenergie-calendar');
        setClientIdInput(json.oauthConnection.oauth_client_id || '');
      }
    }
  }, []);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      void load();
    }, 0);
    // Rafraîchissement automatique toutes les 15 minutes (0 token IA, 0 €)
    const timer = setInterval(() => {
      void load();
    }, 15 * 60 * 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
    };
  }, [load]);

  const handleSaveAndAuthorizeOAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'save_oauth_credentials',
        customerId: customerIdInput,
        googleProjectId: projectIdInput,
        oauthClientId: clientIdInput,
        oauthClientSecret: clientSecretInput,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setMsg(`❌ ${json.error}`);
      return;
    }
    window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
  };

  const handleSyncLiveCampaigns = async () => {
    setSyncingLive(true);
    setMsg(null);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'sync_live_campaigns' }),
    });
    const json = await res.json();
    setSyncingLive(false);
    if (!res.ok) {
      setMsg(`❌ ${json.error}`);
      return;
    }
    const scheduleNote =
      json.removedAdSchedules > 0
        ? ` • Restriction horaire supprimée (${json.removedAdSchedules} plages retirées → diffusion 24h/24 et 7j/7 activée)`
        : '';
    setMsg(`✅ Synchronisation réussie : ${json.syncedRows} lignes de performances récupérées depuis votre compte Google Ads.${scheduleNote}`);
    load();
  };

  const handleUpdateLandingUrls = async () => {
    setUpdatingUrls(true);
    setMsg(null);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_landing_urls' }),
    });
    const json = await res.json();
    setUpdatingUrls(false);
    if (!res.ok) {
      setMsg(`❌ ${json.error || 'Erreur mise à jour URLs Google Ads'}`);
      return;
    }
    const r = json.report || {};
    const warnText = r.warnings?.length ? ` (Alertes : ${r.warnings.join(' • ')})` : '';
    setMsg(
      `✅ URLs Google Ads mises à jour vers /reservation-en-ligne/entretien-climatisation-preventive : ${r.updatedAds || 0} annonce(s) RSA + ${r.updatedSitelinks || 0} lien(s) annexe(s).${warnText}`
    );
    load();
  };

  const handleCleanPrimaryConversions = async () => {
    setCleaningConversions(true);
    setMsg(null);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'clean_primary_conversions' }),
    });
    const json = await res.json();
    setCleaningConversions(false);
    if (!res.ok) {
      setMsg(`❌ ${json.error || 'Erreur nettoyage conversions Google Ads'}`);
      return;
    }
    setMsg(
      `✅ Objectif de conversion nettoyé : ${json.demotedCount || 0} ancienne(s) conversion(s) parasite(s) basculée(s) en Secondaire. Seule la Réservation payée Stripe (ID ${json.keptPrimaryConversionId}) pilote l’optimisation.`
    );
    load();
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const geoCities = citiesText.split(',').map((c) => c.trim()).filter(Boolean);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'generate_proposal',
        serviceId: selectedService,
        geoCities,
        radiusKm,
        dailyBudgetEur: dailyBudget,
        maxCpcEur: maxCpc,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setMsg(`❌ ${json.error}`);
      return;
    }
    setMsg('✅ Brouillon complet généré (Annonce RSA + Mots-clés Exact/Phrase + 27 exclusions). Vérifiez-le ci-dessous avant validation.');
    load();
  };

  const handleApprovePaused = async (proposalId: string) => {
    setMsg(null);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'approve_paused', proposalId }),
    });
    const json = await res.json();
    if (!res.ok) {
      setMsg(`❌ ${json.error}`);
      return;
    }
    if (json.api_status === 'PUSHED_TO_ADS_PAUSED') {
      setMsg('✅ Campagne complète envoyée et créée EN PAUSE dans votre compte Google Ads (Budget + Groupe + Annonce RSA + Mots-clés + 27 exclusions — 0 € engagé) !');
    } else if (!json.oauthConnected) {
      setMsg('🔒 Campagne pré-validée en interne. Connectez votre compte Google Ads ci-dessus pour l’envoyer réellement chez Google en 1 clic (ou téléchargez le CSV Google Ads Editor).');
      setShowOAuthSetup(true);
    } else {
      setMsg(`⚠️ Pré-validée en interne, mais l’API Google Ads a retourné : ${json.apiErrorDetail}`);
    }
    load();
  };

  const handleReject = async (proposalId: string) => {
    await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'reject_proposal', proposalId }),
    });
    load();
  };

  const toggleKillSwitch = async () => {
    await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'toggle_kill_switch', killSwitch: !killSwitch }),
    });
    load();
  };

  const handleSetCampaignLiveStatus = async (campaignIdOrResource: string, nextStatus: 'ENABLED' | 'PAUSED') => {
    setTogglingCampId(campaignIdOrResource);
    setMsg(null);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'set_campaign_live_status',
        campaignId: campaignIdOrResource,
        nextStatus,
      }),
    });
    const json = await res.json();
    setTogglingCampId(null);
    setConfirmToggleCampId(null);
    if (!res.ok) {
      setMsg(`❌ ${json.error || 'Impossible de modifier le statut Google Ads'}`);
      return;
    }
    setMsg(
      nextStatus === 'ENABLED'
        ? `🟢 Campagne ${json.campaignId} ACTIVÉE en direct sur Google Ads ! La diffusion démarre immédiatement.`
        : `⏸️ Campagne ${json.campaignId} remise EN PAUSE sur Google Ads (0,00 € facturé tant qu'elle reste en pause).`
    );
    await load();
  };

  // Export CSV standard compatible Google Ads Editor (Import 1 clic en Pause)
  const downloadGoogleAdsEditorCsv = (p: ProposalRow) => {
    const adGroupName = p.ad_groups_json?.[0]?.name || 'AG1 Search 13';
    const rsa = p.rsa_ads_json?.[0] || { headlines: [], descriptions: [], finalUrl: p.target_url };
    const esc = (v: string | number) => `"${String(v ?? '').replace(/"/g, '""')}"`;

    const headers = [
      'Campaign',
      'Campaign Status',
      'Campaign Type',
      'Budget',
      'Ad Group',
      'Ad Group Status',
      'Max CPC',
      'Keyword',
      'Criterion Type',
      'Ad Type',
      'Final URL',
      'Headline 1',
      'Headline 2',
      'Headline 3',
      'Headline 4',
      'Headline 5',
      'Headline 6',
      'Description 1',
      'Description 2',
    ];

    const lines: string[] = [headers.join(',')];

    // Ligne Annonce RSA
    lines.push(
      [
        esc(p.campaign_name),
        esc('Paused'),
        esc('Search'),
        esc(p.daily_budget_eur),
        esc(adGroupName),
        esc('Paused'),
        esc(p.max_cpc_eur),
        esc(''),
        esc(''),
        esc('Responsive search ad'),
        esc(rsa.finalUrl || p.target_url),
        esc(rsa.headlines[0] || ''),
        esc(rsa.headlines[1] || ''),
        esc(rsa.headlines[2] || ''),
        esc(rsa.headlines[3] || ''),
        esc(rsa.headlines[4] || ''),
        esc(rsa.headlines[5] || ''),
        esc(rsa.descriptions[0] || ''),
        esc(rsa.descriptions[1] || ''),
      ].join(',')
    );

    // Lignes Mots-clés positifs
    for (const kw of p.keywords_json || []) {
      const cleanKw = (kw.rawText || kw.text).replace(/^[\["]|[\]"]$/g, '');
      lines.push(
        [
          esc(p.campaign_name),
          esc('Paused'),
          esc('Search'),
          esc(p.daily_budget_eur),
          esc(adGroupName),
          esc('Paused'),
          esc(p.max_cpc_eur),
          esc(cleanKw),
          esc(kw.matchType === 'EXACT' ? 'Exact' : 'Phrase'),
          esc(''),
          esc(''),
          '', '', '', '', '', '', '', '',
        ].join(',')
      );
    }

    // Lignes Exclusions négatives
    for (const neg of p.negative_keywords || []) {
      lines.push(
        [
          esc(p.campaign_name),
          esc('Paused'),
          esc('Search'),
          esc(p.daily_budget_eur),
          esc(''),
          esc(''),
          esc(''),
          esc(neg),
          esc('Campaign Negative Phrase'),
          esc(''),
          esc(''),
          '', '', '', '', '', '', '', '',
        ].join(',')
      );
    }

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GoogleAds-Paused-${p.service_id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isConnected = oauth.status === 'connected';
  const isSyncBroken = isConnected && (syncHealth.tokenExpired || (syncHealth.staleSyncHours !== null && syncHealth.staleSyncHours > 24));
  const needsUrlMigration =
    proposals.some((p) => (p.target_url || '').includes('/reservation-en-ligne/preventive')) ||
    (adsSiteStats !== null && adsSiteStats.oldUrlVisits > 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.25rem' }}>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ fontSize: 'clamp(1.22rem, 4.2vw, 1.65rem)', fontWeight: 800, color: '#0F172A', margin: 0, lineHeight: 1.25 }}>
            Google Ads Manager — Pilotage Live
          </h1>
          <p style={{ fontSize: '0.84rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Suivi temps réel &amp; création en 1 clic verrouillée en <strong>PAUSE</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', width: '100%' }}>
          <button
            type="button"
            onClick={() => setShowOAuthSetup(!showOAuthSetup)}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '0.6rem',
              border: isSyncBroken
                ? '1.5px solid #F59E0B'
                : isConnected
                  ? '1px solid #A7F3D0'
                  : '1.5px solid #0091DA',
              background: isSyncBroken ? '#FFFBEB' : isConnected ? '#ECFDF5' : '#0091DA',
              color: isSyncBroken ? '#92400E' : isConnected ? '#065F46' : '#FFF',
              fontWeight: 800,
              fontSize: '0.83rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            <Link2 size={16} />
            {isSyncBroken
              ? `🟠 Session OAuth Expirée (${oauth.account_identifier})`
              : isConnected
                ? `🟢 Google Ads Connecté (${oauth.account_identifier})`
                : '🔌 Connecter mon compte Google Ads (OAuth 2.0)'}
          </button>

          {isConnected && (
            <button
              type="button"
              onClick={handleSyncLiveCampaigns}
              disabled={syncingLive}
              style={{
                padding: '0.6rem 1rem',
                borderRadius: '0.6rem',
                border: '1px solid #CBD5E1',
                background: '#FFF',
                color: '#0F172A',
                fontWeight: 700,
                fontSize: '0.83rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <RefreshCw size={15} /> {syncingLive ? 'Synchro...' : 'Synchroniser Google Ads'}
            </button>
          )}

          {isConnected && needsUrlMigration && (
            <button
              type="button"
              onClick={handleUpdateLandingUrls}
              disabled={updatingUrls}
              style={{
                padding: '0.6rem 1rem',
                borderRadius: '0.6rem',
                border: 'none',
                background: '#0091DA',
                color: '#FFF',
                fontWeight: 800,
                fontSize: '0.83rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              🔗 {updatingUrls ? 'Mise à jour...' : 'Mettre à jour URLs Ads (nouvelle page)'}
            </button>
          )}

          {isConnected && !isSyncBroken && (
            <button
              type="button"
              onClick={handleCleanPrimaryConversions}
              disabled={cleaningConversions}
              style={{
                padding: '0.6rem 1rem',
                borderRadius: '0.6rem',
                border: '1px solid #CBD5E1',
                background: '#F8FAFC',
                color: '#334155',
                fontWeight: 700,
                fontSize: '0.83rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              🎯 {cleaningConversions ? 'Nettoyage...' : 'Isoler Conversion Stripe'}
            </button>
          )}

          <button
            type="button"
            onClick={toggleKillSwitch}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '0.6rem',
              border: 'none',
              background: killSwitch ? '#059669' : '#DC2626',
              color: '#FFF',
              fontWeight: 800,
              fontSize: '0.83rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            <ShieldAlert size={16} />
            {killSwitch ? 'Kill-Switch ACTIF' : 'Kill-Switch Urgence'}
          </button>
        </div>
      </div>

      {/* ALERTE D'AUTORISATION DATA MANAGER API (NOUVELLE EXIGENCE GOOGLE ADS CONVERSIONS SERVEUR) */}
      {isConnected && !isSyncBroken && syncHealth.missingDataManagerScope && (
        <div
          style={{
            background: '#EFF6FF',
            border: '2px solid #0091DA',
            borderRadius: '0.95rem',
            padding: '1.05rem 1.25rem',
            marginBottom: '1.35rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.9rem',
          }}
        >
          <div style={{ flex: '1 1 380px' }}>
            <div style={{ fontWeight: 800, fontSize: '0.94rem', color: '#0C4A6E', marginBottom: '0.25rem' }}>
              🎯 Mise à niveau Google Data Manager API requise pour remonter vos ventes Stripe dans Google Ads
              {adsSiteStats?.pendingConversionsUploadCount
                ? ` (${adsSiteStats.pendingConversionsUploadCount} vente payée en attente de remontée)`
                : ''}
            </div>
            <div style={{ fontSize: '0.81rem', color: '#1E3A8A', lineHeight: 1.45 }}>
              Google bloque désormais l’ancien endpoint <code>uploadClickConversions</code> et exige le droit OAuth{' '}
              <code>datamanager</code>. Cliquez une seule fois sur le bouton ci-contre : vos ventes payées via Ads
              seront immédiatement envoyées à Google Ads.
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
            }}
            style={{
              padding: '0.68rem 1.15rem',
              borderRadius: '0.6rem',
              border: 'none',
              background: '#0091DA',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.84rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            🔄 Autoriser Data Manager &amp; Remonter la vente (1 clic) →
          </button>
        </div>
      )}

      {/* ALERTE D'EXPIRATION DU TOKEN OAUTH (7 JOURS MODE TEST GOOGLE CLOUD) + RECONNEXION 1 CLIC */}
      {isSyncBroken && (
        <div
          style={{
            background: '#FFFBEB',
            border: '2px solid #F59E0B',
            borderRadius: '0.95rem',
            padding: '1.1rem 1.25rem',
            marginBottom: '1.35rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.9rem',
          }}
        >
          <div style={{ flex: '1 1 380px' }}>
            <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#92400E', marginBottom: '0.25rem' }}>
              ⚠️ Synchronisation Google Ads interrompue ({syncHealth.staleSyncHours ? `depuis ${Math.round(syncHealth.staleSyncHours / 24)} jour(s)` : 'jeton expiré'})
            </div>
            <div style={{ fontSize: '0.82rem', color: '#78350F', lineHeight: 1.45 }}>
              Le jeton OAuth expire au bout de 7 jours lorsque l’écran de consentement Google Cloud (<strong>{oauth.google_project_id || 'airgenergie-calendar'}</strong>) est en mode <em>Testing</em>.
              Passez-le sur <strong>« En production (Publish App) »</strong> dans Google Cloud Console, puis cliquez sur le bouton ci-contre (aucune clé à ressaisir).
            </div>
          </div>
          {syncHealth.canOneClickReconnect && (
            <button
              type="button"
              onClick={() => {
                window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
              }}
              style={{
                padding: '0.68rem 1.15rem',
                borderRadius: '0.6rem',
                border: 'none',
                background: '#D97706',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.85rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              🔄 Reconnecter Google Ads en 1 clic →
            </button>
          )}
        </div>
      )}

      {/* PANNEAU DE CONNEXION OAUTH 2.0 OFFICIEL GOOGLE ADS */}
      {(showOAuthSetup || !isConnected) && (
        <form
          onSubmit={handleSaveAndAuthorizeOAuth}
          style={{
            background: '#FFFFFF',
            border: '2px solid #0091DA',
            borderRadius: '1rem',
            padding: '1.35rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ fontWeight: 800, fontSize: '1.02rem', color: '#0F172A', marginBottom: '0.4rem' }}>
            🔌 Connexion officielle OAuth 2.0 à votre compte Google Ads (Stockage chiffré AES-256-GCM)
          </div>
          <p style={{ fontSize: '0.82rem', color: '#475569', margin: '0 0 0.85rem 0', lineHeight: 1.5 }}>
            1. Dans votre projet Google Cloud existant (<strong>`airgenergie-calendar`</strong>), activez <em>Google Ads API</em> puis créez un <strong>ID client OAuth 2.0 (Application Web)</strong> avec cette URI de redirection exacte :
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: '0.6rem', padding: '0.55rem 0.85rem', marginBottom: '1rem' }}>
            <code style={{ flex: 1, fontSize: '0.8rem', fontWeight: 700, color: '#0C4A6E', wordBreak: 'break-all' }}>
              {redirectUri}
            </code>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(redirectUri);
                setCopiedUri(true);
                setTimeout(() => setCopiedUri(false), 2000);
              }}
              style={{ padding: '0.35rem 0.7rem', borderRadius: '0.45rem', border: 'none', background: '#0091DA', color: '#FFF', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              {copiedUri ? <Check size={13} /> : <Copy size={13} />} {copiedUri ? 'Copié' : 'Copier URI'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                N° Client Google Ads (10 chiffres) *
              </label>
              <input
                type="text"
                required
                placeholder="Ex: 123-456-7890"
                value={customerIdInput}
                onChange={(e) => setCustomerIdInput(e.target.value)}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.86rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                ID Projet Google Cloud *
              </label>
              <input
                type="text"
                required
                value={projectIdInput}
                onChange={(e) => setProjectIdInput(e.target.value)}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.86rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                Client ID OAuth 2.0 *
              </label>
              <input
                type="text"
                required
                placeholder="...apps.googleusercontent.com"
                value={clientIdInput}
                onChange={(e) => setClientIdInput(e.target.value)}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.86rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                Client Secret OAuth 2.0 *
              </label>
              <input
                type="password"
                placeholder="GOCSPX-..."
                value={clientSecretInput}
                onChange={(e) => setClientSecretInput(e.target.value)}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.86rem' }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{
              padding: '0.65rem 1.25rem',
              borderRadius: '0.6rem',
              border: 'none',
              background: '#059669',
              color: '#FFF',
              fontWeight: 800,
              fontSize: '0.86rem',
              cursor: 'pointer',
            }}
          >
            Enregistrer &amp; Autoriser mon compte Google Ads →
          </button>
        </form>
      )}

      {/* Garde-fou Budgétaire 2 000 € */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Dépensé / Enveloppe Globale</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0F172A', marginTop: '0.2rem' }}>
            {totalSpent.toFixed(2)} € / {globalCap.toFixed(0)} €
          </div>
        </div>
        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Plafond Journalier Autorisé</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0091DA', marginTop: '0.2rem' }}>
            {dailyCap.toFixed(2)} € / jour max
          </div>
        </div>
        <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '0.9rem', padding: '1.1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#065F46' }}>Sécurité Création API</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#065F46', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <PauseCircle size={18} /> Verrou serveur `PAUSED` actif
          </div>
        </div>
      </div>

      {msg && (
        <div style={{ background: '#F0F9FF', border: '1px solid #BAE6FD', color: '#0C4A6E', padding: '0.85rem 1rem', borderRadius: '0.75rem', marginBottom: '1.25rem', fontSize: '0.86rem', fontWeight: 700 }}>
          {msg}
        </div>
      )}

      {/* REPORTING LIVE GOOGLE ADS (CLICS, IMPRESSIONS, COÛT, CONVERSIONS, STATUT RÉEL) */}
      <div
        style={{
          background: '#FFFFFF',
          border: '1.5px solid #CBD5E1',
          borderRadius: '1rem',
          padding: '1.35rem',
          marginBottom: '1.75rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              📊 Reporting Live Google Ads (30 derniers jours)
            </h2>
            <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.2rem' }}>
              {oauth.conversion_action_id
                ? `✅ Conversion Stripe reliée (ID ${oauth.conversion_action_id}) • Marquage auto gclid actif`
                : '⚠️ Cliquez sur "Configurer Conversion Stripe + Photos" pour relier Stripe'}
              {oauth.last_synced_at
                ? ` • Dernière synchro : ${new Date(oauth.last_synced_at).toLocaleString('fr-FR')} (auto / 15 min)`
                : ' • Synchro auto toutes les 15 min'}
            </div>
          </div>
        </div>

        {/* VUE EN DIRECT DES CAMPAGNES PRÉSENTES SUR LE COMPTE GOOGLE ADS (MÊME CELLES EN PAUSE À 0 IMPRESSION) */}
        {liveCampaigns.length > 0 && (
          <div
            style={{
              background: '#F8FAFC',
              border: '1px solid #CBD5E1',
              borderRadius: '0.85rem',
              padding: '0.9rem 1rem',
              marginBottom: '1.1rem',
            }}
          >
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.6rem' }}>
              🎛️ Vos {liveCampaigns.length} campagnes présentes en direct dans votre compte Google Ads ({oauth.account_identifier || '1920613897'}) :
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {liveCampaigns.map((lc) => {
                const isEnabled = lc.status === 'ENABLED';
                return (
                  <div
                    key={lc.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.65rem',
                      background: '#FFFFFF',
                      border: isEnabled ? '1.5px solid #A7F3D0' : '1.5px solid #FDE68A',
                      borderRadius: '0.7rem',
                      padding: '0.65rem 0.9rem',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#0F172A' }}>
                        {lc.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.1rem' }}>
                        ID Google Ads : <code>{lc.id}</code> • Budget configuré : <strong>{lc.dailyBudgetEur.toFixed(2)} €/jour</strong>
                        {!isEnabled && ' (0,00 € dépensé tant qu’en PAUSE)'}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          padding: '0.24rem 0.7rem',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          background: isEnabled ? '#ECFDF5' : '#FFFBEB',
                          color: isEnabled ? '#047857' : '#92400E',
                          border: isEnabled ? '1px solid #A7F3D0' : '1px solid #FDE68A',
                        }}
                      >
                        {isEnabled ? '🟢 EN LIGNE (ACTIVE)' : '⏸️ EN PAUSE (OFF — 0 €)'}
                      </span>

                      <a
                        href={`#campagne-card-${lc.id}`}
                        style={{
                          padding: '0.32rem 0.7rem',
                          borderRadius: '0.45rem',
                          background: '#EFF6FF',
                          border: '1px solid #BFDBFE',
                          color: '#1E40AF',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          textDecoration: 'none',
                        }}
                      >
                        Voir annonces &amp; valider ↓
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(() => {
          // Réconciliation par date (Europe/Paris) des vraies réservations Stripe payées avec gclid
          // afin que le tableau affiche immédiatement le CA réel sans attendre le délai Google Ads (3-6h),
          // et sans jamais compter en double une fois que Google Ads remonte la conversion (Math.max).
          const stripePaidByDate = new Map<string, { count: number; revenue: number }>();
          for (const pb of adsSiteStats?.paidBookings || []) {
            if (!pb.bookedAt) continue;
            const parisDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(
              new Date(pb.bookedAt)
            );
            const prev = stripePaidByDate.get(parisDate) || { count: 0, revenue: 0 };
            stripePaidByDate.set(parisDate, {
              count: prev.count + 1,
              revenue: prev.revenue + Number(pb.amountPaidTtc || 0),
            });
          }

          const reconciledMetrics = metrics.map((m) => {
            const localPaid = stripePaidByDate.get(m.metric_date);
            const apiConv = Number(m.conversions || 0);
            const apiVal = Number(m.conversion_value_eur || 0);
            return {
              ...m,
              effectiveConversions: localPaid ? Math.max(apiConv, localPaid.count) : apiConv,
              effectiveValueEur: localPaid ? Math.max(apiVal, localPaid.revenue) : apiVal,
              isReconciledFromStripe: Boolean(localPaid && apiConv < localPaid.count),
            };
          });

          const totalImpr = reconciledMetrics.reduce((a, m) => a + Number(m.impressions || 0), 0);
          const totalClicks = reconciledMetrics.reduce((a, m) => a + Number(m.clicks || 0), 0);
          const totalCost = reconciledMetrics.reduce((a, m) => a + Number(m.cost_eur || 0), 0);
          const apiTotalConv = reconciledMetrics.reduce((a, m) => a + m.effectiveConversions, 0);
          const apiTotalVal = reconciledMetrics.reduce((a, m) => a + m.effectiveValueEur, 0);
          const totalConv = Math.max(apiTotalConv, Number(adsSiteStats?.paidBookingsCount || 0));
          const totalVal = Math.max(apiTotalVal, Number(adsSiteStats?.paidRevenueTtc || 0));
          const ctr = totalImpr > 0 ? ((totalClicks / totalImpr) * 100).toFixed(2) : '0.00';
          const avgCpc = totalClicks > 0 ? (totalCost / totalClicks).toFixed(2) : '0.00';

          return (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.6rem', marginBottom: '1rem' }}>
                {[
                  { label: 'Impressions', value: totalImpr.toLocaleString('fr-FR'), color: '#0F172A' },
                  { label: 'Clics', value: totalClicks.toLocaleString('fr-FR'), color: '#0091DA' },
                  { label: 'CTR', value: `${ctr} %`, color: '#0F172A' },
                  { label: 'CPC moyen', value: `${avgCpc} €`, color: '#0F172A' },
                  { label: 'Coût réel', value: `${totalCost.toFixed(2)} €`, color: '#DC2626' },
                  { label: 'Conversions Stripe', value: `${totalConv} (${totalVal.toFixed(0)} €)`, color: '#059669' },
                ].map((kpi) => (
                  <div key={kpi.label} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.65rem 0.7rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B' }}>{kpi.label}</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: kpi.color, marginTop: '0.18rem' }}>{kpi.value}</div>
                  </div>
                ))}
              </div>

              {reconciledMetrics.length > 0 ? (
                <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', margin: '0 -0.25rem', padding: '0 0.25rem' }}>
                  <table style={{ width: '100%', minWidth: '580px', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#64748B' }}>
                        <th style={{ padding: '0.5rem 0.4rem' }}>Date</th>
                        <th style={{ padding: '0.5rem 0.4rem' }}>Campagne Google Ads</th>
                        <th style={{ padding: '0.5rem 0.4rem' }}>Statut réel</th>
                        <th style={{ padding: '0.5rem 0.4rem', textAlign: 'right' }}>Impr.</th>
                        <th style={{ padding: '0.5rem 0.4rem', textAlign: 'right' }}>Clics</th>
                        <th style={{ padding: '0.5rem 0.4rem', textAlign: 'right' }}>Coût</th>
                        <th style={{ padding: '0.5rem 0.4rem', textAlign: 'right' }}>Conv.</th>
                        <th style={{ padding: '0.5rem 0.4rem', textAlign: 'right' }}>CA €</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reconciledMetrics.slice(0, 31).map((m, idx) => (
                        <tr key={`${m.metric_date}-${m.campaign_id}-${idx}`} style={{ borderBottom: '1px solid #F1F5F9', background: m.effectiveConversions > 0 ? '#F0FDF4' : undefined }}>
                          <td style={{ padding: '0.55rem 0.4rem', fontWeight: 600 }}>{m.metric_date}</td>
                          <td style={{ padding: '0.55rem 0.4rem', fontWeight: 700, color: '#0F172A' }}>{m.campaign_name}</td>
                          <td style={{ padding: '0.55rem 0.4rem' }}>
                            <span
                              style={{
                                padding: '0.18rem 0.55rem',
                                borderRadius: '999px',
                                fontSize: '0.73rem',
                                fontWeight: 800,
                                background: m.campaign_status === 'ENABLED' ? '#ECFDF5' : '#FFFBEB',
                                color: m.campaign_status === 'ENABLED' ? '#047857' : '#92400E',
                              }}
                            >
                              {m.campaign_status === 'ENABLED' ? '🟢 EN LIGNE' : '⏸️ EN PAUSE'}
                            </span>
                          </td>
                          <td style={{ padding: '0.55rem 0.4rem', textAlign: 'right' }}>{m.impressions}</td>
                          <td style={{ padding: '0.55rem 0.4rem', textAlign: 'right', fontWeight: 800, color: '#0091DA' }}>{m.clicks}</td>
                          <td style={{ padding: '0.55rem 0.4rem', textAlign: 'right' }}>{Number(m.cost_eur).toFixed(2)} €</td>
                          <td style={{ padding: '0.55rem 0.4rem', textAlign: 'right', fontWeight: 800, color: '#059669' }}>{m.effectiveConversions}</td>
                          <td style={{ padding: '0.55rem 0.4rem', textAlign: 'right', fontWeight: m.effectiveValueEur > 0 ? 800 : 400, color: m.effectiveValueEur > 0 ? '#059669' : undefined }}>{m.effectiveValueEur.toFixed(0)} €</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ fontSize: '0.82rem', color: '#64748B', background: '#F8FAFC', borderRadius: '0.6rem', padding: '0.75rem 1rem' }}>
                  Cliquez sur <strong>« Synchroniser Google Ads »</strong> en haut pour afficher votre campagne en direct (statut réel, impressions, clics, coût et conversions Stripe).
                </div>
              )}

              {/* TÉLÉMÉTRIE FIRST-PARTY SITE AIRGENERGIE.FR (CONTINUE MÊME SI OAUTH EXPIRÉ) */}
              {adsSiteStats && (
                <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid #E2E8F0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A' }}>
                      📞 Parcours Réel sur airgenergie.fr (Télémétrie First-Party — 30j)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                      {adsSiteStats.mobilePct}% mobile • {adsSiteStats.gclidConsentPct}% avec gclid accepté
                      {adsSiteStats.latestVisitAt ? ` • Dernier clic Ads reçu : ${new Date(adsSiteStats.latestVisitAt).toLocaleString('fr-FR')}` : ''}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.6rem', marginBottom: '0.9rem' }}>
                    <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.6rem 0.7rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B' }}>Visiteurs Ads site</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0F172A', marginTop: '0.15rem' }}>{adsSiteStats.uniqueVisitors}</div>
                    </div>
                    <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.6rem 0.7rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B' }}>Clics Téléphone (Taux)</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0091DA', marginTop: '0.15rem' }}>
                        {adsSiteStats.phoneClicks}{' '}
                        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0369A1' }}>
                          ({adsSiteStats.phoneClickRatePct ?? 0} %)
                        </span>
                      </div>
                    </div>
                    <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.6rem 0.7rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B' }}>Clics Page Avis Google</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#4338CA', marginTop: '0.15rem' }}>
                        {adsSiteStats.googleReviewsClicks ?? 0}{' '}
                        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#6366F1' }}>
                          ({adsSiteStats.googleReviewsClickRatePct ?? 0} %)
                        </span>
                      </div>
                    </div>
                    <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.6rem 0.7rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B' }}>Créneaux choisis</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0F172A', marginTop: '0.15rem' }}>{adsSiteStats.slotSelections}</div>
                    </div>
                    <div style={{ background: adsSiteStats.pendingCheckoutsCount > 0 ? '#FFFBEB' : '#F8FAFC', border: adsSiteStats.pendingCheckoutsCount > 0 ? '1px solid #FCD34D' : '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.6rem 0.7rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#92400E' }}>Paniers non payés</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#D97706', marginTop: '0.15rem' }}>{adsSiteStats.pendingCheckoutsCount}</div>
                    </div>
                    <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '0.7rem', padding: '0.6rem 0.7rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#065F46' }}>Payés via Ads</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#059669', marginTop: '0.15rem' }}>
                        {adsSiteStats.paidBookingsCount} ({adsSiteStats.paidRevenueTtc.toFixed(0)} €)
                      </div>
                    </div>
                  </div>

                  {/* COMPTEUR DÉDIÉ LANDING PAGE DEVIS CLIM (/devis-installation-climatisation) : TAUX DE CLIC NUMÉRO + PAGE GOOGLE + RDV */}
                  {adsSiteStats.devisLandingStats && (
                    <div
                      style={{
                        background: '#F0F9FF',
                        border: '1.5px solid #BAE6FD',
                        borderRadius: '0.85rem',
                        padding: '0.9rem 1rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          marginBottom: '0.65rem',
                        }}
                      >
                        <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0C4A6E' }}>
                          ❄️ Suivi Pixel &amp; Taux de Clics — Landing Devis Clim (<code>/devis-installation-climatisation</code> • 30j)
                        </div>
                        <a
                          href="/devis-installation-climatisation"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0091DA', textDecoration: 'underline' }}
                        >
                          Ouvrir la landing page ↗
                        </a>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.55rem' }}>
                        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '0.65rem', padding: '0.55rem 0.7rem' }}>
                          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: '#64748B' }}>Visiteurs Landing Devis</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0F172A', marginTop: '0.1rem' }}>
                            {adsSiteStats.devisLandingStats.uniqueVisitors}
                          </div>
                          <div style={{ fontSize: '0.68rem', color: '#64748B' }}>
                            dont {adsSiteStats.devisLandingStats.adsVisitors} via Google Ads
                          </div>
                        </div>

                        <div style={{ background: '#FFFFFF', border: '1px solid #BAE6FD', borderRadius: '0.65rem', padding: '0.55rem 0.7rem' }}>
                          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: '#0369A1' }}>Taux de clic Numéro Tél.</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0091DA', marginTop: '0.1rem' }}>
                            {adsSiteStats.devisLandingStats.phoneClickRatePct} %
                          </div>
                          <div style={{ fontSize: '0.68rem', color: '#475569' }}>
                            {adsSiteStats.devisLandingStats.phoneClickVisitors} visiteur(s) • {adsSiteStats.devisLandingStats.phoneTotalClicks} clic(s)
                          </div>
                        </div>

                        <div style={{ background: '#FFFFFF', border: '1px solid #C7D2FE', borderRadius: '0.65rem', padding: '0.55rem 0.7rem' }}>
                          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: '#3730A3' }}>Taux de clic Page Google</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#4338CA', marginTop: '0.1rem' }}>
                            {adsSiteStats.devisLandingStats.googleReviewsClickRatePct} %
                          </div>
                          <div style={{ fontSize: '0.68rem', color: '#475569' }}>
                            {adsSiteStats.devisLandingStats.googleReviewsVisitors} visiteur(s) • {adsSiteStats.devisLandingStats.googleTotalClicks} clic(s)
                          </div>
                        </div>

                        <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '0.65rem', padding: '0.55rem 0.7rem' }}>
                          <div style={{ fontSize: '0.69rem', fontWeight: 700, color: '#065F46' }}>RDV Devis Confirmés</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#059669', marginTop: '0.1rem' }}>
                            {adsSiteStats.devisLandingStats.rdvConfirmed} ({adsSiteStats.devisLandingStats.rdvConversionRatePct} %)
                          </div>
                          <div style={{ fontSize: '0.68rem', color: '#047857' }}>
                            {adsSiteStats.devisLandingStats.slotSelections} créneau(x) testé(s)
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {(adsSiteStats.paidBookings && adsSiteStats.paidBookings.length > 0) && (
                    <div style={{ background: '#ECFDF5', border: '1.5px solid #6EE7B7', borderRadius: '0.75rem', padding: '0.85rem 1rem', marginBottom: '0.75rem' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.84rem', color: '#065F46', marginBottom: '0.45rem' }}>
                        ✅ Réservation(s) Stripe payée(s) générée(s) par Google Ads :
                      </div>
                      {adsSiteStats.paidBookings.map((pb) => (
                        <div
                          key={pb.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            fontSize: '0.81rem',
                            color: '#064E3B',
                            padding: '0.4rem 0',
                            borderTop: '1px solid rgba(16, 185, 129, 0.18)',
                          }}
                        >
                          <div>
                            <strong>{pb.clientName}</strong> ({pb.clientPostalCode} {pb.clientCity}) —{' '}
                            <strong>{pb.amountPaidTtc.toFixed(2)} € TTC payé</strong> • {pb.serviceName}
                            {pb.composition ? ` (${pb.composition})` : ''}
                            {pb.scheduledDate ? ` • Intervention : ${pb.scheduledDate} (${pb.timeSlot || ''})` : ''}
                          </div>
                          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            {pb.adsConversionSentAt ? (
                              <span
                                style={{
                                  padding: '0.24rem 0.6rem',
                                  borderRadius: '999px',
                                  background: '#D1FAE5',
                                  color: '#065F46',
                                  fontWeight: 800,
                                  fontSize: '0.73rem',
                                }}
                              >
                                ✓ Conversion remontée à Google Ads
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={async () => {
                                  if (syncHealth.missingDataManagerScope) {
                                    window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
                                    return;
                                  }
                                  const r = await fetch('/api/admin/google-ads', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ action: 'backfill_conversions' }),
                                  });
                                  const j = await r.json();
                                  if (!r.ok && j.missingDataManagerScope) {
                                    window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
                                    return;
                                  }
                                  setMsg(
                                    r.ok
                                      ? `✅ ${j.sent || 0} conversion(s) Stripe envoyée(s) à Google Ads via Data Manager API.`
                                      : `❌ ${j.error || 'Erreur remontée conversion'}`
                                  );
                                  void load();
                                }}
                                style={{
                                  padding: '0.28rem 0.65rem',
                                  borderRadius: '0.45rem',
                                  border: 'none',
                                  background: '#0091DA',
                                  color: '#FFF',
                                  fontWeight: 800,
                                  fontSize: '0.74rem',
                                  cursor: 'pointer',
                                }}
                              >
                                🎯 Remonter dans Google Ads (1 clic)
                              </button>
                            )}
                            {pb.clientPhone && (
                              <a
                                href={`tel:${pb.clientPhone}`}
                                style={{
                                  padding: '0.28rem 0.65rem',
                                  borderRadius: '0.45rem',
                                  background: '#059669',
                                  color: '#FFF',
                                  fontWeight: 800,
                                  fontSize: '0.76rem',
                                  textDecoration: 'none',
                                }}
                              >
                                📞 {pb.clientPhone}
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {adsSiteStats.pendingCheckouts.length > 0 && (
                    <div style={{ background: '#FFFBEB', border: '1px solid #FCD34D', borderRadius: '0.75rem', padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.83rem', color: '#92400E', marginBottom: '0.45rem' }}>
                        🔥 Prospect(s) chaud(s) Google Ads arrêté(s) à l’étape CB Stripe (à relancer par téléphone) :
                      </div>
                      {adsSiteStats.pendingCheckouts.map((pc) => (
                        <div
                          key={pc.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            fontSize: '0.8rem',
                            color: '#78350F',
                            padding: '0.35rem 0',
                          }}
                        >
                          <div>
                            <strong>{pc.clientName}</strong> ({pc.clientPostalCode} {pc.clientCity}) —{' '}
                            <strong>{pc.amountQuotedTtc.toFixed(2)} € TTC</strong> • {pc.serviceName}
                            {pc.composition ? ` (${pc.composition})` : ''}
                            {pc.scheduledDate ? ` • Créneau demandé : ${pc.scheduledDate} (${pc.timeSlot || ''})` : ''}
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            {pc.clientPhone && (
                              <a
                                href={`tel:${pc.clientPhone}`}
                                style={{
                                  padding: '0.28rem 0.65rem',
                                  borderRadius: '0.45rem',
                                  background: '#059669',
                                  color: '#FFF',
                                  fontWeight: 800,
                                  fontSize: '0.76rem',
                                  textDecoration: 'none',
                                }}
                              >
                                📞 Appeler {pc.clientPhone}
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* PRÉVISIONS & PART DE MARCHÉ OFFICIELLES GOOGLE ADS — JANVIER 2027 (0 % ESTIMATION INTERNE) */}
              {googleForecast && (() => {
                const daysObserved = Math.max(1, reconciledMetrics.length);
                const isShare = googleForecast.currentImpressionSharePct;
                const proj31ImprSame = Math.round((totalImpr / daysObserved) * 31);
                const proj31ClicksSame = Math.round((totalClicks / daysObserved) * 31);
                const proj31CostSame = Math.round((totalCost / daysObserved) * 31);
                const totalMarket31Impr =
                  isShare && isShare > 0 ? Math.round(proj31ImprSame / (isShare / 100)) : null;
                const maxMarket31Clicks =
                  isShare && isShare > 0 ? Math.round(proj31ClicksSame / (isShare / 100)) : null;

                return (
                  <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.94rem', color: '#0F172A' }}>
                        📈 Part de Marché Réelle Google &amp; Potentiel 31 jours (sur vos {googleForecast.keywordsCount} mots-clés actifs)
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                        Zone : <strong>{googleForecast.geoLabel}</strong> • Réglage actuel : {googleForecast.dailyBudgetEur} €/j (CPC max {googleForecast.maxCpcEur} €)
                      </div>
                    </div>

                    {isShare !== null && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.6rem', marginBottom: '0.75rem' }}>
                        <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '0.7rem', padding: '0.65rem 0.8rem' }}>
                          <div style={{ fontSize: '0.71rem', fontWeight: 700, color: '#065F46' }}>Demande Google déjà captée</div>
                          <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#059669', marginTop: '0.15rem' }}>
                            {isShare} %
                          </div>
                          <div style={{ fontSize: '0.71rem', color: '#047857', marginTop: '0.1rem' }}>
                            Votre annonce sort sur près de 6 recherches sur 10
                          </div>
                        </div>

                        <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '0.7rem', padding: '0.65rem 0.8rem' }}>
                          <div style={{ fontSize: '0.71rem', fontWeight: 700, color: '#92400E' }}>Manqué (Plafond CPC {googleForecast.maxCpcEur} €)</div>
                          <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#D97706', marginTop: '0.15rem' }}>
                            {googleForecast.lostByRankPct ?? 0} %
                          </div>
                          <div style={{ fontSize: '0.71rem', color: '#78350F', marginTop: '0.1rem' }}>
                            Enchères où un concurrent paie &gt; {googleForecast.maxCpcEur} €
                          </div>
                        </div>

                        <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.65rem 0.8rem' }}>
                          <div style={{ fontSize: '0.71rem', fontWeight: 700, color: '#475569' }}>Manqué (Plafond {googleForecast.dailyBudgetEur} €/j)</div>
                          <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0F172A', marginTop: '0.15rem' }}>
                            {googleForecast.lostByBudgetPct ?? 0} %
                          </div>
                          <div style={{ fontSize: '0.71rem', color: '#64748B', marginTop: '0.1rem' }}>
                            Jours où le budget quotidien a plafonné
                          </div>
                        </div>

                        <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '0.7rem', padding: '0.65rem 0.8rem' }}>
                          <div style={{ fontSize: '0.71rem', fontWeight: 700, color: '#1E40AF' }}>Rythme sur 31 jours (réglage actuel)</div>
                          <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0091DA', marginTop: '0.15rem' }}>
                            ~{proj31ClicksSame} clics ({proj31CostSame} €)
                          </div>
                          <div style={{ fontSize: '0.71rem', color: '#1E3A8A', marginTop: '0.1rem' }}>
                            {maxMarket31Clicks && totalMarket31Impr
                              ? `Plafond 100 % du marché 13 : ~${maxMarket31Clicks} clics (${totalMarket31Impr.toLocaleString('fr-FR')} rech.)`
                              : `~${proj31ImprSame.toLocaleString('fr-FR')} affichages / 31j`}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* TERMES DE RECHERCHE RÉELS GOOGLE ADS */}
              {searchTerms.length > 0 && (
                <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid #E2E8F0' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', marginBottom: '0.6rem' }}>
                    🔍 Termes de recherche réels tapés sur Google (30 derniers jours)
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', minWidth: '500px', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#64748B' }}>
                          <th style={{ padding: '0.45rem 0.4rem' }}>Requête tapée par l’internaute</th>
                          <th style={{ padding: '0.45rem 0.4rem', textAlign: 'right' }}>Impr.</th>
                          <th style={{ padding: '0.45rem 0.4rem', textAlign: 'right' }}>Clics</th>
                          <th style={{ padding: '0.45rem 0.4rem', textAlign: 'right' }}>Coût</th>
                          <th style={{ padding: '0.45rem 0.4rem', textAlign: 'right' }}>Conv.</th>
                        </tr>
                      </thead>
                      <tbody>
                        {searchTerms.slice(0, 15).map((st, i) => (
                          <tr key={`${st.searchTerm}-${i}`} style={{ borderBottom: '1px solid #F1F5F9' }}>
                            <td style={{ padding: '0.45rem 0.4rem', fontWeight: 700, color: '#0F172A' }}>{st.searchTerm}</td>
                            <td style={{ padding: '0.45rem 0.4rem', textAlign: 'right' }}>{st.impressions}</td>
                            <td style={{ padding: '0.45rem 0.4rem', textAlign: 'right', fontWeight: 800, color: '#0091DA' }}>{st.clicks}</td>
                            <td style={{ padding: '0.45rem 0.4rem', textAlign: 'right' }}>{st.costEur.toFixed(2)} €</td>
                            <td style={{ padding: '0.45rem 0.4rem', textAlign: 'right', fontWeight: 800, color: '#059669' }}>{st.conversions}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          );
        })()}
      </div>

      {/* GÉNÉRATEUR DE CAMPAGNE SEARCH SUR MESURE */}
      <form
        onSubmit={handleGenerate}
        style={{ background: '#FFF', border: '1.5px solid #BAE6FD', borderRadius: '1rem', padding: '1.4rem', marginBottom: '2rem' }}
      >
        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={19} color="#0091DA" /> Préparer une campagne Search complète « en un coup »
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Prestation ou Landing Page cible
            </label>
            <select
              value={selectedService}
              onChange={(e) => {
                const nextVal = e.target.value;
                setSelectedService(nextVal);
                if (nextVal === 'devis') {
                  setCitiesText(ADS_ENTRETIEN_CITIES_22.map((c) => c.label).join(', '));
                  setRadiusKm(40);
                }
              }}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700, background: '#FFF' }}
            >
              {services.map((s) => (
                <option key={s.service_id} value={s.service_id}>
                  {Number(s.catalog_price_ttc) > 0
                    ? `${s.catalog_name} — ${s.catalog_price_ttc} € TTC`
                    : `${s.catalog_name} — RDV 0 €`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Rayon autour de Miramas (km)
            </label>
            <input
              type="number"
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Budget journalier (€/j — max {dailyCap} €)
            </label>
            <input
              type="number"
              step="1"
              max={dailyCap}
              value={dailyBudget}
              onChange={(e) => setDailyBudget(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Plafond CPC Max (€)
            </label>
            <input
              type="number"
              step="0.1"
              value={maxCpc}
              onChange={(e) => setMaxCpc(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
            Communes ciblées en présence stricte (`PRESENCE_ONLY`, Bouches-du-Rhône — 13)
          </label>
          <input
            type="text"
            value={citiesText}
            onChange={(e) => setCitiesText(e.target.value)}
            style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.86rem' }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '0.65rem 1.25rem',
            borderRadius: '0.6rem',
            border: 'none',
            background: '#0091DA',
            color: '#FFF',
            fontWeight: 700,
            fontSize: '0.88rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <Megaphone size={16} /> Générer le brouillon complet (12 titres + 4 descriptions + mots-clés + exclusions)
        </button>
      </form>

      {/* FILE D'ATTENTE DE VALIDATION DES CAMPAGNES */}
      <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.85rem' }}>
        Campagnes Générées, Détail Complet des Annonces &amp; Validation ({proposals.length})
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
        {proposals.map((p) => {
          const numericCampId = p.google_ads_campaign_id
            ? p.google_ads_campaign_id.split('/').pop() || ''
            : '';
          const liveCamp = liveCampaigns.find((lc) => lc.id === numericCampId);
          const isLiveEnabled = liveCamp?.status === 'ENABLED';
          const isDevisCampaign = p.service_id === 'devis';
          const isExpanded = expandedDetails[p.id] ?? isDevisCampaign;
          const st =
            p.api_status === 'PUSHED_TO_ADS_PAUSED' && isLiveEnabled
              ? {
                  label: '🟢 EN LIGNE SUR GOOGLE ADS (Campagne active)',
                  bg: '#ECFDF5',
                  color: '#047857',
                  border: '#6EE7B7',
                }
              : STATUS_BADGES_FR[p.api_status] || STATUS_BADGES_FR.PENDING_MANUAL_VALIDATION;

          const adGroups =
            Array.isArray(p.ad_groups_json) && p.ad_groups_json.length > 0
              ? p.ad_groups_json
              : [{ name: 'Groupe d’annonces Search 13', defaultMaxCpcEur: p.max_cpc_eur }];
          const rsaList = Array.isArray(p.rsa_ads_json) ? p.rsa_ads_json : [];
          const ag1Kws = (p.keywords_json || []).filter((k) => k.adGroup === 'AG1');
          const ag2Kws = (p.keywords_json || []).filter((k) => k.adGroup === 'AG2');

          return (
            <div
              key={p.id}
              id={numericCampId ? `campagne-card-${numericCampId}` : undefined}
              style={{
                background: '#FFF',
                border: isDevisCampaign ? '2px solid #0091DA' : '1px solid #E2E8F0',
                borderRadius: '1rem',
                padding: '1.35rem',
                boxShadow: isDevisCampaign ? '0 8px 24px rgba(0, 145, 218, 0.08)' : undefined,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.08rem', color: '#0F172A' }}>{p.campaign_name}</div>
                  <div style={{ fontSize: '0.82rem', color: '#006BA6', fontWeight: 700, marginTop: '0.2rem' }}>
                    Destination :{' '}
                    <a href={p.target_url} target="_blank" rel="noopener noreferrer" style={{ color: '#0091DA', textDecoration: 'underline' }}>
                      {p.target_url}
                    </a>{' '}
                    • Budget : <strong>{Number(p.daily_budget_eur).toFixed(2)} €/j</strong> • CPC Manuel maîtrisé :{' '}
                    <strong>
                      {adGroups.length > 1
                        ? adGroups.map((ag) => `${Number(ag.defaultMaxCpcEur).toFixed(2)} €`).join(' / ')
                        : `${Number(p.max_cpc_eur).toFixed(2)} €`}
                    </strong>{' '}
                    • Ciblage chirurgical : <strong>{p.geo_cities?.length || 22} communes (Miramas → Cabriès) + 6 villes exclues</strong>
                  </div>
                  {numericCampId && (
                    <div style={{ fontSize: '0.76rem', color: '#475569', marginTop: '0.2rem' }}>
                      ID officiel Google Ads : <code>{numericCampId}</code> • Recherche Google uniquement (Display &amp; Partenaires désactivés) • Présence physique stricte (<code>PRESENCE</code>)
                    </div>
                  )}
                </div>
                <span
                  style={{
                    padding: '0.32rem 0.8rem',
                    borderRadius: '999px',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    background: st.bg,
                    color: st.color,
                    border: `1.5px solid ${st.border}`,
                  }}
                >
                  {st.label}
                </span>
              </div>

              {/* BARRE D'ACTION DE VALIDATION / MISE EN LIGNE OU PAUSE EN 2 CLICS SÉCURISÉS */}
              {p.api_status === 'PUSHED_TO_ADS_PAUSED' && numericCampId && (
                <div
                  style={{
                    background: isLiveEnabled ? '#ECFDF5' : '#FFFBEB',
                    border: isLiveEnabled ? '1.5px solid #6EE7B7' : '1.5px solid #FCD34D',
                    borderRadius: '0.8rem',
                    padding: '0.9rem 1rem',
                    marginBottom: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ flex: '1 1 320px' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.88rem', color: isLiveEnabled ? '#065F46' : '#92400E' }}>
                      {isLiveEnabled
                        ? '🟢 Cette campagne est actuellement ACTIVE et diffuse vos annonces sur Google.'
                        : '⏸️ Cette campagne est déjà créée dans votre Google Ads et verrouillée EN PAUSE (0,00 € dépensé).'}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: isLiveEnabled ? '#047857' : '#78350F', marginTop: '0.15rem' }}>
                      {isLiveEnabled
                        ? 'Vous pouvez la remettre en pause à tout moment en 1 clic ci-contre.'
                        : 'Vérifiez tranquillement les 2 groupes d’annonces, les photos et les mots-clés ci-dessous. Dès que tout vous convient, cliquez sur « Valider & Mettre en ligne ».'}
                    </div>
                  </div>

                  {confirmToggleCampId === numericCampId ? (
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      <button
                        type="button"
                        disabled={togglingCampId === numericCampId}
                        onClick={() =>
                          handleSetCampaignLiveStatus(numericCampId, isLiveEnabled ? 'PAUSED' : 'ENABLED')
                        }
                        style={{
                          padding: '0.58rem 1rem',
                          borderRadius: '0.55rem',
                          border: 'none',
                          background: isLiveEnabled ? '#D97706' : '#059669',
                          color: '#FFF',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                        }}
                      >
                        {togglingCampId === numericCampId
                          ? 'Envoi à Google Ads...'
                          : isLiveEnabled
                            ? '✓ Confirmer la mise en PAUSE (0 €)'
                            : `✓ Confirmer l’activation (${Number(p.daily_budget_eur).toFixed(0)} €/j)`}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmToggleCampId(null)}
                        style={{
                          padding: '0.58rem 0.85rem',
                          borderRadius: '0.55rem',
                          border: '1px solid #CBD5E1',
                          background: '#FFF',
                          color: '#334155',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                        }}
                      >
                        Annuler
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmToggleCampId(numericCampId)}
                      style={{
                        padding: '0.62rem 1.15rem',
                        borderRadius: '0.6rem',
                        border: 'none',
                        background: isLiveEnabled ? '#D97706' : '#059669',
                        color: '#FFF',
                        fontWeight: 800,
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                      }}
                    >
                      {isLiveEnabled ? (
                        <>
                          <PauseCircle size={16} /> Mettre la campagne en PAUSE
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={16} /> Valider &amp; Mettre en ligne sur Google Ads →
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {/* APERÇU COMPLET DE TOUS LES GROUPES D'ANNONCES (AG1 GAINABLE 1,80 € + AG2 CLIM RÉVERSIBLE 1,75 €) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.85rem', marginBottom: '0.95rem' }}>
                {adGroups.map((ag, agIdx) => {
                  const rsa = rsaList[agIdx] || rsaList[0];
                  const groupKws =
                    agIdx === 0 && ag1Kws.length > 0
                      ? ag1Kws
                      : agIdx === 1 && ag2Kws.length > 0
                        ? ag2Kws
                        : p.keywords_json || [];
                  return (
                    <div
                      key={`${ag.name}-${agIdx}`}
                      style={{
                        background: '#F8FAFC',
                        border: '1px solid #CBD5E1',
                        borderRadius: '0.8rem',
                        padding: '0.95rem',
                        fontSize: '0.81rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.87rem' }}>
                          {ag.name}
                        </div>
                        <span
                          style={{
                            padding: '0.18rem 0.55rem',
                            borderRadius: '999px',
                            background: '#EFF6FF',
                            border: '1px solid #BFDBFE',
                            color: '#1E40AF',
                            fontWeight: 800,
                            fontSize: '0.73rem',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          CPC max : {Number(ag.defaultMaxCpcEur || p.max_cpc_eur).toFixed(2)} €
                        </span>
                      </div>

                      {rsa && (
                        <>
                          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '0.6rem', padding: '0.7rem', marginBottom: '0.6rem' }}>
                            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748B', marginBottom: '0.2rem' }}>
                              Sponsorisé • airgenergie.fr
                            </div>
                            <div style={{ fontWeight: 800, color: '#1A0DAB', fontSize: '0.88rem', marginBottom: '0.2rem' }}>
                              {rsa.headlines.slice(0, 3).join(' | ')}
                            </div>
                            <div style={{ color: '#047857', fontSize: '0.73rem', marginBottom: '0.25rem', wordBreak: 'break-all' }}>
                              {rsa.finalUrl}
                            </div>
                            <div style={{ color: '#334155', fontSize: '0.78rem', lineHeight: 1.4 }}>
                              {rsa.descriptions.slice(0, 2).join(' ')}
                            </div>
                          </div>

                          {isExpanded && (
                            <div style={{ marginTop: '0.55rem' }}>
                              <div style={{ fontWeight: 800, fontSize: '0.75rem', color: '#334155', marginBottom: '0.3rem' }}>
                                Les {rsa.headlines.length} titres RSA enregistrés :
                              </div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.55rem' }}>
                                {rsa.headlines.map((h, hi) => (
                                  <span
                                    key={`${h}-${hi}`}
                                    style={{
                                      background: '#FFF',
                                      border: '1px solid #CBD5E1',
                                      borderRadius: '0.4rem',
                                      padding: '0.18rem 0.45rem',
                                      fontSize: '0.72rem',
                                      fontWeight: 600,
                                      color: '#0F172A',
                                    }}
                                  >
                                    {hi + 1}. {h}
                                  </span>
                                ))}
                              </div>

                              <div style={{ fontWeight: 800, fontSize: '0.75rem', color: '#334155', marginBottom: '0.25rem' }}>
                                Les {rsa.descriptions.length} descriptions RSA (90 car. max) :
                              </div>
                              <ul style={{ margin: '0 0 0.55rem 1.1rem', padding: 0, fontSize: '0.74rem', color: '#334155', lineHeight: 1.45 }}>
                                {rsa.descriptions.map((d, di) => (
                                  <li key={`${d}-${di}`}>{d}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </>
                      )}

                      <div style={{ fontSize: '0.74rem', color: '#475569' }}>
                        <strong>Mots-clés du groupe ({groupKws.length}) :</strong>{' '}
                        {groupKws.slice(0, isExpanded ? 24 : 8).map((k) => k.text).join(' • ')}
                        {groupKws.length > (isExpanded ? 24 : 8) ? ` … (+${groupKws.length - (isExpanded ? 24 : 8)} autres sur vos 22 villes)` : ''}
                      </div>
                      {isDevisCampaign && agIdx === 1 && (
                        <div style={{ fontSize: '0.72rem', color: '#B45309', fontWeight: 700, marginTop: '0.35rem' }}>
                          🛡️ Anti-cannibalisation active : mots-clés négatifs internes <code>&quot;gainable&quot;</code> et <code>&quot;airzone&quot;</code> posés sur ce groupe.
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* EXTENSIONS VISUELLES, PHOTOS 600x600, APPEL, ACCROCHES, LIENS ANNEXES & ZONES GÉOGRAPHIQUES */}
              {isDevisCampaign && isExpanded && (
                <div
                  style={{
                    background: '#F0F9FF',
                    border: '1px solid #BAE6FD',
                    borderRadius: '0.8rem',
                    padding: '0.95rem',
                    marginBottom: '0.95rem',
                    fontSize: '0.79rem',
                  }}
                >
                  <div style={{ fontWeight: 800, color: '#0C4A6E', fontSize: '0.86rem', marginBottom: '0.6rem' }}>
                    🖼️ Les 15 Extensions &amp; Photos Réelles attachées à votre Campagne Installation (`24678231806`) :
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.75rem' }}>
                    {[
                      { src: '/images/chantiers/install-gainable-1.jpg', label: 'Photo 1 : Gainable Salon' },
                      { src: '/images/chantiers/install-split-daikin-2.jpg', label: 'Photo 2 : Split Daikin' },
                      { src: '/images/chantiers/install-outdoor-daikin-3.jpg', label: 'Photo 3 : Groupes Daikin' },
                    ].map((img) => (
                      <div
                        key={img.src}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          background: '#FFF',
                          border: '1px solid #CBD5E1',
                          borderRadius: '0.55rem',
                          padding: '0.35rem 0.6rem',
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.label}
                          style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '0.35rem' }}
                        />
                        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0F172A' }}>{img.label}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.55rem', color: '#1E3A8A', fontSize: '0.75rem' }}>
                    <div>
                      <strong>📞 Extension d’appel :</strong> 04 13 41 49 01
                    </div>
                    <div>
                      <strong>🏷️ Extrait de site (Types) :</strong> Clim Gainable Airzone, Multi-Split Réversible, Mono-Split Mural, Console Basse, Cassette / DRV Pro
                    </div>
                    <div>
                      <strong>✨ 6 Accroches :</strong> Étude &amp; Devis Gratuits • Expert Vérifié Gainable • Garantie Décennale • Plus de 200 Avis Google • Agenda RDV en Direct • Zéro Sous-Traitance
                    </div>
                    <div>
                      <strong>🔗 4 Liens annexes :</strong> Choisir Mon Créneau RDV • Clim Gainable &amp; Airzone • Maison, Appart &amp; Société • Plus de 200 Avis 5/5
                    </div>
                  </div>
                </div>
              )}

              <div style={{ fontSize: '0.78rem', color: '#0F172A', marginBottom: '0.4rem' }}>
                <strong>📍 22 Communes ciblées en présence stricte :</strong>{' '}
                {(p.geo_cities && p.geo_cities.length > 0
                  ? p.geo_cities
                  : ADS_ENTRETIEN_CITIES_22.map((c) => c.label)
                ).join(', ')}
              </div>
              <div style={{ fontSize: '0.77rem', color: '#B91C1C', marginBottom: '0.4rem' }}>
                <strong>🚫 6 Villes exclues géographiquement :</strong> Marseille, Martigues, Fos-sur-Mer, Port-de-Bouc, Vitrolles, Berre-l&apos;Étang
              </div>
              <div style={{ fontSize: '0.77rem', color: '#DC2626', marginBottom: '0.95rem' }}>
                <strong>🛡️ Mots-clés négatifs ({p.negative_keywords.length}) :</strong>{' '}
                {p.negative_keywords.slice(0, isExpanded ? 85 : 18).join(', ')}
                {!isExpanded && p.negative_keywords.length > 18 ? '…' : ''}
              </div>

              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedDetails((prev) => ({
                      ...prev,
                      [p.id]: !isExpanded,
                    }))
                  }
                  style={{
                    padding: '0.52rem 0.95rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #BAE6FD',
                    background: '#F0F9FF',
                    color: '#0369A1',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  {isExpanded ? 'Masquer le détail complet ▲' : 'Voir tous les titres, photos & mots-clés ▼'}
                </button>

                {p.api_status !== 'PUSHED_TO_ADS_PAUSED' && p.api_status !== 'REJECTED' && (
                  <button
                    type="button"
                    onClick={() => handleApprovePaused(p.id)}
                    style={{
                      padding: '0.55rem 1rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      background: '#059669',
                      color: '#FFF',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <CheckCircle2 size={15} />
                    {isConnected
                      ? 'Envoyer toute la campagne sur Google Ads (EN PAUSE)'
                      : 'Pré-valider / Envoyer vers Google Ads (EN PAUSE)'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => downloadGoogleAdsEditorCsv(p)}
                  style={{
                    padding: '0.55rem 1rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #CBD5E1',
                    background: '#FFF',
                    color: '#0F172A',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <Download size={15} /> Télécharger CSV Google Ads Editor
                </button>

                {p.api_status !== 'PUSHED_TO_ADS_PAUSED' && (
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch('/api/admin/google-ads', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ action: 'delete_proposal', proposalId: p.id }),
                      });
                      setMsg('🗑️ Brouillon supprimé.');
                      await load();
                    }}
                    style={{
                      padding: '0.55rem 0.9rem',
                      borderRadius: '0.5rem',
                      border: '1px solid #FECACA',
                      background: '#FEF2F2',
                      color: '#B91C1C',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    Supprimer ce brouillon
                  </button>
                )}

                {p.api_status === 'PENDING_MANUAL_VALIDATION' && (
                  <button
                    type="button"
                    onClick={() => handleReject(p.id)}
                    style={{
                      padding: '0.55rem 1rem',
                      borderRadius: '0.5rem',
                      border: '1px solid #FECACA',
                      background: '#FEF2F2',
                      color: '#991B1B',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <XCircle size={15} /> Écarter
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminGoogleAdsPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', color: '#64748B' }}>Chargement Google Ads Manager...</div>}>
      <GoogleAdsContent />
    </Suspense>
  );
}
