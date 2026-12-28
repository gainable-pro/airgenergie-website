'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Megaphone,
  PauseCircle,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  PlusCircle,
  Download,
  RefreshCw,
  Copy,
  Check,
  Phone,
  ChevronDown,
  ChevronUp,
  ExternalLink,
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
  ad_groups_json: Array<{ name: string; defaultMaxCpcEur: number }>;
  rsa_ads_json: Array<{ headlines: string[]; descriptions: string[]; finalUrl: string }>;
  keywords_json: Array<{ matchType: string; rawText?: string; text: string }>;
  negative_keywords: string[];
  api_status: string;
  google_ads_campaign_id: string | null;
  created_at: string;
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

interface AdsSiteStats {
  uniqueVisitors: number;
  mobilePct: number;
  gclidConsentPct: number;
  phoneClicks: number;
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
}

interface SyncHealthState {
  tokenExpired: boolean;
  missingDataManagerScope?: boolean;
  dataManagerApiNotEnabled?: boolean;
  dataManagerEnableUrl?: string | null;
  conversionUploadError?: string | null;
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
    label: '🔒 Pré-validée — En attente connexion Google Ads',
    bg: '#FFFBEB',
    color: '#92400E',
    border: '#FDE68A',
  },
  PUSHED_TO_ADS_PAUSED: {
    label: '✅ Envoyée dans Google Ads (EN PAUSE)',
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

const fmtEur = (n: number) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

function GoogleAdsContent() {
  const searchParams = useSearchParams();
  const [services, setServices] = useState<EligibleService[]>([]);
  const [proposals, setProposals] = useState<ProposalRow[]>([]);
  const [metrics, setMetrics] = useState<AdsMetricRow[]>([]);
  const [searchTerms, setSearchTerms] = useState<SearchTermRow[]>([]);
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
  const [uploadingConversions, setUploadingConversions] = useState<boolean>(false);
  const [globalCap, setGlobalCap] = useState<number>(2000);
  const [dailyCap, setDailyCap] = useState<number>(25);
  const [oauth, setOauth] = useState<OAuthState>({ status: 'disconnected', google_project_id: 'airgenergie-calendar' });

  // Tiroirs repliables pour garder la page ultra-propre par défaut
  const [showAllDays, setShowAllDays] = useState<boolean>(false);
  const [showAdvancedTools, setShowAdvancedTools] = useState<boolean>(false);
  const [showOAuthSetup, setShowOAuthSetup] = useState<boolean>(false);

  const [customerIdInput, setCustomerIdInput] = useState<string>('');
  const [projectIdInput, setProjectIdInput] = useState<string>('airgenergie-calendar');
  const [clientIdInput, setClientIdInput] = useState<string>('');
  const [clientSecretInput, setClientSecretInput] = useState<string>('');
  const [copiedUri, setCopiedUri] = useState<boolean>(false);
  const [syncingLive, setSyncingLive] = useState<boolean>(false);

  // Formulaire Générateur de Campagne (dans le tiroir avancé)
  const [selectedService, setSelectedService] = useState<string>('preventive');
  const [citiesText, setCitiesText] = useState<string>('Miramas, Salon-de-Provence, Aix-en-Provence, Istres, Martigues');
  const [radiusKm, setRadiusKm] = useState<number>(45);
  const [dailyBudget, setDailyBudget] = useState<number>(16);
  const [maxCpc, setMaxCpc] = useState<number>(2.0);
  const [msg, setMsg] = useState<string | null>(() => {
    if (searchParams.get('oauth') === 'connected') {
      return '✅ Compte Google Ads connecté avec succès !';
    }
    if (searchParams.get('oauth_error')) {
      return `⚠️ Connexion Google interrompue : ${searchParams.get('oauth_error')}`;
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
      setMetrics(json.metrics || []);
      setSearchTerms(json.searchTerms || []);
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
    setMsg(`✅ Chiffres mis à jour depuis Google Ads (${json.syncedRows} jours synchronisés).`);
    void load();
  };

  const handleBackfillConversions = async () => {
    if (syncHealth.missingDataManagerScope) {
      window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
      return;
    }
    setUploadingConversions(true);
    setMsg(null);
    const r = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'backfill_conversions' }),
    });
    const j = await r.json();
    setUploadingConversions(false);
    if (!r.ok && j.missingDataManagerScope) {
      window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
      return;
    }
    if (!r.ok) {
      setMsg(`⚠️ ${j.error || 'Impossible de renvoyer la vente à Google Ads.'}`);
      void load();
      return;
    }
    setMsg(`✅ ${j.sent || 0} vente(s) payée(s) envoyée(s) à Google Ads !`);
    void load();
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
    setMsg(
      `✅ Liens de l'annonce mis à jour vers la nouvelle page (${r.updatedAds || 0} annonce(s), ${r.updatedSitelinks || 0} lien(s) annexe(s)).`
    );
    void load();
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
      setMsg(`❌ ${json.error || 'Erreur nettoyage objectifs Google Ads'}`);
      return;
    }
    setMsg(`✅ Objectif Google Ads nettoyé : seules vos vraies ventes payées Stripe comptent désormais comme objectif principal.`);
    void load();
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const geoCities = citiesText
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);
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
    setMsg('✅ Brouillon de campagne préparé en Pause. Vérifiez-le ci-dessous avant de l’envoyer.');
    void load();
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
      setMsg('✅ Campagne créée EN PAUSE dans votre compte Google Ads (0 € dépensé tant que vous ne l’activez pas) !');
    } else if (!json.oauthConnected) {
      setMsg('🔒 Campagne enregistrée en interne. Connectez Google Ads pour l’envoyer en 1 clic.');
      setShowOAuthSetup(true);
    } else {
      setMsg(`⚠️ Google Ads a répondu : ${json.apiErrorDetail}`);
    }
    void load();
  };

  const handleReject = async (proposalId: string) => {
    await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'reject_proposal', proposalId }),
    });
    void load();
  };

  const toggleKillSwitch = async () => {
    await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'toggle_kill_switch', killSwitch: !killSwitch }),
    });
    void load();
  };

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
          '',
          '',
          '',
          '',
          '',
          '',
          '',
          '',
        ].join(',')
      );
    }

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
          '',
          '',
          '',
          '',
          '',
          '',
          '',
          '',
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
  const isSyncBroken =
    isConnected && (syncHealth.tokenExpired || (syncHealth.staleSyncHours !== null && syncHealth.staleSyncHours > 24));

  // Réconciliation des ventes Stripe payées avec gclid jour par jour
  const stripePaidByDate = new Map<string, { count: number; revenue: number }>();
  for (const pb of adsSiteStats?.paidBookings || []) {
    if (!pb.bookedAt) continue;
    const parisDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date(pb.bookedAt));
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
    };
  });

  const totalImpr = reconciledMetrics.reduce((a, m) => a + Number(m.impressions || 0), 0);
  const totalClicks = reconciledMetrics.reduce((a, m) => a + Number(m.clicks || 0), 0);
  const totalCost = reconciledMetrics.reduce((a, m) => a + Number(m.cost_eur || 0), 0);
  const apiTotalConv = reconciledMetrics.reduce((a, m) => a + m.effectiveConversions, 0);
  const apiTotalVal = reconciledMetrics.reduce((a, m) => a + m.effectiveValueEur, 0);
  const totalPaidClients = Math.max(apiTotalConv, Number(adsSiteStats?.paidBookingsCount || 0));
  const totalPaidEur = Math.max(apiTotalVal, Number(adsSiteStats?.paidRevenueTtc || 0));
  const avgCpc = totalClicks > 0 ? totalCost / totalClicks : 0;
  const gainBeforeLabor = totalPaidEur - totalCost;
  const returnPerEuro = totalCost > 0 ? (totalPaidEur / totalCost).toFixed(1) : null;
  const remainingEnvelope = Math.max(0, globalCap - totalSpent);

  const paidBookingsList = adsSiteStats?.paidBookings || [];
  const pendingCheckoutsList = adsSiteStats?.pendingCheckouts || [];
  const pendingUploadCount = adsSiteStats?.pendingConversionsUploadCount || 0;

  return (
    <div>
      {/* EN-TÊTE SIMPLE */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '0.85rem',
          marginBottom: '1.25rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.7rem)', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Ma Pub Google Ads
          </h1>
          <p style={{ fontSize: '0.84rem', color: '#64748B', margin: '0.2rem 0 0 0' }}>
            {isConnected && !isSyncBroken
              ? `🟢 Compte connecté (${oauth.account_identifier})${oauth.last_synced_at ? ` • Mis à jour le ${new Date(oauth.last_synced_at).toLocaleString('fr-FR')}` : ''}`
              : isSyncBroken
                ? '🟠 Reconnexion Google requise'
                : '🔌 Compte non connecté'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {isConnected && (
            <button
              type="button"
              onClick={handleSyncLiveCampaigns}
              disabled={syncingLive}
              style={{
                padding: '0.55rem 0.95rem',
                borderRadius: '0.6rem',
                border: '1px solid #CBD5E1',
                background: '#FFFFFF',
                color: '#0F172A',
                fontWeight: 700,
                fontSize: '0.83rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <RefreshCw size={15} /> {syncingLive ? 'Mise à jour...' : 'Actualiser mes chiffres'}
            </button>
          )}

          <button
            type="button"
            onClick={toggleKillSwitch}
            style={{
              padding: '0.55rem 0.95rem',
              borderRadius: '0.6rem',
              border: 'none',
              background: killSwitch ? '#059669' : '#DC2626',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.83rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <ShieldAlert size={15} />
            {killSwitch ? 'Verrou Urgence ACTIF' : 'Arrêt d’urgence Pub'}
          </button>
        </div>
      </div>

      {/* MESSAGES DE RETOUR */}
      {msg && (
        <div
          style={{
            background: '#F0F9FF',
            border: '1px solid #BAE6FD',
            color: '#0C4A6E',
            padding: '0.85rem 1rem',
            borderRadius: '0.75rem',
            marginBottom: '1.2rem',
            fontSize: '0.86rem',
            fontWeight: 700,
          }}
        >
          {msg}
        </div>
      )}

      {/* ALERTE 1 : CONNEXION EXPIRÉE */}
      {isSyncBroken && (
        <div
          style={{
            background: '#FFFBEB',
            border: '2px solid #F59E0B',
            borderRadius: '0.95rem',
            padding: '1rem 1.2rem',
            marginBottom: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.85rem',
          }}
        >
          <div style={{ flex: '1 1 320px', fontSize: '0.84rem', color: '#78350F', lineHeight: 1.45 }}>
            <strong>⚠️ La connexion Google Ads doit être renouvelée.</strong> Cliquez sur le bouton ci-contre pour relancer la mise à jour automatique des chiffres.
          </div>
          <button
            type="button"
            onClick={() => {
              window.location.href = '/api/admin/oauth/google/start?provider=google_ads';
            }}
            style={{
              padding: '0.6rem 1.1rem',
              borderRadius: '0.55rem',
              border: 'none',
              background: '#D97706',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            🔄 Reconnecter Google Ads en 1 clic →
          </button>
        </div>
      )}

      {/* ALERTE 2 : REMONTÉE DES VENTES VERS GOOGLE ADS BLOQUÉE (EXPLICATION EN FRANÇAIS SIMPLE) */}
      {isConnected && !isSyncBroken && pendingUploadCount > 0 && (syncHealth.missingDataManagerScope || syncHealth.dataManagerApiNotEnabled || syncHealth.conversionUploadError) && (
        <div
          style={{
            background: '#EFF6FF',
            border: '1.5px solid #0091DA',
            borderRadius: '0.95rem',
            padding: '1rem 1.2rem',
            marginBottom: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.85rem',
          }}
        >
          <div style={{ flex: '1 1 360px' }}>
            <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0C4A6E', marginBottom: '0.2rem' }}>
              🎯 {pendingUploadCount} vente(s) payée(s) ({fmtEur(totalPaidEur)}) pas encore visible(s) dans Google Ads
            </div>
            <div style={{ fontSize: '0.81rem', color: '#1E3A8A', lineHeight: 1.45 }}>
              {syncHealth.dataManagerApiNotEnabled
                ? 'Étape unique : cliquez d’abord sur « 1. Activer dans Google Cloud » (bouton Activer sur la page Google), puis cliquez sur « 2. Envoyer mes ventes à Google ».'
                : syncHealth.missingDataManagerScope
                  ? 'Cliquez sur le bouton ci-contre pour autoriser Google à recevoir vos ventes Stripe automatiquement.'
                  : `Détail renvoyé par Google : ${syncHealth.conversionUploadError}`}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {syncHealth.dataManagerApiNotEnabled && syncHealth.dataManagerEnableUrl && (
              <a
                href={syncHealth.dataManagerEnableUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '0.58rem 1rem',
                  borderRadius: '0.55rem',
                  background: '#0F172A',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                1. Activer dans Google Cloud <ExternalLink size={14} />
              </a>
            )}
            <button
              type="button"
              onClick={handleBackfillConversions}
              disabled={uploadingConversions}
              style={{
                padding: '0.58rem 1rem',
                borderRadius: '0.55rem',
                border: 'none',
                background: '#0091DA',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              {uploadingConversions
                ? 'Envoi...'
                : syncHealth.dataManagerApiNotEnabled
                  ? '2. Envoyer mes ventes à Google'
                  : '🔄 Envoyer mes ventes à Google →'}
            </button>
          </div>
        </div>
      )}

      {/* LES 4 GROS CHIFFRES DE VOTRE PUB EN FRANÇAIS SIMPLE */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '0.95rem', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569' }}>1. Dépensé en pub (30j)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#DC2626', margin: '0.3rem 0' }}>{fmtEur(totalCost)}</div>
          <div style={{ fontSize: '0.77rem', color: '#64748B' }}>
            Il vous reste <strong>{fmtEur(remainingEnvelope)}</strong> sur votre enveloppe de {globalCap.toFixed(0)} €
          </div>
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '0.95rem', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569' }}>2. Encaissé grâce à la pub</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#059669', margin: '0.3rem 0' }}>{fmtEur(totalPaidEur)}</div>
          <div style={{ fontSize: '0.77rem', color: '#64748B' }}>
            <strong>{totalPaidClients} client(s)</strong> ont payé en ligne par CB après avoir cliqué sur l&apos;annonce
          </div>
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '0.95rem', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569' }}>3. Solde (Encaissé − Pub)</div>
          <div
            style={{
              fontSize: '1.6rem',
              fontWeight: 900,
              color: gainBeforeLabor >= 0 ? '#059669' : '#DC2626',
              margin: '0.3rem 0',
            }}
          >
            {gainBeforeLabor >= 0 ? `+${fmtEur(gainBeforeLabor)}` : fmtEur(gainBeforeLabor)}
          </div>
          <div style={{ fontSize: '0.77rem', color: '#64748B' }}>
            {returnPerEuro ? `Chaque 1 € mis en pub vous a rapporté ${returnPerEuro} € de CA` : 'En attente de dépenses'}
          </div>
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '0.95rem', padding: '1.15rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569' }}>4. Visiteurs amenés par Google</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0091DA', margin: '0.3rem 0' }}>
            {totalClicks} clics
          </div>
          <div style={{ fontSize: '0.77rem', color: '#64748B' }}>
            Sur {totalImpr.toLocaleString('fr-FR')} affichages Google ({fmtEur(avgCpc)} par clic en moyenne)
          </div>
        </div>
      </div>

      {/* VOS VENTES PAYÉES & PROSPECTS CHAUDS VENUS DE LA PUB */}
      <div
        style={{
          background: '#FFFFFF',
          border: '1.5px solid #CBD5E1',
          borderRadius: '1rem',
          padding: '1.25rem 1.35rem',
          marginBottom: '1.5rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '0.85rem',
          }}
        >
          <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            👥 Vos clients &amp; prospects amenés par Google Ads
          </h2>
          {adsSiteStats && (
            <div style={{ fontSize: '0.77rem', color: '#475569', fontWeight: 600 }}>
              Sur le site (30j) : <strong>{adsSiteStats.uniqueVisitors}</strong> visiteurs Ads ({adsSiteStats.mobilePct}% mobile) •{' '}
              <strong>{adsSiteStats.phoneClicks}</strong> clic(s) téléphone •{' '}
              <strong>{adsSiteStats.slotSelections}</strong> créneau(x) choisi(s)
              {adsSiteStats.latestVisitAt
                ? ` • Dernier clic : ${new Date(adsSiteStats.latestVisitAt).toLocaleString('fr-FR')}`
                : ''}
            </div>
          )}
        </div>

        {paidBookingsList.length === 0 && pendingCheckoutsList.length === 0 ? (
          <div style={{ fontSize: '0.84rem', color: '#64748B' }}>
            Aucune réservation ou panier issu de Google Ads sur les 30 derniers jours.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {paidBookingsList.length > 0 && (
              <div
                style={{
                  background: '#ECFDF5',
                  border: '1.5px solid #6EE7B7',
                  borderRadius: '0.8rem',
                  padding: '0.9rem 1rem',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#065F46', marginBottom: '0.5rem' }}>
                  ✅ Clients ayant payé en ligne ({paidBookingsList.length}) :
                </div>
                {paidBookingsList.map((pb) => (
                  <div
                    key={pb.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      fontSize: '0.83rem',
                      color: '#064E3B',
                      padding: '0.45rem 0',
                      borderTop: '1px solid rgba(16, 185, 129, 0.2)',
                    }}
                  >
                    <div>
                      <strong>{pb.clientName}</strong> ({pb.clientPostalCode} {pb.clientCity}) —{' '}
                      <strong>{fmtEur(pb.amountPaidTtc)} payés</strong> • {pb.serviceName}
                      {pb.composition ? ` (${pb.composition})` : ''}
                      {pb.scheduledDate ? ` • RDV : ${pb.scheduledDate} (${pb.timeSlot || ''})` : ''}
                    </div>
                    <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      {pb.adsConversionSentAt ? (
                        <span
                          style={{
                            padding: '0.22rem 0.6rem',
                            borderRadius: '999px',
                            background: '#D1FAE5',
                            color: '#065F46',
                            fontWeight: 800,
                            fontSize: '0.73rem',
                          }}
                        >
                          ✓ Transmis à Google Ads
                        </span>
                      ) : (
                        <span
                          style={{
                            padding: '0.22rem 0.6rem',
                            borderRadius: '999px',
                            background: '#FEF3C7',
                            color: '#92400E',
                            fontWeight: 700,
                            fontSize: '0.73rem',
                          }}
                        >
                          En attente d&apos;envoi Google
                        </span>
                      )}
                      {pb.clientPhone && (
                        <a
                          href={`tel:${pb.clientPhone}`}
                          style={{
                            padding: '0.32rem 0.7rem',
                            borderRadius: '0.45rem',
                            background: '#059669',
                            color: '#FFF',
                            fontWeight: 800,
                            fontSize: '0.77rem',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                          }}
                        >
                          <Phone size={13} /> {pb.clientPhone}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {pendingCheckoutsList.length > 0 && (
              <div
                style={{
                  background: '#FFFBEB',
                  border: '1.5px solid #FCD34D',
                  borderRadius: '0.8rem',
                  padding: '0.9rem 1rem',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#92400E', marginBottom: '0.5rem' }}>
                  📞 Prospects arrêtés devant le paiement CB (à rappeler — ceux qui ont payé ensuite sont déjà retirés) :
                </div>
                {pendingCheckoutsList.map((pc) => (
                  <div
                    key={pc.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      fontSize: '0.83rem',
                      color: '#78350F',
                      padding: '0.45rem 0',
                      borderTop: '1px solid rgba(245, 158, 11, 0.2)',
                    }}
                  >
                    <div>
                      <strong>{pc.clientName}</strong> ({pc.clientPostalCode} {pc.clientCity}) —{' '}
                      <strong>{fmtEur(pc.amountQuotedTtc)} TTC</strong> • {pc.serviceName}
                      {pc.composition ? ` (${pc.composition})` : ''}
                      {pc.scheduledDate ? ` • Créneau choisi : ${pc.scheduledDate} (${pc.timeSlot || ''})` : ''}
                    </div>
                    {pc.clientPhone ? (
                      <a
                        href={`tel:${pc.clientPhone}`}
                        style={{
                          padding: '0.35rem 0.75rem',
                          borderRadius: '0.45rem',
                          background: '#059669',
                          color: '#FFF',
                          fontWeight: 800,
                          fontSize: '0.78rem',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                        }}
                      >
                        <Phone size={13} /> Appeler {pc.clientPhone}
                      </a>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: '#92400E' }}>Pas de téléphone renseigné</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* DEUX TABLEAUX LISIBLES : CE QUE LES GENS TAPENT SUR GOOGLE & DÉTAIL JOUR PAR JOUR */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.15rem',
          marginBottom: '1.5rem',
        }}
      >
        {/* Ce que les internautes ont tapé sur Google */}
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.2rem' }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.75rem 0' }}>
            🔍 Ce que les gens ont tapé sur Google
          </h3>
          {searchTerms.length === 0 ? (
            <div style={{ fontSize: '0.83rem', color: '#64748B', lineHeight: 1.45 }}>
              Cliquez sur <strong>« Actualiser mes chiffres »</strong> en haut pour charger les mots exacts tapés par les internautes sur Google.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.81rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#64748B' }}>
                    <th style={{ padding: '0.45rem 0.35rem' }}>Recherche tapée</th>
                    <th style={{ padding: '0.45rem 0.35rem', textAlign: 'right' }}>Clics</th>
                    <th style={{ padding: '0.45rem 0.35rem', textAlign: 'right' }}>Dépensé</th>
                  </tr>
                </thead>
                <tbody>
                  {searchTerms.slice(0, 12).map((st, i) => (
                    <tr key={`${st.searchTerm}-${i}`} style={{ borderBottom: '1px solid #F1F5F9' }}>
                      <td style={{ padding: '0.45rem 0.35rem', fontWeight: 600, color: '#0F172A' }}>{st.searchTerm}</td>
                      <td style={{ padding: '0.45rem 0.35rem', textAlign: 'right', fontWeight: 800, color: '#0091DA' }}>{st.clicks}</td>
                      <td style={{ padding: '0.45rem 0.35rem', textAlign: 'right' }}>{fmtEur(st.costEur)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Historique jour par jour */}
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              📅 Résumé jour par jour
            </h3>
            {reconciledMetrics.length > 7 && (
              <button
                type="button"
                onClick={() => setShowAllDays(!showAllDays)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0091DA',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                {showAllDays ? 'Voir 7 jours' : `Voir les ${reconciledMetrics.length} jours`}
              </button>
            )}
          </div>

          {reconciledMetrics.length === 0 ? (
            <div style={{ fontSize: '0.83rem', color: '#64748B' }}>Aucune journée synchronisée.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.81rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#64748B' }}>
                    <th style={{ padding: '0.45rem 0.35rem' }}>Date</th>
                    <th style={{ padding: '0.45rem 0.35rem', textAlign: 'right' }}>Clics</th>
                    <th style={{ padding: '0.45rem 0.35rem', textAlign: 'right' }}>Dépensé</th>
                    <th style={{ padding: '0.45rem 0.35rem', textAlign: 'right' }}>Encaissé</th>
                  </tr>
                </thead>
                <tbody>
                  {reconciledMetrics.slice(0, showAllDays ? 31 : 7).map((m, idx) => (
                    <tr
                      key={`${m.metric_date}-${m.campaign_id}-${idx}`}
                      style={{
                        borderBottom: '1px solid #F1F5F9',
                        background: m.effectiveValueEur > 0 ? '#ECFDF5' : undefined,
                      }}
                    >
                      <td style={{ padding: '0.48rem 0.35rem', fontWeight: 600 }}>
                        {new Date(`${m.metric_date}T12:00:00`).toLocaleDateString('fr-FR', {
                          weekday: 'short',
                          day: '2-digit',
                          month: '2-digit',
                        })}
                      </td>
                      <td style={{ padding: '0.48rem 0.35rem', textAlign: 'right', fontWeight: 700, color: '#0091DA' }}>{m.clicks}</td>
                      <td style={{ padding: '0.48rem 0.35rem', textAlign: 'right' }}>{fmtEur(Number(m.cost_eur))}</td>
                      <td
                        style={{
                          padding: '0.48rem 0.35rem',
                          textAlign: 'right',
                          fontWeight: m.effectiveValueEur > 0 ? 800 : 400,
                          color: m.effectiveValueEur > 0 ? '#059669' : '#94A3B8',
                        }}
                      >
                        {m.effectiveValueEur > 0 ? fmtEur(m.effectiveValueEur) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* TIROIR REPLIÉ PAR DÉFAUT : OUTILS TECHNIQUES & CRÉATION DE NOUVELLES CAMPAGNES */}
      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1rem 1.2rem' }}>
        <button
          type="button"
          onClick={() => setShowAdvancedTools(!showAdvancedTools)}
          style={{
            width: '100%',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontWeight: 800,
            fontSize: '0.88rem',
            color: '#334155',
          }}
        >
          <span>🔧 Mode avancé : Créer une nouvelle campagne (en Pause) &amp; réglages techniques Google Ads</span>
          {showAdvancedTools ? <ChevronUp size={19} /> : <ChevronDown size={19} />}
        </button>

        {(showAdvancedTools || !isConnected || showOAuthSetup) && (
          <div style={{ marginTop: '1.15rem', paddingTop: '1.15rem', borderTop: '1px solid #E2E8F0' }}>
            {/* Barre d'actions techniques */}
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              <button
                type="button"
                onClick={() => setShowOAuthSetup(!showOAuthSetup)}
                style={{
                  padding: '0.5rem 0.9rem',
                  borderRadius: '0.55rem',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: '#0F172A',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                🔌 Configurer les clés OAuth Google
              </button>

              {isConnected && (
                <>
                  <button
                    type="button"
                    onClick={handleUpdateLandingUrls}
                    disabled={updatingUrls}
                    style={{
                      padding: '0.5rem 0.9rem',
                      borderRadius: '0.55rem',
                      border: '1px solid #CBD5E1',
                      background: '#FFFFFF',
                      color: '#0F172A',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                    }}
                  >
                    🔗 {updatingUrls ? 'Mise à jour...' : 'Vérifier URLs de l’annonce'}
                  </button>

                  <button
                    type="button"
                    onClick={handleCleanPrimaryConversions}
                    disabled={cleaningConversions}
                    style={{
                      padding: '0.5rem 0.9rem',
                      borderRadius: '0.55rem',
                      border: '1px solid #CBD5E1',
                      background: '#FFFFFF',
                      color: '#0F172A',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                    }}
                  >
                    🎯 {cleaningConversions ? 'Nettoyage...' : 'Garder uniquement la vente Stripe en objectif principal'}
                  </button>
                </>
              )}

              <div
                style={{
                  padding: '0.5rem 0.85rem',
                  borderRadius: '0.55rem',
                  background: '#ECFDF5',
                  border: '1px solid #A7F3D0',
                  color: '#065F46',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <PauseCircle size={15} /> Plafond max : {dailyCap} €/jour • Toute création forcée EN PAUSE
              </div>
            </div>

            {/* Panneau OAuth 2.0 */}
            {(showOAuthSetup || !isConnected) && (
              <form
                onSubmit={handleSaveAndAuthorizeOAuth}
                style={{
                  background: '#FFFFFF',
                  border: '2px solid #0091DA',
                  borderRadius: '0.95rem',
                  padding: '1.25rem',
                  marginBottom: '1.35rem',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0F172A', marginBottom: '0.4rem' }}>
                  🔌 Identifiants OAuth 2.0 Google Ads (chiffrés AES-256)
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: '#F8FAFC',
                    border: '1px solid #CBD5E1',
                    borderRadius: '0.55rem',
                    padding: '0.5rem 0.75rem',
                    marginBottom: '0.9rem',
                  }}
                >
                  <code style={{ flex: 1, fontSize: '0.78rem', fontWeight: 700, color: '#0C4A6E', wordBreak: 'break-all' }}>
                    {redirectUri}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(redirectUri);
                      setCopiedUri(true);
                      setTimeout(() => setCopiedUri(false), 2000);
                    }}
                    style={{
                      padding: '0.32rem 0.65rem',
                      borderRadius: '0.45rem',
                      border: 'none',
                      background: '#0091DA',
                      color: '#FFF',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    {copiedUri ? <Check size={13} /> : <Copy size={13} />} {copiedUri ? 'Copié' : 'Copier'}
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.8rem', marginBottom: '0.9rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                      N° Client Google Ads (10 chiffres) *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerIdInput}
                      onChange={(e) => setCustomerIdInput(e.target.value)}
                      style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                      Projet Google Cloud *
                    </label>
                    <input
                      type="text"
                      required
                      value={projectIdInput}
                      onChange={(e) => setProjectIdInput(e.target.value)}
                      style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                      Client ID OAuth *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientIdInput}
                      onChange={(e) => setClientIdInput(e.target.value)}
                      style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#334155', marginBottom: '0.25rem' }}>
                      Client Secret OAuth
                    </label>
                    <input
                      type="password"
                      placeholder="Laisser vide si déjà enregistré"
                      value={clientSecretInput}
                      onChange={(e) => setClientSecretInput(e.target.value)}
                      style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1' }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    padding: '0.6rem 1.15rem',
                    borderRadius: '0.55rem',
                    border: 'none',
                    background: '#059669',
                    color: '#FFF',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                  }}
                >
                  Enregistrer &amp; Autoriser Google Ads →
                </button>
              </form>
            )}

            {/* Générateur de nouvelle campagne en Pause */}
            <form
              onSubmit={handleGenerate}
              style={{
                background: '#FFFFFF',
                border: '1px solid #CBD5E1',
                borderRadius: '0.95rem',
                padding: '1.25rem',
                marginBottom: '1.35rem',
              }}
            >
              <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.85rem 0', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <PlusCircle size={18} color="#0091DA" /> Préparer une nouvelle campagne (créée en Pause, 0 € engagé)
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', marginBottom: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>
                    Prestation à promouvoir
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', fontWeight: 700, background: '#FFF' }}
                  >
                    {services.map((s) => (
                      <option key={s.service_id} value={s.service_id}>
                        {s.catalog_name} — {s.catalog_price_ttc} € TTC
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>
                    Rayon autour de Miramas (km)
                  </label>
                  <input
                    type="number"
                    value={radiusKm}
                    onChange={(e) => setRadiusKm(Number(e.target.value))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>
                    Budget par jour (€/j — max {dailyCap} €)
                  </label>
                  <input
                    type="number"
                    step="1"
                    max={dailyCap}
                    value={dailyBudget}
                    onChange={(e) => setDailyBudget(Number(e.target.value))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>
                    Prix max par clic (€)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={maxCpc}
                    onChange={(e) => setMaxCpc(Number(e.target.value))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '0.85rem' }}>
                <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#475569', marginBottom: '0.25rem' }}>
                  Villes ciblées dans le 13
                </label>
                <input
                  type="text"
                  value={citiesText}
                  onChange={(e) => setCitiesText(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', fontSize: '0.84rem' }}
                />
              </div>

              <button
                type="submit"
                style={{
                  padding: '0.6rem 1.15rem',
                  borderRadius: '0.55rem',
                  border: 'none',
                  background: '#0091DA',
                  color: '#FFF',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Megaphone size={15} /> Préparer le brouillon de campagne
              </button>
            </form>

            {/* Campagnes préparées */}
            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', marginBottom: '0.65rem' }}>
              Campagnes préparées ({proposals.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {proposals.map((p) => {
                const rsa = p.rsa_ads_json?.[0];
                const st = STATUS_BADGES_FR[p.api_status] || STATUS_BADGES_FR.PENDING_MANUAL_VALIDATION;
                return (
                  <div key={p.id} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.65rem' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0F172A' }}>{p.campaign_name}</div>
                        <div style={{ fontSize: '0.79rem', color: '#006BA6', fontWeight: 600 }}>
                          Page : {p.target_url} • Budget : {p.daily_budget_eur} €/j (clic max {p.max_cpc_eur} €)
                        </div>
                      </div>
                      <span
                        style={{
                          padding: '0.24rem 0.65rem',
                          borderRadius: '999px',
                          fontSize: '0.73rem',
                          fontWeight: 800,
                          background: st.bg,
                          color: st.color,
                          border: `1px solid ${st.border}`,
                        }}
                      >
                        {st.label}
                      </span>
                    </div>

                    {rsa && (
                      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.65rem', padding: '0.75rem', marginBottom: '0.75rem', fontSize: '0.8rem' }}>
                        <div style={{ fontWeight: 700, color: '#1E40AF', marginBottom: '0.2rem' }}>
                          Titres : {rsa.headlines.slice(0, 3).join(' | ')}
                        </div>
                        <div style={{ color: '#334155', marginBottom: '0.4rem' }}>{rsa.descriptions.slice(0, 2).join(' ')}</div>
                        <div style={{ fontSize: '0.76rem', color: '#475569', marginBottom: '0.25rem' }}>
                          <strong>Mots-clés ({p.keywords_json.length}) :</strong> {p.keywords_json.slice(0, 10).map((k) => k.text).join(' • ')}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#DC2626' }}>
                          <strong>Exclusions ({p.negative_keywords.length}) :</strong> {p.negative_keywords.slice(0, 15).join(', ')}...
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                      {p.api_status !== 'PUSHED_TO_ADS_PAUSED' && p.api_status !== 'REJECTED' && (
                        <button
                          type="button"
                          onClick={() => handleApprovePaused(p.id)}
                          style={{
                            padding: '0.5rem 0.9rem',
                            borderRadius: '0.5rem',
                            border: 'none',
                            background: '#059669',
                            color: '#FFF',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <CheckCircle2 size={14} /> Envoyer sur Google Ads (EN PAUSE)
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => downloadGoogleAdsEditorCsv(p)}
                        style={{
                          padding: '0.5rem 0.9rem',
                          borderRadius: '0.5rem',
                          border: '1px solid #CBD5E1',
                          background: '#FFF',
                          color: '#0F172A',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <Download size={14} /> Exporter CSV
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
                            padding: '0.5rem 0.85rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #FECACA',
                            background: '#FEF2F2',
                            color: '#B91C1C',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                          }}
                        >
                          Supprimer
                        </button>
                      )}

                      {p.api_status === 'PENDING_MANUAL_VALIDATION' && (
                        <button
                          type="button"
                          onClick={() => handleReject(p.id)}
                          style={{
                            padding: '0.5rem 0.85rem',
                            borderRadius: '0.5rem',
                            border: '1px solid #FECACA',
                            background: '#FEF2F2',
                            color: '#991B1B',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <XCircle size={14} /> Écarter
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminGoogleAdsPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', color: '#64748B' }}>Chargement de vos résultats Google Ads...</div>}>
      <GoogleAdsContent />
    </Suspense>
  );
}
