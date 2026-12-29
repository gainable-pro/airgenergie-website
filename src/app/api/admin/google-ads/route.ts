import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import {
  applyRefreshedAdminCookies,
  decryptOAuthToken,
  encryptOAuthToken,
  logAdminAudit,
  verifyAdminRequest,
} from '@/lib/admin-auth';
import { backfillPendingGoogleAdsConversions } from '@/lib/google-conversions-server';
import { filterGenuineUnpaidBookings } from '@/lib/booking-cleaners';
import {
  ADS_ENTRETIEN_CITIES_22,
  ADS_INCLUDED_GEO_CONSTANTS_22,
  ADS_EXCLUDED_GEO_CONSTANTS,
  ADS_EXCLUDED_CITY_KEYWORDS,
} from '@/lib/seo-data';

const DEFAULT_NEGATIVE_KEYWORDS = [
  'gratuit',
  'devis gratuit',
  'soi même',
  'tutoriel',
  'youtube',
  'comment nettoyer',
  'produit nettoyant',
  'bombe désinfectante',
  'leroy merlin',
  'castorama',
  'bricoman',
  'manomano',
  'emploi',
  'recrutement',
  'salaire',
  'formation',
  'stage',
  'alternance',
  'voiture',
  'automobile',
  'norauto',
  'feu vert',
  'midas',
  'recharge gaz auto',
  'location',
  'occasion',
  'notice pdf',
  'rge',
  'qualipac',
  'maprimerenov',
  'prime renov',
  'pompe a chaleur air eau',
  'pac air eau',
  'chaudiere',
  'comment faire',
  'faire soi meme',
  'nettoyage filtre',
  'nettoyer filtre',
  'recharger',
  ...ADS_EXCLUDED_CITY_KEYWORDS,
];

const INSTALLATION_NEGATIVE_KEYWORDS = [
  'soi même',
  'tutoriel',
  'youtube',
  'comment installer',
  'comment poser',
  'faire soi meme',
  'leroy merlin',
  'castorama',
  'bricoman',
  'manomano',
  'brico depot',
  'emploi',
  'recrutement',
  'salaire',
  'formation',
  'stage',
  'alternance',
  'voiture',
  'automobile',
  'norauto',
  'feu vert',
  'midas',
  'recharge gaz auto',
  'location',
  'occasion',
  'leboncoin',
  'notice pdf',
  'rge',
  'qualipac',
  'maprimerenov',
  'prime renov',
  'cee',
  'aide etat',
  'pompe a chaleur air eau',
  'pac air eau',
  'chaudiere',
  'climatiseur mobile',
  'clim mobile',
  'climatiseur portable',
  'monobloc',
  'entretien climatisation',
  'nettoyage filtre',
  'nettoyer filtre',
  'depannage',
  'panne',
  ...ADS_EXCLUDED_CITY_KEYWORDS,
];

const CLEAN_SHORT_LABELS: Record<string, string> = {
  devis: 'Installation Clim & Gainable',
  'pac-air-eau': 'Entretien PAC Air/Eau',
  preventive: 'Entretien Clim Split',
  curative: 'Clim Curatif Vapeur',
  'double-split': 'Entretien Clim Bi-Split',
  'tri-split': 'Entretien Clim Tri-Split',
  gainable: 'Entretien Clim Gainable',
  'curative-gainable': 'Gainable Curatif Vapeur',
  console: 'Entretien Clim Console',
  'curative-console': 'Console Curatif Vapeur',
  cassette: 'Entretien Clim Cassette',
  'curative-cassette': 'Cassette Curatif Vapeur',
  thermodynamique: 'Ballon Thermodynamique',
  'entretien-vmc': 'Entretien Annuel VMC',
  'reprogrammation-thermostat': 'Thermostat & Airzone',
  diagnostic: 'Diagnostic Panne Clim',
  vrv: 'Maintenance VRV / DRV',
};

function trimMax(str: string, maxLen: number): string {
  return str.length <= maxLen ? str : str.slice(0, maxLen).trim();
}

function extractGoogleAdsError(rawText: string): string {
  try {
    const parsed = JSON.parse(rawText);
    const root = Array.isArray(parsed) ? parsed[0]?.error : parsed?.error;
    const details = root?.details || [];
    for (const d of details) {
      const firstErr = d?.errors?.[0];
      if (firstErr) {
        const codeObj = firstErr.errorCode || {};
        const codeKey = Object.keys(codeObj)[0];
        const codeVal = codeKey ? `${codeKey}=${codeObj[codeKey]}` : '';
        return `${codeVal ? `[${codeVal}] ` : ''}${firstErr.message || root?.message || rawText.slice(0, 350)}`;
      }
    }
    if (root?.message) return `${root.status || ''} : ${root.message}`;
  } catch {
    // Fallback texte brut
  }
  return rawText.slice(0, 450);
}

function buildCampaignProposalConfig(params: {
  serviceId: string;
  catalogName: string;
  priceTTC: number;
  landingPath: string;
  geoCities: string[];
  radiusKm: number;
  dailyBudgetEur: number;
  maxCpcEur: number;
}) {
  const { serviceId, catalogName, priceTTC, landingPath, geoCities, dailyBudgetEur, maxCpcEur } = params;
  const mainCity = geoCities[0] || 'Miramas';
  const effectiveLandingPath = serviceId === 'devis' ? '/devis-installation-climatisation' : landingPath;
  const targetUrl = `https://www.airgenergie.fr${effectiveLandingPath}`;
  const shortLabel = CLEAN_SHORT_LABELS[serviceId] || trimMax(catalogName, 22);

  const normalizeCityKw = (city: string) =>
    city
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[-']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const keywordTemplates: Record<string, string[]> = {
    devis: [
      // Variantes haute impression — Climatisation réversible
      'installation de climatisation reversible',
      'installation climatisation reversible',
      'pose de climatisation reversible',
      'pose climatisation reversible',
      'installateur climatisation reversible',
      'installateur de climatisation reversible',
      'devis climatisation reversible',
      'devis installation climatisation reversible',
      'prix installation climatisation reversible',
      'installation clim reversible',
      'pose clim reversible',
      'climatisation reversible maison',
      'climatisation reversible appartement',
      // Variantes haute impression — Climatisation gainable & Airzone
      'installation de climatisation gainable',
      'installation climatisation gainable',
      'pose de climatisation gainable',
      'pose climatisation gainable',
      'installateur climatisation gainable',
      'installateur de climatisation gainable',
      'devis climatisation gainable',
      'devis installation climatisation gainable',
      'prix installation climatisation gainable',
      'installation clim gainable',
      'climatisation gainable installation',
      'climatisation gainable airzone',
      'climatisation gainable maison',
      // Variantes génériques & multi-split / marques / PAC air-air / pro
      'installation de climatisation',
      'installation climatisation',
      'installateur de climatisation',
      'installateur climatisation',
      'entreprise climatisation',
      'pose de climatisation',
      'pose climatisation',
      'devis climatisation',
      'devis installation climatisation',
      'devis pose climatisation',
      'installation climatisation maison',
      'installation climatisation appartement',
      'installation climatisation multi split',
      'installation multi split',
      'pose climatisation split',
      'installateur climatisation daikin',
      'installateur climatisation mitsubishi',
      'installation pompe a chaleur air air',
      'devis pompe a chaleur air air',
      'climatisation bureau entreprise',
      // Variantes départementales 13 / Bouches-du-Rhône
      'installation climatisation bouches du rhone',
      'installation climatisation reversible 13',
      'installation climatisation gainable 13',
      'installateur climatisation 13',
      // Variantes locales sur les 52 communes sélectionnées
      ...geoCities.flatMap((city) => {
        const cleanCity = normalizeCityKw(city);
        return cleanCity
          ? [
              `installation climatisation ${cleanCity}`,
              `installation climatisation reversible ${cleanCity}`,
              `installation climatisation gainable ${cleanCity}`,
              `installateur climatisation ${cleanCity}`,
            ]
          : [];
      }),
    ],
    devis: [
      'installation climatisation',
      'installateur climatisation',
      'entreprise climatisation',
      'pose de climatisation',
      'pose climatisation',
      'devis climatisation',
      'devis installation climatisation',
      'devis pose climatisation',
      'installation climatisation maison',
      'installation climatisation appartement',
      'installation climatisation multi split',
      'installation multi split',
      'pose climatisation split',
      'installateur climatisation daikin',
      'installateur climatisation mitsubishi',
      'installation pompe a chaleur air air',
      'devis pompe a chaleur air air',
      'climatisation bureau entreprise',
      // Variantes départementales 13 / Bouches-du-Rhône
      'installation climatisation bouches du rhone',
      'installation climatisation reversible 13',
      'installation climatisation gainable 13',
      'installateur climatisation 13',
      // Variantes locales sur les 52 communes sélectionnées
      ...geoCities.flatMap((city) => {
        const cleanCity = normalizeCityKw(city);
        return cleanCity
          ? [
              `installation climatisation ${cleanCity}`,
              `installation climatisation reversible ${cleanCity}`,
              `installation climatisation gainable ${cleanCity}`,
              `installateur climatisation ${cleanCity}`,
            ]
          : [];
      }),
    ],
    'pac-air-eau': [
      'entretien pompe à chaleur air eau',
      'entretien pac air eau obligatoire',
      'contrat entretien pompe à chaleur 13',
      `entretien pompe à chaleur ${mainCity.toLowerCase()}`,
      'révision pompe à chaleur air eau prix',
    ],
    preventive: [
      'entretien climatisation',
      'nettoyage climatisation',
      'entretien climatisation prix',
      'entretien climatisation réversible 13',
      'entretien climatisation bi split',
      'entretien climatisation tri split',
      'entretien climatisation gainable',
      'entretien gainable',
      'nettoyage gainable',
      ...geoCities.flatMap((city) => {
        const cleanCity = city
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[-']/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        return cleanCity
          ? [`entretien climatisation ${cleanCity}`, `entretien gainable ${cleanCity}`]
          : [];
      }),
    ],
    curative: [
      'nettoyage climatisation vapeur',
      'désinfection climatisation moisissure odeur',
      'nettoyage profond split climatisation 13',
      `nettoyage climatisation ${mainCity.toLowerCase()}`,
    ],
    'double-split': [
      'entretien climatisation bi split',
      'forfait entretien 2 climatisations',
      'entretien multi split bouches du rhône',
    ],
    'tri-split': [
      'entretien climatisation tri split',
      'forfait entretien 3 climatisations',
      'maintenance multi split 13',
    ],
    gainable: [
      'entretien climatisation gainable',
      'nettoyage gainable combles 13',
      `entretien clim gainable ${mainCity.toLowerCase()}`,
    ],
    'reprogrammation-thermostat': [
      'dépannage thermostat airzone',
      'réglage régulation gainable airzone',
      'programmation thermostat climatisation 13',
    ],
    thermodynamique: [
      'entretien ballon thermodynamique',
      'révision chauffe eau thermodynamique 13',
      `entretien ballon thermodynamique ${mainCity.toLowerCase()}`,
    ],
    'entretien-vmc': [
      'entretien vmc',
      'nettoyage vmc simple double flux 13',
      `entretien vmc ${mainCity.toLowerCase()}`,
      'nettoyage caisson gaines vmc prix',
    ],
    diagnostic: [
      'dépannage climatisation',
      'diagnostic panne climatisation 13',
      'climatisation ne chauffe plus dépannage',
      `dépannage pompe à chaleur ${mainCity.toLowerCase()}`,
    ],
  };

  const rawKws = Array.from(
    new Set(
      keywordTemplates[serviceId] || [
        `${shortLabel.toLowerCase()}`,
        `${shortLabel.toLowerCase()} bouches du rhône`,
        `${shortLabel.toLowerCase()} ${mainCity.toLowerCase()}`,
      ]
    )
  );

  const keywords = rawKws.flatMap((kw) => [
    { matchType: 'EXACT', rawText: kw, text: `[${kw}]` },
    { matchType: 'PHRASE', rawText: kw, text: `"${kw}"` },
  ]);

  const headlines =
    serviceId === 'devis'
      ? [
          trimMax('Installation Clim Réversible', 30),
          trimMax('Installation Clim Gainable', 30),
          'Clim {LOCATION(City):Bouches-du-Rhône}',
          trimMax('Étude & Devis Clim sur Place', 30),
          trimMax('Dimensionnement Gratuit RDV', 30),
          trimMax('Maison, Appartement & Société', 30),
          trimMax('Gainable Invisible & Airzone', 30),
          trimMax('Mono-Split & Multi-Split', 30),
          trimMax('Réservez Votre Créneau RDV', 30),
          trimMax('Expert Vérifié Gainable.fr', 30),
          trimMax('Plus de 200 Avis 5 Étoiles', 30),
          trimMax('Daikin, Mitsubishi, Atlantic', 30),
          trimMax('Garantie Décennale Incluse', 30),
          trimMax('Frigoriste Certifié (13)', 30),
          trimMax('Configurateur Clim en Ligne', 30),
        ]
      : serviceId === 'preventive'
      ? [
          trimMax('Installation Clim Réversible', 30),
          trimMax('Installation Clim Gainable', 30),
          'Clim {LOCATION(City):Bouches-du-Rhône}',
          trimMax('Étude & Devis Clim sur Place', 30),
          trimMax('Dimensionnement Gratuit RDV', 30),
          trimMax('Maison, Appartement & Société', 30),
          trimMax('Gainable Invisible & Airzone', 30),
          trimMax('Mono-Split & Multi-Split', 30),
          trimMax('Réservez Votre Créneau RDV', 30),
          trimMax('Expert Vérifié Gainable.fr', 30),
          trimMax('Plus de 200 Avis 5 Étoiles', 30),
          trimMax('Daikin, Mitsubishi, Atlantic', 30),
          trimMax('Garantie Décennale Incluse', 30),
          trimMax('Frigoriste Certifié (13)', 30),
          trimMax('Configurateur Clim en Ligne', 30),
        ]
      : serviceId === 'preventive'
      ? [
          trimMax('Entretien de Climatisation', 30),
          'Clim {LOCATION(City):Bouches-du-Rhône}',
          trimMax(`À partir de ${priceTTC} € TTC`, 30),
          trimMax('Nettoyage & Désinfection Clim', 30),
          trimMax('Air Sain & Performance Clim', 30),
          trimMax('Votre Confort, Notre Priorité', 30),
          trimMax('Tarif Dégressif Multi-Unités', 30),
          trimMax('Mural, Split, Gainable & Plus', 30),
          trimMax('Réservation Directe en Ligne', 30),
          trimMax('Plus de 200 Avis 5 Étoiles', 30),
          trimMax('Créneau Selon Vos Dispos', 30),
          trimMax('Intervention Bouches-du-Rhône', 30),
          trimMax('Tarif Fixe Sans Surprise', 30),
          trimMax('Paiement Sécurisé en Ligne', 30),
        ]
      : [
          trimMax(shortLabel, 30),
          trimMax(`Forfait Réel ${priceTTC} € TTC`, 30),
          trimMax('Nettoyage & Désinfection Clim', 30),
          trimMax('Air Sain & Performance Clim', 30),
          trimMax('Votre Confort, Notre Priorité', 30),
          trimMax('Réservation Directe en Ligne', 30),
          trimMax('Plus de 200 Avis 5 Étoiles', 30),
          trimMax('Créneau Selon Vos Dispos', 30),
          trimMax('Intervention Bouches-du-Rhône', 30),
          trimMax('Paiement Sécurisé en Ligne', 30),
          trimMax('Tarif Fixe Sans Surprise', 30),
          trimMax('Frigoriste Qualifié (13)', 30),
        ];

  const descriptions =
    serviceId === 'devis'
      ? [
          trimMax(
            'Configurez votre projet (Maison, Appart, Société) et réservez votre RDV devis en ligne.',
            90
          ),
          trimMax(
            'Spécialiste climatisation gainable, Airzone et split. Étude thermique & chiffrage précis.',
            90
          ),
          trimMax(
            'Expert Vérifié Gainable.fr, plus de 200 avis Google 5 étoiles dans les Bouches-du-Rhône.',
            90
          ),
          trimMax(
            'Installation Daikin, Mitsubishi, Atlantic avec garantie décennale. Créneau selon dispos.',
            90
          ),
        ]
      : serviceId === 'preventive'
      ? [
          trimMax(
            `Entretien clim dès ${priceTTC} € TTC, tarif dégressif dès 2 unités (mural, multi-split, gainable).`,
            90
          ),
          trimMax(
            'Réservez en ligne selon vos disponibilités. Air G Énergie : votre confort, notre priorité.',
            90
          ),
          trimMax(
            'Plus de 200 avis 5 étoiles dans les Bouches-du-Rhône. Nettoyage & désinfection complète.',
            90
          ),
          trimMax(
            'Frigoriste qualifié multimarques (Daikin, Mitsubishi). Air sain & performance optimale.',
            90
          ),
        ]
      : [
          trimMax(
            `Réservez en ligne selon vos disponibilités votre ${shortLabel.toLowerCase()} à ${priceTTC} € TTC.`,
            90
          ),
          trimMax(
            'Air G Énergie : votre confort, notre priorité. Plus de 200 avis 5 étoiles (13).',
            90
          ),
          trimMax(
            'Nettoyage & désinfection complète pour un air sain et une performance optimale.',
            90
          ),
          trimMax(
            'Frigoriste qualifié multimarques (Daikin, Mitsubishi, Airzone). Paiement sécurisé.',
            90
          ),
        ];

  return {
    campaignName:
      serviceId === 'devis'
        ? `[SEARCH-13] ${shortLabel} (RDV Devis) — 2027`
        : `[SEARCH-13] ${shortLabel} (${priceTTC}€) — Basse Saison 2027`,
    targetUrl,
    adGroups: [
      {
        name: `AG1 — ${shortLabel} Exact & Phrase`,
        defaultMaxCpcEur: maxCpcEur,
        status: 'PAUSED',
      },
    ],
    rsaAds: [{ headlines, descriptions, finalUrl: targetUrl }],
    keywords,
    negativeKeywords: serviceId === 'devis' ? INSTALLATION_NEGATIVE_KEYWORDS : DEFAULT_NEGATIVE_KEYWORDS,
    adSchedule: {
      days: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
      hours: '24h/24 • 7j/7 (Toujours en ligne, sans limitation)',
      locationOption: 'PRESENCE_ONLY',
      networks: 'Google Search uniquement (Display & Partenaires désactivés)',
    },
    monthlyCapEur: Math.round(dailyBudgetEur * 30.4 * 100) / 100,
  };
}

interface GoogleAdsAuthContext {
  accessToken: string;
  customerId: string;
  projectId: string;
}

function extractCampaignNumericId(rawCampaignId: string | null | undefined, fallback = '24616223923'): string {
  const raw = String(rawCampaignId || '').trim();
  if (!raw) return fallback;
  const lastSegment = raw.includes('/') ? raw.split('/').pop() || '' : raw;
  const digits = lastSegment.replace(/[^0-9]/g, '');
  return digits || fallback;
}

async function getGoogleAdsAccessDiagnostics(db: Parameters<typeof logAdminAudit>[0]): Promise<{
  auth: GoogleAdsAuthContext | null;
  tokenExpired: boolean;
  missingCredentials: boolean;
  errorDetail?: string;
}> {
  const [{ data: oauth }, { data: settings }] = await Promise.all([
    db.from('am_oauth_connections').select('*').eq('provider', 'google_ads').maybeSingle(),
    db.from('am_settings').select('*').eq('id', 1).single(),
  ]);

  const customerId = String(
    oauth?.account_identifier || settings?.google_ads_customer_id || process.env.GOOGLE_ADS_CUSTOMER_ID || ''
  )
    .replace(/[^0-9]/g, '')
    .trim();

  const projectId = (oauth?.google_project_id || process.env.GOOGLE_PROJECT_ID || 'airgenergie-calendar').trim();
  const clientId = (oauth?.oauth_client_id || process.env.GOOGLE_OAUTH_CLIENT_ID || '').trim();
  const clientSecret = oauth?.encrypted_client_secret
    ? decryptOAuthToken(oauth.encrypted_client_secret)
    : (process.env.GOOGLE_OAUTH_CLIENT_SECRET || '').trim();
  const refreshToken = oauth?.encrypted_refresh_token
    ? decryptOAuthToken(oauth.encrypted_refresh_token)
    : (process.env.GOOGLE_ADS_REFRESH_TOKEN || '').trim();

  if (!customerId || !clientId || !clientSecret || !refreshToken) {
    return { auth: null, tokenExpired: false, missingCredentials: true };
  }

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  if (!tokenRes.ok) {
    let errMsg = `HTTP ${tokenRes.status}`;
    let isInvalidGrant = tokenRes.status === 400 || tokenRes.status === 401;
    try {
      const errJson = await tokenRes.json();
      if (errJson?.error === 'invalid_grant') isInvalidGrant = true;
      errMsg = errJson?.error_description || errJson?.error || errMsg;
    } catch {
      // ignore parse failure
    }
    return {
      auth: null,
      tokenExpired: isInvalidGrant,
      missingCredentials: false,
      errorDetail: errMsg,
    };
  }

  const tokenJson = await tokenRes.json();
  if (!tokenJson.access_token) {
    return { auth: null, tokenExpired: true, missingCredentials: false, errorDetail: 'access_token manquant' };
  }

  return {
    auth: {
      accessToken: tokenJson.access_token as string,
      customerId,
      projectId,
    },
    tokenExpired: false,
    missingCredentials: false,
  };
}

async function getGoogleAdsAccessContext(db: Parameters<typeof logAdminAudit>[0]): Promise<GoogleAdsAuthContext | null> {
  const diag = await getGoogleAdsAccessDiagnostics(db);
  return diag.auth;
}

interface LiveSearchTermRow {
  searchTerm: string;
  status: string;
  campaignName: string;
  impressions: number;
  clicks: number;
  costEur: number;
  conversions: number;
}

async function fetchLiveSearchTerms(adsAuth: GoogleAdsAuthContext): Promise<LiveSearchTermRow[]> {
  const todayParis = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  try {
    const res = await fetch(
      `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:search`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adsAuth.accessToken}`,
          'Content-Type': 'application/json',
          'x-goog-user-project': adsAuth.projectId,
        },
        body: JSON.stringify({
          query: `
            SELECT
              search_term_view.search_term,
              search_term_view.status,
              campaign.name,
              metrics.impressions,
              metrics.clicks,
              metrics.cost_micros,
              metrics.conversions
            FROM search_term_view
            WHERE campaign.advertising_channel_type = 'SEARCH'
              AND segments.date BETWEEN '${thirtyDaysAgo}' AND '${todayParis}'
            ORDER BY metrics.cost_micros DESC
            LIMIT 30
          `,
        }),
      }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json.results || []).map(
      (r: {
        searchTermView?: { searchTerm?: string; status?: string };
        campaign?: { name?: string };
        metrics?: { impressions?: number; clicks?: number; costMicros?: number; conversions?: number };
      }) => ({
        searchTerm: String(r.searchTermView?.searchTerm || ''),
        status: String(r.searchTermView?.status || 'NONE'),
        campaignName: String(r.campaign?.name || ''),
        impressions: Number(r.metrics?.impressions || 0),
        clicks: Number(r.metrics?.clicks || 0),
        costEur: Math.round((Number(r.metrics?.costMicros || 0) / 1e6) * 100) / 100,
        conversions: Number(r.metrics?.conversions || 0),
      })
    );
  } catch {
    return [];
  }
}

interface OfficialGoogleForecast {
  fetchedAt: string;
  geoLabel: string;
  geoResource: string;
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
  simulationPoints?: Array<{
    type: 'CPC_BID' | 'BUDGET';
    triggerValueEur: number;
    clicks: number;
    impressions: number;
    costEur: number;
  }>;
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

async function fetchOfficialGoogleCampaignForecast(
  db: Parameters<typeof logAdminAudit>[0],
  adsAuth: GoogleAdsAuthContext,
  forceRefresh = false
): Promise<OfficialGoogleForecast | null> {
  if (!forceRefresh) {
    const { data: cached } = await db
      .from('am_crm_cache')
      .select('payload, updated_at')
      .eq('cache_key', 'google_ads_jan2027_forecast')
      .maybeSingle();
    if (cached?.payload && cached.updated_at) {
      const ageMs = Date.now() - new Date(cached.updated_at).getTime();
      if (ageMs < 6 * 3600 * 1000) {
        return cached.payload as OfficialGoogleForecast;
      }
    }
  }

  const headers = {
    Authorization: `Bearer ${adsAuth.accessToken}`,
    'Content-Type': 'application/json',
    'x-goog-user-project': adsAuth.projectId,
  };
  const baseUrl = `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}`;

  try {
    // 1. Lire la campagne active, sa part d'impressions réelle 30j, ses mots-clés actifs et le code géo Bouches-du-Rhône
    const [campSearchRes, kwSearchRes, geoSearchRes] = await Promise.all([
      fetch(`${baseUrl}/googleAds:search`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          query: `
            SELECT
              campaign.id,
              campaign.name,
              campaign_budget.amount_micros,
              metrics.search_impression_share,
              metrics.search_budget_lost_impression_share,
              metrics.search_rank_lost_impression_share
            FROM campaign
            WHERE campaign.status = 'ENABLED'
              AND campaign.advertising_channel_type = 'SEARCH'
              AND segments.date DURING LAST_30_DAYS
            LIMIT 5
          `,
        }),
      }),
      fetch(`${baseUrl}/googleAds:search`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          query: `
            SELECT
              ad_group.cpc_bid_micros,
              ad_group_criterion.keyword.text,
              ad_group_criterion.keyword.match_type
            FROM ad_group_criterion
            WHERE campaign.status = 'ENABLED'
              AND campaign.advertising_channel_type = 'SEARCH'
              AND ad_group_criterion.type = 'KEYWORD'
              AND ad_group_criterion.status = 'ENABLED'
            LIMIT 250
          `,
        }),
      }),
      fetch(`${baseUrl}/googleAds:search`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          query: `
            SELECT
              geo_target_constant.resource_name,
              geo_target_constant.name,
              geo_target_constant.canonical_name,
              geo_target_constant.target_type
            FROM geo_target_constant
            WHERE geo_target_constant.country_code = 'FR'
              AND geo_target_constant.status = 'ENABLED'
              AND geo_target_constant.name LIKE '%Bouches%'
            LIMIT 5
          `,
        }),
      }),
    ]);

    let campaignName = 'Campagne Search Active';
    let dailyBudgetMicros = 16_000_000;
    let currentImpressionSharePct: number | null = null;
    let lostByBudgetPct: number | null = null;
    let lostByRankPct: number | null = null;

    if (campSearchRes.ok) {
      const cj = await campSearchRes.json();
      const first = cj.results?.[0];
      if (first) {
        campaignName = String(first.campaign?.name || campaignName);
        if (first.campaignBudget?.amountMicros) {
          dailyBudgetMicros = Number(first.campaignBudget.amountMicros);
        }
        if (first.metrics?.searchImpressionShare != null) {
          currentImpressionSharePct = Math.round(Number(first.metrics.searchImpressionShare) * 1000) / 10;
        }
        if (first.metrics?.searchBudgetLostImpressionShare != null) {
          lostByBudgetPct = Math.round(Number(first.metrics.searchBudgetLostImpressionShare) * 1000) / 10;
        }
        if (first.metrics?.searchRankLostImpressionShare != null) {
          lostByRankPct = Math.round(Number(first.metrics.searchRankLostImpressionShare) * 1000) / 10;
        }
      }
    }

    let maxCpcMicros = 2_000_000;
    const activeKeywords: Array<{ text: string; matchType: 'EXACT' | 'PHRASE' | 'BROAD' }> = [];
    const uniqueKwTexts = new Set<string>();

    if (kwSearchRes.ok) {
      const kj = await kwSearchRes.json();
      for (const r of kj.results || []) {
        if (r.adGroup?.cpcBidMicros && Number(r.adGroup.cpcBidMicros) > 0) {
          maxCpcMicros = Number(r.adGroup.cpcBidMicros);
        }
        const txt = String(r.adGroupCriterion?.keyword?.text || '').trim();
        const mtRaw = String(r.adGroupCriterion?.keyword?.matchType || 'PHRASE');
        const mt: 'EXACT' | 'PHRASE' | 'BROAD' =
          mtRaw === 'EXACT' ? 'EXACT' : mtRaw === 'BROAD' ? 'BROAD' : 'PHRASE';
        if (txt) {
          activeKeywords.push({ text: txt, matchType: mt });
          uniqueKwTexts.add(txt.toLowerCase());
        }
      }
    }

    if (activeKeywords.length === 0) {
      const fallbackKws = [
        'entretien climatisation',
        'nettoyage climatisation',
        'entretien clim miramas',
        'entretien clim salon de provence',
        'entretien clim aix en provence',
        'desinfection climatisation',
      ];
      for (const fk of fallbackKws) {
        activeKeywords.push({ text: fk, matchType: 'PHRASE' });
        uniqueKwTexts.add(fk);
      }
    }

    let geoResource = 'geoTargetConstants/2250';
    let geoLabel = 'France';
    if (geoSearchRes.ok) {
      const gj = await geoSearchRes.json();
      const dept = (gj.results || []).find((x: { geoTargetConstant?: { name?: string } }) =>
        String(x.geoTargetConstant?.name || '').toLowerCase().includes('bouches')
      );
      if (dept?.geoTargetConstant?.resourceName) {
        geoResource = String(dept.geoTargetConstant.resourceName);
        geoLabel = String(dept.geoTargetConstant.canonicalName || dept.geoTargetConstant.name || 'Bouches-du-Rhône (13)');
      }
    }

    // 2. Appel officiel Google Ads Forecast pour Janvier 2027 (2027-01-01 -> 2027-01-31)
    let jan2027Forecast: OfficialGoogleForecast['jan2027Forecast'] = null;
    let apiNote: string | null = null;

    const buildForecastBody = (useMaximizeClicks: boolean) => ({
      campaign: {
        geoTargetConstants: [geoResource],
        languageConstants: ['languageConstants/1002'],
        biddingStrategy: useMaximizeClicks
          ? {
              maximizeClicksBiddingStrategy: {
                dailyTargetSpendMicros: String(dailyBudgetMicros),
                maxCpcBidCeilingMicros: String(maxCpcMicros),
              },
            }
          : {
              manualCpcBiddingStrategy: {
                dailyBudgetMicros: String(dailyBudgetMicros),
                maxCpcBidMicros: String(maxCpcMicros),
              },
            },
        adGroups: [
          {
            keywords: activeKeywords.slice(0, 200),
          },
        ],
      },
      forecastPeriod: {
        startDate: '2027-01-01',
        endDate: '2027-01-31',
      },
    });

    let fcRes = await fetch(`${baseUrl}:generateKeywordForecastMetrics`, {
      method: 'POST',
      headers,
      body: JSON.stringify(buildForecastBody(true)),
    });
    if (!fcRes.ok) {
      fcRes = await fetch(`${baseUrl}:generateKeywordForecastMetrics`, {
        method: 'POST',
        headers,
        body: JSON.stringify(buildForecastBody(false)),
      });
    }

    if (fcRes.ok) {
      const fcJson = await fcRes.json();
      const m = fcJson.campaignForecastMetrics || {};
      const impr = m.impressions != null ? Math.round(Number(m.impressions)) : null;
      const clicks = m.clicks != null ? Math.round(Number(m.clicks) * 10) / 10 : null;
      const costEur = m.costMicros != null ? Math.round((Number(m.costMicros) / 1e6) * 100) / 100 : null;
      const avgCpcEur = m.averageCpcMicros != null ? Math.round((Number(m.averageCpcMicros) / 1e6) * 100) / 100 : null;
      const ctrPct =
        m.clickThroughRate != null
          ? Math.round(Number(m.clickThroughRate) * 10000) / 100
          : impr && clicks
            ? Math.round((clicks / impr) * 10000) / 100
            : null;
      jan2027Forecast = { impressions: impr, clicks, costEur, avgCpcEur, ctrPct };
    } else {
      const rawErr = extractGoogleAdsError(await fcRes.text());
      // En mode Explorer Access Google Ads API, KeywordPlanIdeaService est restreint : on interroge alors campaign_simulation en GAQL (autorisé en Explorer Access)
      if (!rawErr.includes('DEVELOPER_TOKEN_NOT_APPROVED')) {
        apiNote = rawErr;
      }
    }

    // 2bis. Simulation officielle GAQL campaign_simulation (compatible Explorer Access !)
    const simulationPoints: NonNullable<OfficialGoogleForecast['simulationPoints']> = [];
    try {
      const simRes = await fetch(`${baseUrl}/googleAds:search`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          query: `
            SELECT
              campaign_simulation.type,
              campaign_simulation.cpc_bid_point_list.points,
              campaign_simulation.budget_point_list.points
            FROM campaign_simulation
            WHERE campaign_simulation.type IN ('CPC_BID', 'BUDGET')
            LIMIT 10
          `,
        }),
      });
      if (simRes.ok) {
        const sj = await simRes.json();
        for (const r of sj.results || []) {
          const sim = r.campaignSimulation;
          for (const pt of sim?.cpcBidPointList?.points || []) {
            simulationPoints.push({
              type: 'CPC_BID',
              triggerValueEur: Math.round((Number(pt.cpcBidMicros || 0) / 1e6) * 100) / 100,
              clicks: Math.round(Number(pt.biddableConversions || pt.clicks || 0) * 10) / 10,
              impressions: Math.round(Number(pt.impressions || 0)),
              costEur: Math.round((Number(pt.costMicros || 0) / 1e6) * 100) / 100,
            });
          }
          for (const pt of sim?.budgetPointList?.points || []) {
            simulationPoints.push({
              type: 'BUDGET',
              triggerValueEur: Math.round((Number(pt.budgetAmountMicros || 0) / 1e6) * 100) / 100,
              clicks: Math.round(Number(pt.clicks || 0) * 10) / 10,
              impressions: Math.round(Number(pt.impressions || 0)),
              costEur: Math.round((Number(pt.costMicros || 0) / 1e6) * 100) / 100,
            });
          }
        }
      }
    } catch {
      // optionnel si Google n'a pas encore assez de jours pour générer les courbes simulation
    }

    // 3. Appel officiel Google Historical Metrics dans le 13 (Décembre réel vs Janvier réel -> Avril)
    let historicalMarketVolumes13: OfficialGoogleForecast['historicalMarketVolumes13'] = null;
    const histKeywords = Array.from(
      new Set([
        ...Array.from(uniqueKwTexts).slice(0, 40),
        'entretien climatisation',
        'nettoyage climatisation',
        'depannage climatisation',
        'entretien climatisation gainable',
      ])
    ).slice(0, 45);

    const histRes = await fetch(`${baseUrl}:generateKeywordHistoricalMetrics`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        keywords: histKeywords,
        language: 'languageConstants/1002',
        geoTargetConstants: [geoResource],
        keywordPlanNetwork: 'GOOGLE_SEARCH',
      }),
    });

    if (histRes.ok) {
      const hj = await histRes.json();
      let sumDec = 0;
      let sumJan = 0;
      let sumFeb = 0;
      let sumMar = 0;
      let sumApr = 0;
      const kwRows: Array<{ keyword: string; dec: number; jan: number; feb: number; mar: number; apr: number }> = [];

      for (const item of hj.results || []) {
        const vols: Array<{ month?: string; year?: string | number; monthlySearches?: string | number }> =
          item.keywordMetrics?.monthlySearchVolumes || [];
        const latestMonthVal = (mName: string) => {
          const matches = vols.filter((v) => v.month === mName);
          const last = matches[matches.length - 1];
          return last ? Number(last.monthlySearches || 0) : 0;
        };
        const dec = latestMonthVal('DECEMBER');
        const jan = latestMonthVal('JANUARY');
        const feb = latestMonthVal('FEBRUARY');
        const mar = latestMonthVal('MARCH');
        const apr = latestMonthVal('APRIL');
        sumDec += dec;
        sumJan += jan;
        sumFeb += feb;
        sumMar += mar;
        sumApr += apr;
        if (dec + jan + feb + mar + apr > 0) {
          kwRows.push({ keyword: String(item.text || ''), dec, jan, feb, mar, apr });
        }
      }

      kwRows.sort((a, b) => b.jan + b.dec - (a.jan + a.dec));
      const janVsDecPct = sumDec > 0 ? Math.round(((sumJan - sumDec) / sumDec) * 1000) / 10 : null;

      historicalMarketVolumes13 = {
        december: sumDec,
        january: sumJan,
        february: sumFeb,
        march: sumMar,
        april: sumApr,
        janVsDecPct,
        topKeywords: kwRows.slice(0, 10),
      };
    }

    const result: OfficialGoogleForecast = {
      fetchedAt: new Date().toISOString(),
      geoLabel,
      geoResource,
      campaignName,
      dailyBudgetEur: Math.round((dailyBudgetMicros / 1e6) * 100) / 100,
      maxCpcEur: Math.round((maxCpcMicros / 1e6) * 100) / 100,
      keywordsCount: activeKeywords.length,
      currentImpressionSharePct,
      lostByBudgetPct,
      lostByRankPct,
      jan2027Forecast,
      simulationPoints,
      historicalMarketVolumes13,
      apiNote,
    };

    await db.from('am_crm_cache').upsert(
      {
        cache_key: 'google_ads_jan2027_forecast',
        payload: result as unknown as Record<string, unknown>,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'cache_key' }
    );

    return result;
  } catch (e) {
    console.warn('[GoogleAdsForecast] Error:', e);
    return null;
  }
}

async function fetchFirstPartyAdsSiteStats(db: Parameters<typeof logAdminAudit>[0]) {
  const thirtyDaysAgoIso = new Date(Date.now() - 30 * 86400000).toISOString();
  const [funnelRes, devisFunnelRes, bookingsRes] = await Promise.all([
    db
      .from('am_funnel_events')
      .select('visitor_id, step_name, service_id, page_path, gclid, utm_medium, acquisition_channel, device_type, consent_granted, created_at')
      .gte('created_at', thirtyDaysAgoIso)
      .or('gclid.not.is.null,utm_medium.eq.cpc,acquisition_channel.eq.google_ads')
      .order('created_at', { ascending: false })
      .limit(2000),
    db
      .from('am_funnel_events')
      .select('visitor_id, step_name, service_id, page_path, gclid, utm_medium, acquisition_channel, device_type, created_at')
      .gte('created_at', thirtyDaysAgoIso)
      .or('page_path.eq./devis-installation-climatisation,service_id.eq.devis')
      .order('created_at', { ascending: false })
      .limit(2000),
    db
      .from('am_bookings')
      .select(
        'id, stripe_session_id, client_name, client_email, client_city, client_postal_code, client_phone, service_id, service_name, composition, amount_quoted_ttc, amount_paid_ttc, payment_status, scheduled_date, time_slot, landing_page, gclid, acquisition_channel, ads_conversion_sent_at, ads_conversion_tx_id, booked_at'
      )
      .gte('booked_at', thirtyDaysAgoIso)
      .or('gclid.not.is.null,acquisition_channel.eq.google_ads')
      .order('booked_at', { ascending: false }),
  ]);

  const events = funnelRes.data || [];
  const allVisitors = new Set<string>();
  const gclidVisitors = new Set<string>();
  const phoneClickVisitors = new Set<string>();
  const googleReviewsVisitors = new Set<string>();
  const slotVisitors = new Set<string>();
  const devisRdvAdsVisitors = new Set<string>();
  const mobileVisitors = new Set<string>();
  let phoneClickEvents = 0;
  let googleReviewsEvents = 0;
  let latestVisitAt: string | null = null;
  let oldUrlVisits = 0;
  let newUrlVisits = 0;

  for (const ev of events) {
    const vid = String(ev.visitor_id || '');
    if (!vid) continue;
    allVisitors.add(vid);
    if (!latestVisitAt) latestVisitAt = ev.created_at;
    if (ev.gclid) gclidVisitors.add(vid);
    if (ev.device_type === 'mobile') mobileVisitors.add(vid);
    if (ev.step_name === 'click_phone') {
      phoneClickVisitors.add(vid);
      phoneClickEvents++;
    }
    if (ev.step_name === 'click_google_reviews') {
      googleReviewsVisitors.add(vid);
      googleReviewsEvents++;
    }
    if (ev.step_name === 'select_slot') slotVisitors.add(vid);
    if (ev.step_name === 'devis_rdv_confirmed') devisRdvAdsVisitors.add(vid);
    if (ev.step_name === 'view_service') {
      if (ev.page_path === '/reservation-en-ligne/preventive') oldUrlVisits++;
      if (ev.page_path === '/reservation-en-ligne/entretien-climatisation-preventive') newUrlVisits++;
    }
  }

  // Statistiques dédiées à la nouvelle Landing Page Interactive Devis (/devis-installation-climatisation)
  const devisEvents = devisFunnelRes.data || [];
  const devisVisitors = new Set<string>();
  const devisAdsVisitors = new Set<string>();
  const devisPhoneVisitors = new Set<string>();
  const devisGoogleVisitors = new Set<string>();
  const devisGainableVisitors = new Set<string>();
  const devisSlotVisitors = new Set<string>();
  const devisConfirmedVisitors = new Set<string>();
  let devisPhoneTotalClicks = 0;
  let devisGoogleTotalClicks = 0;

  for (const dev of devisEvents) {
    const vid = String(dev.visitor_id || '');
    if (!vid) continue;
    devisVisitors.add(vid);
    if (dev.gclid || dev.utm_medium === 'cpc' || dev.acquisition_channel === 'google_ads') {
      devisAdsVisitors.add(vid);
    }
    if (dev.step_name === 'click_phone') {
      devisPhoneVisitors.add(vid);
      devisPhoneTotalClicks++;
    }
    if (dev.step_name === 'click_google_reviews') {
      devisGoogleVisitors.add(vid);
      devisGoogleTotalClicks++;
    }
    if (dev.step_name === 'click_gainable_badge') {
      devisGainableVisitors.add(vid);
    }
    if (dev.step_name === 'select_slot') {
      devisSlotVisitors.add(vid);
    }
    if (dev.step_name === 'devis_rdv_confirmed') {
      devisConfirmedVisitors.add(vid);
    }
  }

  const bookings = bookingsRes.data || [];
  const paidBookingsRaw = bookings.filter((b) => b.payment_status === 'paid');
  const paidBookings = paidBookingsRaw.map((b) => ({
    id: b.id,
    stripeSessionId: b.stripe_session_id || null,
    clientName: b.client_name,
    clientEmail: b.client_email || null,
    clientCity: b.client_city,
    clientPostalCode: b.client_postal_code,
    clientPhone: b.client_phone || null,
    serviceName: b.service_name,
    composition: b.composition,
    amountPaidTtc: Number(b.amount_paid_ttc || 0),
    scheduledDate: b.scheduled_date,
    timeSlot: b.time_slot,
    bookedAt: b.booked_at,
    hasGclid: Boolean(b.gclid),
    adsConversionSentAt: b.ads_conversion_sent_at || null,
    adsConversionTxId: b.ads_conversion_tx_id || null,
  }));
  const pendingConversionsUploadCount = paidBookingsRaw.filter((b) => !b.ads_conversion_sent_at).length;
  const genuineUnpaidAds = filterGenuineUnpaidBookings(bookings);
  const pendingCheckouts = genuineUnpaidAds.map((b) => ({
    id: b.id,
    clientName: b.client_name,
    clientCity: b.client_city,
    clientPostalCode: b.client_postal_code,
    hasPhone: Boolean(b.client_phone && String(b.client_phone).trim().length > 0),
    clientPhone: b.client_phone || null,
    serviceName: b.service_name,
    composition: b.composition,
    amountQuotedTtc: Number(b.amount_quoted_ttc || 0),
    paymentStatus: b.payment_status,
    scheduledDate: b.scheduled_date,
    timeSlot: b.time_slot,
    bookedAt: b.booked_at,
  }));

  const pctOf = (num: number, den: number) => (den > 0 ? Math.round((num / den) * 1000) / 10 : 0);

  return {
    uniqueVisitors: allVisitors.size,
    mobilePct: pctOf(mobileVisitors.size, allVisitors.size),
    gclidConsentPct: pctOf(gclidVisitors.size, allVisitors.size),
    phoneClicks: phoneClickVisitors.size,
    phoneClickEvents,
    phoneClickRatePct: pctOf(phoneClickVisitors.size, allVisitors.size),
    googleReviewsClicks: googleReviewsVisitors.size,
    googleReviewsEvents,
    googleReviewsClickRatePct: pctOf(googleReviewsVisitors.size, allVisitors.size),
    devisRdvAdsCount: devisRdvAdsVisitors.size,
    slotSelections: slotVisitors.size,
    pendingCheckoutsCount: pendingCheckouts.length,
    pendingCheckouts,
    paidBookingsCount: paidBookingsRaw.length,
    paidBookings,
    pendingConversionsUploadCount,
    paidRevenueTtc: Math.round(paidBookingsRaw.reduce((acc, b) => acc + Number(b.amount_paid_ttc || 0), 0) * 100) / 100,
    latestVisitAt,
    oldUrlVisits,
    newUrlVisits,
    devisLandingStats: {
      uniqueVisitors: devisVisitors.size,
      adsVisitors: devisAdsVisitors.size,
      phoneClickVisitors: devisPhoneVisitors.size,
      phoneTotalClicks: devisPhoneTotalClicks,
      phoneClickRatePct: pctOf(devisPhoneVisitors.size, devisVisitors.size),
      googleReviewsVisitors: devisGoogleVisitors.size,
      googleTotalClicks: devisGoogleTotalClicks,
      googleReviewsClickRatePct: pctOf(devisGoogleVisitors.size, devisVisitors.size),
      gainableBadgeClicks: devisGainableVisitors.size,
      slotSelections: devisSlotVisitors.size,
      rdvConfirmed: devisConfirmedVisitors.size,
      rdvConversionRatePct: pctOf(devisConfirmedVisitors.size, devisVisitors.size),
    },
  };
}

const AUTO_SYNC_INTERVAL_MS = 15 * 60 * 1000;

async function syncGoogleAdsMetricsNow(
  db: Parameters<typeof logAdminAudit>[0],
  adsAuth: { accessToken: string; customerId: string; projectId: string }
): Promise<{ ok: boolean; syncedRows: number; removedAdSchedules?: number; error?: string }> {
  const adsHeaders = {
    Authorization: `Bearer ${adsAuth.accessToken}`,
    'Content-Type': 'application/json',
    'x-goog-user-project': adsAuth.projectId,
  };

  // Auto-découverte de la balise Pixel officielle Google Ads (AW-XXXXXXXXXX) sur le compte connecté
  try {
    const tagQueryRes = await fetch(
      `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:search`,
      {
        method: 'POST',
        headers: adsHeaders,
        body: JSON.stringify({
          query: `
            SELECT conversion_action.tag_snippets
            FROM conversion_action
            WHERE conversion_action.status != 'REMOVED'
            LIMIT 5
          `,
        }),
      }
    );
    if (tagQueryRes.ok) {
      const tagJson = await tagQueryRes.json();
      const rawDump = JSON.stringify(tagJson.results || []);
      const awMatch = rawDump.match(/AW-[0-9]{7,14}/);
      if (awMatch?.[0]) {
        const { data: pixCache } = await db
          .from('am_crm_cache')
          .select('payload')
          .eq('cache_key', 'public_pixel_config')
          .maybeSingle();
        const curPayload = (pixCache?.payload || {}) as Record<string, unknown>;
        if (!curPayload.googleAdsTagId) {
          await db.from('am_crm_cache').upsert(
            {
              cache_key: 'public_pixel_config',
              payload: { ...curPayload, googleAdsTagId: awMatch[0] },
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'cache_key' }
          );
        }
      }
    }
  } catch {
    // Non bloquant
  }

  // Suppression automatique de toute restriction de calendrier (AD_SCHEDULE) pour garantir une diffusion 24h/24 et 7j/7
  let removedAdSchedules = 0;
  try {
    const schedRes = await fetch(
      `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:search`,
      {
        method: 'POST',
        headers: adsHeaders,
        body: JSON.stringify({
          query: `
            SELECT campaign_criterion.resource_name
            FROM campaign_criterion
            WHERE campaign.status != 'REMOVED'
              AND campaign.advertising_channel_type = 'SEARCH'
              AND campaign_criterion.type = 'AD_SCHEDULE'
          `,
        }),
      }
    );
    if (schedRes.ok) {
      const schedJson = await schedRes.json();
      const removeOps = (schedJson.results || [])
        .map((r: { campaignCriterion?: { resourceName?: string } }) => r.campaignCriterion?.resourceName)
        .filter(Boolean)
        .map((resourceName: string) => ({ remove: resourceName }));
      if (removeOps.length > 0) {
        const delSchedRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaignCriteria:mutate`,
          {
            method: 'POST',
            headers: adsHeaders,
            body: JSON.stringify({ operations: removeOps }),
          }
        );
        if (delSchedRes.ok) {
          removedAdSchedules = removeOps.length;
        }
      }
    }
  } catch {
    // Non bloquant pour la synchro des métriques
  }
  const todayParis = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  const gaqlQuery = `
    SELECT
      campaign.id,
      campaign.name,
      campaign.status,
      segments.date,
      metrics.impressions,
      metrics.clicks,
      metrics.cost_micros,
      metrics.conversions,
      metrics.conversions_value
    FROM campaign
    WHERE campaign.status != 'REMOVED'
      AND campaign.advertising_channel_type = 'SEARCH'
      AND segments.date BETWEEN '${thirtyDaysAgo}' AND '${todayParis}'
  `;

  const res = await fetch(
    `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:searchStream`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${adsAuth.accessToken}`,
        'Content-Type': 'application/json',
        'x-goog-user-project': adsAuth.projectId,
      },
      body: JSON.stringify({ query: gaqlQuery }),
    }
  );

  if (!res.ok) {
    const txt = await res.text();
    return { ok: false, syncedRows: 0, error: `Erreur API Google Ads (${res.status}) : ${extractGoogleAdsError(txt)}` };
  }

  const batches = await res.json();
  let syncedRows = 0;
  for (const batch of Array.isArray(batches) ? batches : []) {
    for (const row of batch.results || []) {
      await db.from('am_ads_metrics_daily').upsert(
        {
          metric_date: row.segments?.date || new Date().toISOString().slice(0, 10),
          campaign_id: String(row.campaign?.id || 'unknown'),
          campaign_name: String(row.campaign?.name || 'Campagne Google Ads'),
          campaign_status: String(row.campaign?.status || 'PAUSED'),
          impressions: Number(row.metrics?.impressions || 0),
          clicks: Number(row.metrics?.clicks || 0),
          cost_eur: Math.round((Number(row.metrics?.costMicros || 0) / 1e6) * 100) / 100,
          conversions: Number(row.metrics?.conversions || 0),
          conversion_value_eur: Number(row.metrics?.conversionsValue || 0),
          device: 'ALL',
          is_real_api_data: true,
          synced_at: new Date().toISOString(),
        },
        { onConflict: 'metric_date,campaign_id,device' }
      );
      syncedRows++;
    }
  }

  if (syncedRows === 0) {
    const liveStatusRes = await fetch(
      `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:searchStream`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adsAuth.accessToken}`,
          'Content-Type': 'application/json',
          'x-goog-user-project': adsAuth.projectId,
        },
        body: JSON.stringify({
          query: `
            SELECT
              campaign.id,
              campaign.name,
              campaign.status,
              metrics.impressions,
              metrics.clicks,
              metrics.cost_micros,
              metrics.conversions,
              metrics.conversions_value
            FROM campaign
            WHERE campaign.status != 'REMOVED'
              AND campaign.advertising_channel_type = 'SEARCH'
              AND segments.date DURING TODAY
          `,
        }),
      }
    );

    if (liveStatusRes.ok) {
      const liveBatches = await liveStatusRes.json();
      const todayIso = new Date().toISOString().slice(0, 10);
      for (const batch of Array.isArray(liveBatches) ? liveBatches : []) {
        for (const row of batch.results || []) {
          await db.from('am_ads_metrics_daily').upsert(
            {
              metric_date: todayIso,
              campaign_id: String(row.campaign?.id || 'unknown'),
              campaign_name: String(row.campaign?.name || 'Campagne Google Ads'),
              campaign_status: String(row.campaign?.status || 'PAUSED'),
              impressions: Number(row.metrics?.impressions || 0),
              clicks: Number(row.metrics?.clicks || 0),
              cost_eur: Math.round((Number(row.metrics?.costMicros || 0) / 1e6) * 100) / 100,
              conversions: Number(row.metrics?.conversions || 0),
              conversion_value_eur: Number(row.metrics?.conversionsValue || 0),
              device: 'ALL',
              is_real_api_data: true,
              synced_at: new Date().toISOString(),
            },
            { onConflict: 'metric_date,campaign_id,device' }
          );
          syncedRows++;
        }
      }
    }
  }

  await db
    .from('am_oauth_connections')
    .update({ last_synced_at: new Date().toISOString() })
    .eq('provider', 'google_ads');

  return { ok: true, syncedRows, removedAdSchedules };
}

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  // Auto-sync silencieuse toutes les 15 min (pur appel API Google Ads, 0 token IA, 0 €)
  const { data: oauthCheck } = await ctx.db
    .from('am_oauth_connections')
    .select('status, last_synced_at, scopes')
    .eq('provider', 'google_ads')
    .maybeSingle();

  const storedScopes = Array.isArray(oauthCheck?.scopes) ? oauthCheck.scopes.join(' ') : '';
  let missingDataManagerScope =
    oauthCheck?.status === 'connected' && !storedScopes.includes('datamanager');
  let dataManagerApiNotEnabled = false;
  let dataManagerEnableUrl: string | null = null;
  let conversionUploadError: string | null = null;
  let tokenExpired = false;
  let lastSyncError: string | null = null;
  let liveSearchTerms: LiveSearchTermRow[] = [];
  let googleForecast: OfficialGoogleForecast | null = null;
  let liveCampaigns: Array<{
    id: string;
    resourceName: string;
    name: string;
    status: string;
    dailyBudgetEur: number;
  }> = [];

  if (oauthCheck?.status === 'connected') {
    const lastSyncTs = oauthCheck.last_synced_at ? new Date(oauthCheck.last_synced_at).getTime() : 0;
    try {
      const diag = await getGoogleAdsAccessDiagnostics(ctx.db);
      if (diag.tokenExpired) {
        tokenExpired = true;
        lastSyncError =
          diag.errorDetail ||
          'Jeton OAuth Google Ads expiré (expiration automatique de 7 jours si Google Cloud est en mode Test).';
      } else if (diag.auth) {
        if (!missingDataManagerScope) {
          const bf = await backfillPendingGoogleAdsConversions();
          if (bf.missingScope) missingDataManagerScope = true;
          if (bf.apiNotEnabled) {
            dataManagerApiNotEnabled = true;
            dataManagerEnableUrl = bf.enableApiUrl;
          }
          if (bf.attempted > 0 && bf.sent < bf.attempted && bf.firstErrorDetail) {
            conversionUploadError = bf.firstErrorDetail;
          }
        }
        if (Date.now() - lastSyncTs >= AUTO_SYNC_INTERVAL_MS) {
          const syncRes = await syncGoogleAdsMetricsNow(ctx.db, diag.auth);
          if (!syncRes.ok && syncRes.error) {
            lastSyncError = syncRes.error;
          }
        }
        const [stRes, fcRes, liveCampsRes] = await Promise.all([
          fetchLiveSearchTerms(diag.auth),
          fetchOfficialGoogleCampaignForecast(ctx.db, diag.auth, false),
          fetch(`https://googleads.googleapis.com/v26/customers/${diag.auth.customerId}/googleAds:search`, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${diag.auth.accessToken}`,
              'Content-Type': 'application/json',
              'x-goog-user-project': diag.auth.projectId,
            },
            body: JSON.stringify({
              query: `
                SELECT
                  campaign.id,
                  campaign.resource_name,
                  campaign.name,
                  campaign.status,
                  campaign_budget.amount_micros
                FROM campaign
                WHERE campaign.status != 'REMOVED'
                  AND campaign.advertising_channel_type = 'SEARCH'
                ORDER BY campaign.id ASC
              `,
            }),
          }).catch(() => null),
        ]);
        liveSearchTerms = stRes;
        googleForecast = fcRes;
        if (liveCampsRes && liveCampsRes.ok) {
          const lcJson = await liveCampsRes.json();
          liveCampaigns = (lcJson.results || []).map(
            (r: {
              campaign?: { id?: string; resourceName?: string; name?: string; status?: string };
              campaignBudget?: { amountMicros?: string | number };
            }) => ({
              id: String(r.campaign?.id || ''),
              resourceName: String(r.campaign?.resourceName || ''),
              name: String(r.campaign?.name || ''),
              status: String(r.campaign?.status || 'PAUSED'),
              dailyBudgetEur: Math.round((Number(r.campaignBudget?.amountMicros || 0) / 1e6) * 100) / 100,
            })
          );
        }
      }
    } catch (e) {
      lastSyncError = e instanceof Error ? e.message : 'Erreur temporaire de connexion Google Ads';
    }
  }

  if (liveCampaigns.length === 0) {
    const { data: cachedAudit } = await ctx.db
      .from('am_crm_cache')
      .select('payload')
      .eq('cache_key', 'google_ads_live_deep_audit')
      .maybeSingle();
    const cachedCamps = (cachedAudit?.payload as { campaigns?: Array<Record<string, unknown>> } | null)?.campaigns;
    if (Array.isArray(cachedCamps)) {
      liveCampaigns = cachedCamps.map((c) => ({
        id: String(c.id || ''),
        resourceName: `customers/1920613897/campaigns/${String(c.id || '')}`,
        name: String(c.name || ''),
        status: String(c.status || 'PAUSED'),
        dailyBudgetEur: Number(c.dailyBudgetEur || 0),
      }));
    }
  }

  const [settingsRes, costsRes, metricsRes, proposalsRes, oauthRes, adsSiteStats] = await Promise.all([
    ctx.db.from('am_settings').select('*').eq('id', 1).single(),
    ctx.db.from('am_service_costs').select('*').gt('catalog_price_ttc', 0).order('seasonality_jan_apr_score', { ascending: false }),
    ctx.db.from('am_ads_metrics_daily').select('*').order('metric_date', { ascending: false }).limit(200),
    ctx.db.from('am_ads_proposals').select('*').order('created_at', { ascending: false }),
    ctx.db
      .from('am_oauth_connections')
      .select('provider, account_identifier, google_project_id, oauth_client_id, conversion_action_id, status, last_synced_at')
      .eq('provider', 'google_ads')
      .maybeSingle(),
    fetchFirstPartyAdsSiteStats(ctx.db),
  ]);

  const metrics = metricsRes.data || [];
  const totalSpentEur = Math.round(metrics.reduce((a, m) => a + Number(m.cost_eur || 0), 0) * 100) / 100;
  const unprofitableAlerts = metrics.filter((m) => Number(m.cost_eur) >= 35 && Number(m.conversions) === 0);
  const finalLastSynced = oauthRes.data?.last_synced_at || null;
  const staleSyncHours = finalLastSynced
    ? Math.round(((Date.now() - new Date(finalLastSynced).getTime()) / 3600000) * 10) / 10
    : null;

  const paidEligibleServices = costsRes.data || [];
  const eligibleServices = [
    ...paidEligibleServices,
    ...(paidEligibleServices.some((s: { service_id?: string }) => s.service_id === 'devis')
      ? []
      : [
          {
            service_id: 'devis',
            catalog_name: 'Étude, Dimensionnement & Devis Installation Clim / Gainable (Landing Interactive)',
            catalog_price_ttc: 0,
            landing_path: '/devis-installation-climatisation',
            seasonality_jan_apr_score: 95,
          },
        ]),
  ];

  const res = NextResponse.json({
    settings: settingsRes.data,
    eligibleServices,
    metrics,
    totalSpentEur,
    unprofitableAlerts,
    proposals: proposalsRes.data || [],
    liveCampaigns,
    searchTerms: liveSearchTerms,
    googleForecast,
    adsSiteStats,
    syncHealth: {
      tokenExpired,
      missingDataManagerScope,
      dataManagerApiNotEnabled,
      dataManagerEnableUrl,
      conversionUploadError,
      staleSyncHours,
      lastSyncError,
      canOneClickReconnect: Boolean(oauthRes.data?.oauth_client_id),
    },
    oauthConnection: oauthRes.data || {
      provider: 'google_ads',
      google_project_id: 'airgenergie-calendar',
      oauth_client_id: '',
      account_identifier: settingsRes.data?.google_ads_customer_id || '',
      status: 'disconnected',
    },
  });
  return applyRefreshedAdminCookies(res, ctx);
}

export async function POST(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();
  const { data: settings } = await ctx.db.from('am_settings').select('*').eq('id', 1).single();

  // 1. Enregistrer les identifiants Client OAuth Google Cloud (chiffrés AES-256-GCM) avant redirection OAuth
  if (body.action === 'save_oauth_credentials') {
    const cleanCustomerId = String(body.customerId || '').replace(/[^0-9]/g, '');
    const projectId = String(body.googleProjectId || 'airgenergie-calendar').trim();
    const clientId = String(body.oauthClientId || '').trim();
    const clientSecretPlain = String(body.oauthClientSecret || '').trim();

    if (!cleanCustomerId || cleanCustomerId.length !== 10) {
      return NextResponse.json(
        { error: 'Le numéro client Google Ads doit comporter exactement 10 chiffres (ex: 1234567890).' },
        { status: 400 }
      );
    }
    if (!clientId) {
      return NextResponse.json({ error: 'Le Client ID OAuth 2.0 est requis.' }, { status: 400 });
    }

    const { data: existing } = await ctx.db
      .from('am_oauth_connections')
      .select('encrypted_client_secret, encrypted_refresh_token, status')
      .eq('provider', 'google_ads')
      .maybeSingle();

    const encryptedSecret = clientSecretPlain
      ? encryptOAuthToken(clientSecretPlain)
      : existing?.encrypted_client_secret || null;

    if (!encryptedSecret) {
      return NextResponse.json({ error: 'Le Client Secret OAuth 2.0 est requis.' }, { status: 400 });
    }

    await ctx.db.from('am_oauth_connections').upsert({
      provider: 'google_ads',
      account_identifier: cleanCustomerId,
      google_project_id: projectId,
      oauth_client_id: clientId,
      encrypted_client_secret: encryptedSecret,
      encrypted_refresh_token: existing?.encrypted_refresh_token || null,
      status: existing?.encrypted_refresh_token ? 'connected' : 'pending_authorization',
    });

    await ctx.db.from('am_settings').update({ google_ads_customer_id: cleanCustomerId }).eq('id', 1);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SAVE_GOOGLE_ADS_OAUTH_CONFIG', 'am_oauth_connections', 'google_ads', {
      account_identifier: cleanCustomerId,
      google_project_id: projectId,
    });

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  // 2. Synchronisation GAQL en direct des campagnes existantes sur le compte Google Ads (inclut AUJOURD'HUI)
  if (body.action === 'sync_live_campaigns') {
    const diag = await getGoogleAdsAccessDiagnostics(ctx.db);
    if (!diag.auth) {
      const reason = diag.tokenExpired
        ? 'Session OAuth Google Ads expirée (limite de 7 jours si votre écran OAuth Google Cloud est en mode "Testing"). Passez-le "En production" puis cliquez sur "Reconnecter Google Ads en 1 clic".'
        : 'Compte Google Ads non connecté. Renseignez vos identifiants OAuth ci-dessus puis cliquez sur "Autoriser avec Google".';
      return NextResponse.json({ error: reason, tokenExpired: diag.tokenExpired }, { status: 400 });
    }
    const adsAuth = diag.auth;

    const bf = await backfillPendingGoogleAdsConversions();
    const syncRes = await syncGoogleAdsMetricsNow(ctx.db, adsAuth);
    if (!syncRes.ok) {
      return NextResponse.json({ error: syncRes.error || 'Erreur API Google Ads' }, { status: 400 });
    }
    await fetchOfficialGoogleCampaignForecast(ctx.db, adsAuth, true);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SYNC_GOOGLE_ADS_LIVE', 'am_ads_metrics_daily', null, {
      syncedRows: syncRes.syncedRows,
      removedAdSchedules: syncRes.removedAdSchedules || 0,
      backfilledConversionsSent: bf.sent,
    });

    return applyRefreshedAdminCookies(
      NextResponse.json({
        ok: true,
        syncedRows: syncRes.syncedRows,
        removedAdSchedules: syncRes.removedAdSchedules || 0,
        backfilledConversionsSent: bf.sent,
        missingDataManagerScope: bf.missingScope,
      }),
      ctx
    );
  }

  // 2bis. Rattrapage manuel 1 clic des conversions Stripe payées vers Google Data Manager API
  if (body.action === 'backfill_conversions') {
    const bf = await backfillPendingGoogleAdsConversions();
    if (bf.missingScope) {
      return NextResponse.json(
        {
          error:
            'Autorisation Google Data Manager API requise : cliquez sur « Autoriser Data Manager API en 1 clic » pour activer la remontée serveur.',
          missingDataManagerScope: true,
        },
        { status: 403 }
      );
    }
    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'BACKFILL_ADS_CONVERSIONS', 'am_bookings', null, {
      attempted: bf.attempted,
      sent: bf.sent,
      apiNotEnabled: bf.apiNotEnabled,
      firstErrorDetail: bf.firstErrorDetail,
    });
    if (bf.apiNotEnabled) {
      return NextResponse.json(
        {
          error:
            'L’API Google Data Manager n’est pas encore activée dans votre Google Cloud (projet airgenergie-calendar). Cliquez sur le lien « Activer Data Manager API dans Google Cloud » puis réessayez.',
          apiNotEnabled: true,
          enableApiUrl: bf.enableApiUrl,
        },
        { status: 400 }
      );
    }
    if (bf.attempted > 0 && bf.sent === 0 && bf.firstErrorDetail) {
      return NextResponse.json(
        {
          error: `Google a refusé la remontée : ${bf.firstErrorDetail}`,
          attempted: bf.attempted,
          sent: 0,
        },
        { status: 400 }
      );
    }
    return applyRefreshedAdminCookies(
      NextResponse.json({
        ok: true,
        attempted: bf.attempted,
        sent: bf.sent,
        firstErrorDetail: bf.firstErrorDetail,
      }),
      ctx
    );
  }

  // 3. Kill-Switch d'urgence
  if (body.action === 'toggle_kill_switch') {
    const nextState = Boolean(body.killSwitch);
    await ctx.db
      .from('am_settings')
      .update({ ads_kill_switch: nextState, automations_enabled: nextState ? false : settings?.automations_enabled })
      .eq('id', 1);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'TOGGLE_ADS_KILL_SWITCH', 'am_settings', '1', {
      ads_kill_switch: nextState,
    });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, ads_kill_switch: nextState }), ctx);
  }

  // 4. Générer un brouillon complet de campagne Search en 1 clic
  if (body.action === 'generate_proposal') {
    const { serviceId, geoCities, radiusKm = 50, dailyBudgetEur = 16, maxCpcEur = 2.4 } = body;
    const isDevisLanding = serviceId === 'devis';
    const { data: dbSvc } = await ctx.db.from('am_service_costs').select('*').eq('service_id', serviceId).maybeSingle();

    const svc = isDevisLanding
      ? {
          service_id: 'devis',
          catalog_name: 'Étude, Dimensionnement & Devis Installation Clim / Gainable',
          catalog_price_ttc: 0,
          landing_path: '/devis-installation-climatisation',
        }
      : dbSvc;

    if (!svc || (!isDevisLanding && Number(svc.catalog_price_ttc) <= 0)) {
      return NextResponse.json(
        { error: 'Prestation invalide pour la génération de campagne Google Ads.' },
        { status: 400 }
      );
    }

    const dailyCap = Number(settings?.ads_daily_budget_cap_eur || 25);
    if (Number(dailyBudgetEur) > dailyCap) {
      return NextResponse.json(
        { error: `Budget journalier (${dailyBudgetEur} €) supérieur à votre plafond de sécurité (${dailyCap} €/jour).` },
        { status: 400 }
      );
    }

    const defaultCitiesList = ADS_ENTRETIEN_CITIES_22.map((c) => c.label);
    const resolvedCities =
      Array.isArray(geoCities) && geoCities.length > 0 ? geoCities : defaultCitiesList;

    const built = buildCampaignProposalConfig({
      serviceId: svc.service_id,
      catalogName: svc.catalog_name,
      priceTTC: Number(svc.catalog_price_ttc),
      landingPath: svc.landing_path,
      geoCities: resolvedCities,
      radiusKm: Number(radiusKm),
      dailyBudgetEur: Number(dailyBudgetEur),
      maxCpcEur: Number(maxCpcEur),
    });

    const { data: inserted, error } = await ctx.db
      .from('am_ads_proposals')
      .insert({
        campaign_name: built.campaignName,
        service_id: svc.service_id,
        target_url: built.targetUrl,
        geo_cities: resolvedCities,
        geo_radius_km: Number(radiusKm),
        daily_budget_eur: Number(dailyBudgetEur),
        monthly_budget_cap_eur: built.monthlyCapEur,
        bidding_strategy: 'MAXIMIZE_CLICKS_WITH_CPC_CAP',
        max_cpc_eur: Number(maxCpcEur),
        ad_groups_json: built.adGroups,
        rsa_ads_json: built.rsaAds,
        keywords_json: built.keywords,
        negative_keywords: built.negativeKeywords,
        ad_schedule_json: built.adSchedule,
        api_status: 'PENDING_MANUAL_VALIDATION',
      })
      .select('*')
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'CREATE_ADS_PROPOSAL_PAUSED', 'am_ads_proposals', inserted.id, {
      campaign_name: built.campaignName,
      daily_budget_eur: dailyBudgetEur,
    });

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, proposal: inserted }), ctx);
  }

  // 5. Envoyer TOUTE la campagne "en un coup" dans Google Ads (STRICTEMENT EN PAUSE)
  if (body.action === 'approve_paused' && body.proposalId) {
    if (settings?.ads_kill_switch) {
      return NextResponse.json({ error: 'Kill-Switch actif : désactivez le verrou d’urgence avant toute validation.' }, { status: 403 });
    }

    const { data: proposal } = await ctx.db.from('am_ads_proposals').select('*').eq('id', body.proposalId).single();
    if (!proposal) return NextResponse.json({ error: 'Proposition introuvable' }, { status: 404 });

    const { data: metrics } = await ctx.db.from('am_ads_metrics_daily').select('cost_eur');
    const alreadySpent = (metrics || []).reduce((a, m) => a + Number(m.cost_eur || 0), 0);
    if (alreadySpent + Number(proposal.daily_budget_eur) > Number(settings?.ads_global_budget_cap_eur || 2000)) {
      return NextResponse.json({ error: 'Plafond budgétaire global atteint. Aucune création autorisée.' }, { status: 403 });
    }

    const adsAuth = await getGoogleAdsAccessContext(ctx.db);
    let newStatus: 'APPROVED_PAUSED_ONLY' | 'PUSHED_TO_ADS_PAUSED' = 'APPROVED_PAUSED_ONLY';
    let googleCampaignResource: string | null = null;
    let apiErrorDetail: string | null = null;

    if (adsAuth) {
      try {
        const headers = {
          Authorization: `Bearer ${adsAuth.accessToken}`,
          'Content-Type': 'application/json',
          'x-goog-user-project': adsAuth.projectId,
        };

        // A. Création atomique en 1 seul appel batch (googleAds:mutate) :
        // Budget + Campagne PAUSED + Groupe d'annonces PAUSED + Annonce RSA + Mots-clés + Exclusions négatives !
        const budgetTempRes = `customers/${adsAuth.customerId}/campaignBudgets/-1`;
        const campaignTempRes = `customers/${adsAuth.customerId}/campaigns/-2`;
        const adGroupTempRes = `customers/${adsAuth.customerId}/adGroups/-3`;

        const rsa = proposal.rsa_ads_json?.[0] || { headlines: [], descriptions: [], finalUrl: proposal.target_url };
        const kwList: Array<{ matchType: string; rawText?: string; text: string }> = proposal.keywords_json || [];
        const negList: string[] = proposal.negative_keywords || [];

        const mutateOperations: Array<Record<string, unknown>> = [
          {
            campaignBudgetOperation: {
              create: {
                resourceName: budgetTempRes,
                name: `Budget ${proposal.campaign_name} #${Date.now().toString().slice(-5)}`,
                amountMicros: String(Math.round(Number(proposal.daily_budget_eur) * 1_000_000)),
                deliveryMethod: 'STANDARD',
              },
            },
          },
          {
            campaignOperation: {
              create: {
                resourceName: campaignTempRes,
                name: `${proposal.campaign_name} #${Date.now().toString().slice(-4)}`,
                status: 'PAUSED', // VERROU SERVEUR ABSOLU : TOUJOURS EN PAUSE
                advertisingChannelType: 'SEARCH',
                campaignBudget: budgetTempRes,
                containsEuPoliticalAdvertising: 'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
                networkSettings: {
                  targetGoogleSearch: true,
                  targetSearchNetwork: false,
                  targetContentNetwork: false,
                  targetPartnerSearchNetwork: false,
                },
                geoTargetTypeSetting: {
                  positiveGeoTargetType: 'PRESENCE',
                  negativeGeoTargetType: 'PRESENCE',
                },
                manualCpc: {},
              },
            },
          },
          {
            adGroupOperation: {
              create: {
                resourceName: adGroupTempRes,
                name: proposal.ad_groups_json?.[0]?.name || 'Groupe Annonces Search 13',
                campaign: campaignTempRes,
                status: 'PAUSED',
                type: 'SEARCH_STANDARD',
                cpcBidMicros: String(Math.round(Number(proposal.max_cpc_eur || 2.4) * 1_000_000)),
              },
            },
          },
          {
            adGroupAdOperation: {
              create: {
                adGroup: adGroupTempRes,
                status: 'PAUSED',
                ad: {
                  finalUrls: [rsa.finalUrl || proposal.target_url],
                  responsiveSearchAd: {
                    headlines: (rsa.headlines || []).slice(0, 15).map((h: string) => ({ text: trimMax(h, 30) })),
                    descriptions: (rsa.descriptions || []).slice(0, 4).map((d: string) => ({ text: trimMax(d, 90) })),
                  },
                },
              },
            },
          },
          ...kwList.map((kw) => ({
            adGroupCriterionOperation: {
              create: {
                adGroup: adGroupTempRes,
                status: 'ENABLED',
                keyword: {
                  text: (kw.rawText || kw.text).replace(/^[\["]|[\]"]$/g, ''),
                  matchType: kw.matchType === 'EXACT' ? 'EXACT' : 'PHRASE',
                },
              },
            },
          })),
          ...negList.map((neg) => ({
            campaignCriterionOperation: {
              create: {
                campaign: campaignTempRes,
                negative: true,
                keyword: {
                  text: neg,
                  matchType: 'PHRASE',
                },
              },
            },
          })),
          // Ciblage géographique chirurgical : exactement les 22 zones incluses (de Miramas à Cabriès)
          ...ADS_INCLUDED_GEO_CONSTANTS_22.map((geoRes) => ({
            campaignCriterionOperation: {
              create: {
                campaign: campaignTempRes,
                negative: false,
                location: { geoTargetConstant: geoRes },
              },
            },
          })),
          // Exclusions géographiques strictes : Marseille, Martigues, Fos-sur-Mer, Port-de-Bouc, Vitrolles, Berre-l'Étang
          ...ADS_EXCLUDED_GEO_CONSTANTS.map((exclGeoRes) => ({
            campaignCriterionOperation: {
              create: {
                campaign: campaignTempRes,
                negative: true,
                location: { geoTargetConstant: exclGeoRes },
              },
            },
          })),
          // Langue : Français
          {
            campaignCriterionOperation: {
              create: {
                campaign: campaignTempRes,
                language: { languageConstant: 'languageConstants/1002' },
              },
            },
          },
          // Diffusion 24h/24 et 7j/7 : aucune restriction adSchedule ajoutée
        ];

        const batchRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({ mutateOperations }),
          }
        );

        if (batchRes.ok) {
          const batchJson = await batchRes.json();
          const campResult = batchJson.mutateOperationResponses?.[1]?.campaignResult?.resourceName;
          googleCampaignResource = campResult || `customers/${adsAuth.customerId}/campaigns/created`;
          newStatus = 'PUSHED_TO_ADS_PAUSED';
        } else {
          const errTxt = await batchRes.text();
          apiErrorDetail = extractGoogleAdsError(errTxt);
        }
      } catch (e: unknown) {
        apiErrorDetail = e instanceof Error ? e.message : 'Erreur réseau Google Ads';
      }
    }

    await ctx.db
      .from('am_ads_proposals')
      .update({
        api_status: newStatus,
        google_ads_campaign_id: googleCampaignResource,
        approved_by: ctx.user.email,
        approved_at: new Date().toISOString(),
      })
      .eq('id', body.proposalId);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'APPROVE_CAMPAIGN_PAUSED', 'am_ads_proposals', body.proposalId, {
      api_status: newStatus,
      google_ads_campaign_id: googleCampaignResource,
      apiErrorDetail,
    });

    return applyRefreshedAdminCookies(
      NextResponse.json({
        ok: true,
        oauthConnected: Boolean(adsAuth),
        api_status: newStatus,
        google_ads_campaign_id: googleCampaignResource,
        apiErrorDetail,
      }),
      ctx
    );
  }

  if (body.action === 'reject_proposal' && body.proposalId) {
    await ctx.db.from('am_ads_proposals').update({ api_status: 'REJECTED' }).eq('id', body.proposalId);
    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'REJECT_ADS_PROPOSAL', 'am_ads_proposals', body.proposalId);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  if (body.action === 'delete_proposal' && body.proposalId) {
    await ctx.db.from('am_ads_proposals').delete().eq('id', body.proposalId);
    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'DELETE_ADS_PROPOSAL', 'am_ads_proposals', body.proposalId);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  // 6. Finalisation 1 clic : Marquage auto (gclid) + Action de Conversion Stripe + Photos Entretien 600x600 + Pause sécurité
  if (body.action === 'setup_conversions_and_assets') {
    const adsAuth = await getGoogleAdsAccessContext(ctx.db);
    if (!adsAuth) {
      return NextResponse.json({ error: 'Compte Google Ads non connecté.' }, { status: 400 });
    }

    const headers = {
      Authorization: `Bearer ${adsAuth.accessToken}`,
      'Content-Type': 'application/json',
      'x-goog-user-project': adsAuth.projectId,
    };

    const report: Record<string, unknown> = {
      autoTagging: 'non tenté',
      conversionActionId: null as string | null,
      existingConversionsCount: 0,
      existingConversions: [] as Array<{ id: string; name: string; type: string; status: string; primary: boolean }>,
      imagesAttached: 0,
      campaignPaused: false,
      warnings: [] as string[],
    };

    // A. Activer le marquage automatique (gclid) sur le compte client
    try {
      const tagRes = await fetch(`https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}:mutate`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          operation: {
            update: {
              resourceName: `customers/${adsAuth.customerId}`,
              autoTaggingEnabled: true,
            },
            updateMask: 'autoTaggingEnabled',
          },
        }),
      });
      if (tagRes.ok) {
        report.autoTagging = 'activé (gclid actif)';
      } else {
        (report.warnings as string[]).push(`Marquage auto : ${extractGoogleAdsError(await tagRes.text())}`);
      }
    } catch (e) {
      (report.warnings as string[]).push(`Marquage auto : ${e instanceof Error ? e.message : 'erreur'}`);
    }

    // B. Lister les conversions existantes + créer "Réservation payée Stripe — Air G Énergie" si absente
    let stripeConversionId: string | null = null;
    try {
      const listRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:searchStream`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            query: `
              SELECT
                conversion_action.id,
                conversion_action.name,
                conversion_action.type,
                conversion_action.category,
                conversion_action.status,
                conversion_action.primary_for_goal
              FROM conversion_action
              WHERE conversion_action.status != 'REMOVED'
            `,
          }),
        }
      );

      if (listRes.ok) {
        const batches = await listRes.json();
        const found: Array<{ id: string; name: string; type: string; status: string; primary: boolean }> = [];
        for (const batch of Array.isArray(batches) ? batches : []) {
          for (const row of batch.results || []) {
            const ca = row.conversionAction;
            if (!ca) continue;
            found.push({
              id: String(ca.id || ''),
              name: String(ca.name || ''),
              type: String(ca.type || ''),
              status: String(ca.status || ''),
              primary: Boolean(ca.primaryForGoal),
            });
            if (String(ca.name || '').toLowerCase().includes('stripe')) {
              stripeConversionId = String(ca.id || '');
            }
          }
        }
        report.existingConversionsCount = found.length;
        report.existingConversions = found;
      }

      if (!stripeConversionId) {
        const createConvRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/conversionActions:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                {
                  create: {
                    name: 'Réservation payée Stripe — Air G Énergie',
                    type: 'UPLOAD_CLICKS',
                    category: 'PURCHASE',
                    status: 'ENABLED',
                    primaryForGoal: true,
                    countingType: 'ONE_PER_CLICK',
                    clickThroughLookbackWindowDays: 90,
                    valueSettings: {
                      defaultValue: 200.6,
                      defaultCurrencyCode: 'EUR',
                      alwaysUseDefaultValue: false,
                    },
                  },
                },
              ],
            }),
          }
        );

        if (createConvRes.ok) {
          const convJson = await createConvRes.json();
          const resName: string = convJson.results?.[0]?.resourceName || '';
          const match = resName.match(/conversionActions\/(\d+)/);
          stripeConversionId = match ? match[1] : resName;
        } else {
          (report.warnings as string[]).push(`Création conversion : ${extractGoogleAdsError(await createConvRes.text())}`);
        }
      }

      if (stripeConversionId) {
        report.conversionActionId = stripeConversionId;
        await ctx.db
          .from('am_oauth_connections')
          .update({ conversion_action_id: stripeConversionId, updated_at: new Date().toISOString() })
          .eq('provider', 'google_ads');
      }
    } catch (e) {
      (report.warnings as string[]).push(`Conversions : ${e instanceof Error ? e.message : 'erreur'}`);
    }

    // C. Récupérer la dernière campagne poussée + la verrouiller en PAUSE sécurité + y attacher les 3 photos d'entretien 600x600
    const { data: latestPushed } = await ctx.db
      .from('am_ads_proposals')
      .select('id, google_ads_campaign_id')
      .eq('api_status', 'PUSHED_TO_ADS_PAUSED')
      .order('approved_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    const targetCampaignRes = body.campaignResourceName || latestPushed?.google_ads_campaign_id || null;

    if (targetCampaignRes) {
      // C1. S'assurer que la campagne est en PAUSE sécurité (0 € dépensé tant que Maroan n'active pas)
      try {
        const pauseRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaigns:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                {
                  update: {
                    resourceName: targetCampaignRes,
                    status: 'PAUSED',
                  },
                  updateMask: 'status',
                },
              ],
            }),
          }
        );
        if (pauseRes.ok) {
          report.campaignPaused = true;
        }
      } catch {
        // non bloquant
      }

      // C2. Uploader et attacher les 3 photos carrées 600x600 d'entretien climatisation
      const adImages = [
        { file: 'entretien-clim-1.jpg', name: 'Air G Energie — Entretien Clim Preventif 1' },
        { file: 'entretien-clim-2.jpg', name: 'Air G Energie — Entretien Clim Preventif 2' },
        { file: 'entretien-clim-3.jpg', name: 'Air G Energie — Nettoyage Split Curatif 3' },
      ];

      let attachedCount = 0;
      for (const img of adImages) {
        try {
          let imgBuffer: Buffer | null = null;
          const localPath = path.join(process.cwd(), 'public', 'images', 'ads', img.file);
          if (fs.existsSync(localPath)) {
            imgBuffer = fs.readFileSync(localPath);
          } else {
            const imgRes = await fetch(`https://www.airgenergie.fr/images/ads/${img.file}`);
            if (imgRes.ok) imgBuffer = Buffer.from(await imgRes.arrayBuffer());
          }
          if (!imgBuffer) continue;

          const assetRes = await fetch(
            `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/assets:mutate`,
            {
              method: 'POST',
              headers,
              body: JSON.stringify({
                operations: [
                  {
                    create: {
                      name: img.name,
                      type: 'IMAGE',
                      imageAsset: {
                        data: imgBuffer.toString('base64'),
                      },
                    },
                  },
                ],
              }),
            }
          );

          if (!assetRes.ok) {
            (report.warnings as string[]).push(`Photo ${img.file} : ${extractGoogleAdsError(await assetRes.text())}`);
            continue;
          }
          const assetJson = await assetRes.json();
          const assetResourceName = assetJson.results?.[0]?.resourceName;
          if (!assetResourceName) continue;

          const linkRes = await fetch(
            `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaignAssets:mutate`,
            {
              method: 'POST',
              headers,
              body: JSON.stringify({
                operations: [
                  {
                    create: {
                      campaign: targetCampaignRes,
                      asset: assetResourceName,
                      fieldType: 'AD_IMAGE',
                    },
                  },
                ],
              }),
            }
          );

          if (linkRes.ok) {
            attachedCount++;
          } else {
            (report.warnings as string[]).push(`Lien photo ${img.file} : ${extractGoogleAdsError(await linkRes.text())}`);
          }
        } catch (e) {
          (report.warnings as string[]).push(`Photo ${img.file} : ${e instanceof Error ? e.message : 'erreur'}`);
        }
      }
      report.imagesAttached = attachedCount;
    }

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SETUP_GOOGLE_ADS_CONVERSIONS_AND_ASSETS', 'am_oauth_connections', 'google_ads', report);

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, report }), ctx);
  }

  // 7. Supprimer tous les anciens liens annexes gainable.fr + ajouter 4 liens annexes airgenergie.fr + 2 exclusions négatives
  if (body.action === 'fix_sitelinks_and_negatives') {
    const adsAuth = await getGoogleAdsAccessContext(ctx.db);
    if (!adsAuth) {
      return NextResponse.json({ error: 'Compte Google Ads non connecté.' }, { status: 400 });
    }

    const headers = {
      Authorization: `Bearer ${adsAuth.accessToken}`,
      'Content-Type': 'application/json',
      'x-goog-user-project': adsAuth.projectId,
    };

    const report = {
      removedCustomerSitelinks: 0,
      removedCampaignSitelinks: 0,
      createdAirgSitelinks: 0,
      addedNegatives: 0,
      replacedImages: 0,
      warnings: [] as string[],
    };

    // A. Trouver et supprimer tous les liens annexes niveau COMPTE pointant vers gainable.fr (ou hors airgenergie.fr)
    try {
      const custRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:searchStream`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            query: `
              SELECT
                customer_asset.resource_name,
                customer_asset.status,
                asset.final_urls,
                asset.sitelink_asset.link_text
              FROM customer_asset
              WHERE customer_asset.field_type = 'SITELINK'
                AND customer_asset.status != 'REMOVED'
            `,
          }),
        }
      );

      if (custRes.ok) {
        const batches = await custRes.json();
        const removeOps: Array<Record<string, unknown>> = [];
        for (const batch of Array.isArray(batches) ? batches : []) {
          for (const row of batch.results || []) {
            const urls: string[] = row.asset?.finalUrls || [];
            const isBad = urls.some((u) => !u.toLowerCase().includes('airgenergie.fr'));
            if (isBad && row.customerAsset?.resourceName) {
              removeOps.push({ remove: row.customerAsset.resourceName });
            }
          }
        }
        if (removeOps.length > 0) {
          const delRes = await fetch(
            `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/customerAssets:mutate`,
            { method: 'POST', headers, body: JSON.stringify({ operations: removeOps }) }
          );
          if (delRes.ok) {
            report.removedCustomerSitelinks = removeOps.length;
          } else {
            report.warnings.push(`Suppression liens compte : ${extractGoogleAdsError(await delRes.text())}`);
          }
        }
      }
    } catch (e) {
      report.warnings.push(`Audit liens compte : ${e instanceof Error ? e.message : 'erreur'}`);
    }

    // B. Trouver la campagne active (ou dernière campagne poussée)
    const { data: latestPushed } = await ctx.db
      .from('am_ads_proposals')
      .select('google_ads_campaign_id')
      .eq('api_status', 'PUSHED_TO_ADS_PAUSED')
      .order('approved_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    const targetCampaignRes = latestPushed?.google_ads_campaign_id || `customers/${adsAuth.customerId}/campaigns/24616223923`;

    // B1. Supprimer les éventuels liens annexes gainable.fr niveau CAMPAGNE
    try {
      const campRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:searchStream`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            query: `
              SELECT
                campaign_asset.resource_name,
                campaign_asset.status,
                asset.final_urls
              FROM campaign_asset
              WHERE campaign_asset.field_type = 'SITELINK'
                AND campaign_asset.status != 'REMOVED'
            `,
          }),
        }
      );

      if (campRes.ok) {
        const batches = await campRes.json();
        const removeOps: Array<Record<string, unknown>> = [];
        for (const batch of Array.isArray(batches) ? batches : []) {
          for (const row of batch.results || []) {
            const urls: string[] = row.asset?.finalUrls || [];
            const isBad = urls.some((u) => !u.toLowerCase().includes('airgenergie.fr'));
            if (isBad && row.campaignAsset?.resourceName) {
              removeOps.push({ remove: row.campaignAsset.resourceName });
            }
          }
        }
        if (removeOps.length > 0) {
          const delRes = await fetch(
            `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaignAssets:mutate`,
            { method: 'POST', headers, body: JSON.stringify({ operations: removeOps }) }
          );
          if (delRes.ok) {
            report.removedCampaignSitelinks = removeOps.length;
          } else {
            report.warnings.push(`Suppression liens campagne : ${extractGoogleAdsError(await delRes.text())}`);
          }
        }
      }
    } catch (e) {
      report.warnings.push(`Audit liens campagne : ${e instanceof Error ? e.message : 'erreur'}`);
    }

    // C. Créer et attacher 4 vrais liens annexes Air G Énergie (airgenergie.fr) sur la campagne
    const airgSitelinks = [
      {
        linkText: 'Réserver en Ligne (156 €)',
        description1: 'Split mural dès 156 € TTC.',
        description2: 'Choisissez votre créneau en 2 min.',
        url: 'https://www.airgenergie.fr/reservation-en-ligne/entretien-climatisation-preventive',
      },
      {
        linkText: 'Tarifs Multi-Split',
        description1: 'Tarif dégressif dès 2 unités.',
        description2: 'Bi-split 270 € • Tri-split 380 €.',
        url: 'https://www.airgenergie.fr/reservation-en-ligne/entretien-climatisation-preventive#multi-split',
      },
      {
        linkText: 'Entretien Clim Gainable',
        description1: 'Forfait gainable & plénum (220 €).',
        description2: 'Déplacement inclus dans le 13.',
        url: 'https://www.airgenergie.fr/reservation-en-ligne/entretien-climatisation-preventive#gainable',
      },
      {
        linkText: 'Voir Nos Créneaux Dispos',
        description1: 'Agenda en direct Lun–Sam 8h30–18h.',
        description2: 'Paiement sécurisé & Cerfa inclus.',
        url: 'https://www.airgenergie.fr/reservation-en-ligne/entretien-climatisation-preventive#creneaux',
      },
    ];

    for (const sl of airgSitelinks) {
      try {
        const assetRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/assets:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                {
                  create: {
                    name: `Sitelink AirGEnergie — ${sl.linkText}`,
                    finalUrls: [sl.url],
                    sitelinkAsset: {
                      linkText: sl.linkText,
                      description1: sl.description1,
                      description2: sl.description2,
                    },
                  },
                },
              ],
            }),
          }
        );

        if (!assetRes.ok) {
          report.warnings.push(`Sitelink ${sl.linkText} : ${extractGoogleAdsError(await assetRes.text())}`);
          continue;
        }
        const assetJson = await assetRes.json();
        const assetResName = assetJson.results?.[0]?.resourceName;
        if (!assetResName) continue;

        const linkRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaignAssets:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                {
                  create: {
                    campaign: targetCampaignRes,
                    asset: assetResName,
                    fieldType: 'SITELINK',
                  },
                },
              ],
            }),
          }
        );
        if (linkRes.ok) {
          report.createdAirgSitelinks++;
        } else {
          report.warnings.push(`Lien ${sl.linkText} : ${extractGoogleAdsError(await linkRes.text())}`);
        }
      } catch (e) {
        report.warnings.push(`Sitelink ${sl.linkText} : ${e instanceof Error ? e.message : 'erreur'}`);
      }
    }

    // D. Ajouter les 2 exclusions négatives repérées aujourd'hui ("produit nettoyage", "nettoyeur")
    const extraNegatives = ['produit nettoyage', 'nettoyeur'];
    try {
      const negRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaignCriteria:mutate`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            operations: extraNegatives.map((kw) => ({
              create: {
                campaign: targetCampaignRes,
                negative: true,
                keyword: { text: kw, matchType: 'PHRASE' },
              },
            })),
          }),
        }
      );
      if (negRes.ok) {
        report.addedNegatives = extraNegatives.length;
      }
    } catch {
      // non bloquant si déjà présents
    }

    // E. Remplacer les anciennes photos Google par les vraies photos du catalogue (/images/split-mural.png, ac-unit.png, multi-split.png)
    try {
      const oldImgRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:searchStream`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            query: `
              SELECT campaign_asset.resource_name
              FROM campaign_asset
              WHERE campaign_asset.field_type = 'AD_IMAGE'
                AND campaign_asset.status != 'REMOVED'
            `,
          }),
        }
      );
      if (oldImgRes.ok) {
        const imgBatches = await oldImgRes.json();
        const delImgOps: Array<Record<string, unknown>> = [];
        for (const batch of Array.isArray(imgBatches) ? imgBatches : []) {
          for (const row of batch.results || []) {
            if (row.campaignAsset?.resourceName) {
              delImgOps.push({ remove: row.campaignAsset.resourceName });
            }
          }
        }
        if (delImgOps.length > 0) {
          await fetch(
            `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaignAssets:mutate`,
            { method: 'POST', headers, body: JSON.stringify({ operations: delImgOps }) }
          );
        }
      }

      const catalogImages = [
        { file: 'catalogue-preventif-split.jpg', name: 'Air G Energie Catalogue — Entretien Preventif Split' },
        { file: 'catalogue-curatif-ac.jpg', name: 'Air G Energie Catalogue — Entretien Curatif Vapeur' },
        { file: 'catalogue-multi-split.jpg', name: 'Air G Energie Catalogue — Multi-Split' },
      ];

      for (const img of catalogImages) {
        let imgBuffer: Buffer | null = null;
        const localPath = path.join(process.cwd(), 'public', 'images', 'ads', img.file);
        if (fs.existsSync(localPath)) {
          imgBuffer = fs.readFileSync(localPath);
        } else {
          const r = await fetch(`https://www.airgenergie.fr/images/ads/${img.file}`);
          if (r.ok) imgBuffer = Buffer.from(await r.arrayBuffer());
        }
        if (!imgBuffer) continue;

        const assetRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/assets:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                {
                  create: {
                    name: img.name,
                    type: 'IMAGE',
                    imageAsset: { data: imgBuffer.toString('base64') },
                  },
                },
              ],
            }),
          }
        );
        if (!assetRes.ok) {
          report.warnings.push(`Photo ${img.file} : ${extractGoogleAdsError(await assetRes.text())}`);
          continue;
        }
        const assetJson = await assetRes.json();
        const assetResName = assetJson.results?.[0]?.resourceName;
        if (!assetResName) continue;

        const linkRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaignAssets:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                {
                  create: {
                    campaign: targetCampaignRes,
                    asset: assetResName,
                    fieldType: 'AD_IMAGE',
                  },
                },
              ],
            }),
          }
        );
        if (linkRes.ok) report.replacedImages++;
      }
    } catch (e) {
      report.warnings.push(`Photos catalogue : ${e instanceof Error ? e.message : 'erreur'}`);
    }

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'FIX_SITELINKS_AND_NEGATIVES', 'am_oauth_connections', 'google_ads', report);

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, report }), ctx);
  }

  // ---------------------------------------------------------------------------
  // ACTION 10: Mettre à jour toutes les URLs de la campagne live (RSA + Sitelinks)
  // vers la nouvelle page dédiée /reservation-en-ligne/entretien-climatisation-preventive
  // ---------------------------------------------------------------------------
  if (body.action === 'update_landing_urls') {
    const adsAuth = await getGoogleAdsAccessContext(ctx.db);
    if (!adsAuth) {
      return NextResponse.json({ error: 'Compte Google Ads non connecté.' }, { status: 400 });
    }

    const OLD_PATH = '/reservation-en-ligne/preventive';
    const NEW_PATH = '/reservation-en-ligne/entretien-climatisation-preventive';
    const NEW_FULL_URL = `https://www.airgenergie.fr${NEW_PATH}`;

    const headers = {
      Authorization: `Bearer ${adsAuth.accessToken}`,
      'Content-Type': 'application/json',
      'x-goog-user-project': adsAuth.projectId,
    };
    const { data: latestProp } = await ctx.db
      .from('am_ads_proposals')
      .select('id, google_ads_campaign_id')
      .not('google_ads_campaign_id', 'is', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    const campaignId = extractCampaignNumericId(latestProp?.google_ads_campaign_id, '24616223923');

    const report = {
      updatedAds: 0,
      updatedSitelinks: 0,
      newUrl: NEW_FULL_URL,
      warnings: [] as string[],
    };

    // 1. Mettre à jour les annonces RSA (création identique avec nouvelle URL + mise en veille de l'ancienne)
    try {
      const adSearchRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:search`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            query: `SELECT ad_group.resource_name, ad_group_ad.resource_name, ad_group_ad.status, ad_group_ad.ad.id, ad_group_ad.ad.final_urls, ad_group_ad.ad.responsive_search_ad.headlines, ad_group_ad.ad.responsive_search_ad.descriptions, ad_group_ad.ad.responsive_search_ad.path1, ad_group_ad.ad.responsive_search_ad.path2 FROM ad_group_ad WHERE campaign.id = ${campaignId} AND ad_group_ad.ad.type = 'RESPONSIVE_SEARCH_AD' AND ad_group_ad.status != 'REMOVED'`,
          }),
        }
      );
      if (adSearchRes.ok) {
        const adJson = await adSearchRes.json();
        for (const item of adJson.results || []) {
          const finalUrls: string[] = item.adGroupAd?.ad?.finalUrls || [];
          const needsUpdate = finalUrls.some((u) => u.includes(OLD_PATH) && !u.includes(NEW_PATH));
          if (!needsUpdate) continue;

          const rsa = item.adGroupAd?.ad?.responsiveSearchAd;
          if (!rsa?.headlines?.length || !rsa?.descriptions?.length) continue;

          const newFinalUrls = finalUrls.map((u) => u.replace(OLD_PATH, NEW_PATH));
          const mutRes = await fetch(
            `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/adGroupAds:mutate`,
            {
              method: 'POST',
              headers,
              body: JSON.stringify({
                operations: [
                  {
                    create: {
                      adGroup: item.adGroup.resourceName,
                      status: item.adGroupAd.status,
                      ad: {
                        finalUrls: newFinalUrls,
                        responsiveSearchAd: {
                          headlines: rsa.headlines.map((h: { text: string; pinnedField?: string }) => ({
                            text: h.text,
                            ...(h.pinnedField ? { pinnedField: h.pinnedField } : {}),
                          })),
                          descriptions: rsa.descriptions.map((d: { text: string; pinnedField?: string }) => ({
                            text: d.text,
                            ...(d.pinnedField ? { pinnedField: d.pinnedField } : {}),
                          })),
                          ...(rsa.path1 ? { path1: rsa.path1 } : {}),
                          ...(rsa.path2 ? { path2: rsa.path2 } : {}),
                        },
                      },
                    },
                  },
                  {
                    update: {
                      resourceName: item.adGroupAd.resourceName,
                      status: 'PAUSED',
                    },
                    updateMask: 'status',
                  },
                ],
              }),
            }
          );
          if (mutRes.ok) {
            report.updatedAds++;
          } else {
            report.warnings.push(`Annonce RSA : ${extractGoogleAdsError(await mutRes.text())}`);
          }
        }
      } else {
        report.warnings.push(`Lecture annonces RSA : ${extractGoogleAdsError(await adSearchRes.text())}`);
      }
    } catch (e) {
      report.warnings.push(`Annonces RSA : ${e instanceof Error ? e.message : 'erreur'}`);
    }

    // 2. Mettre à jour tous les liens annexes (Sitelinks) de la campagne
    try {
      const slSearchRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:search`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            query: `SELECT campaign_asset.resource_name, asset.resource_name, asset.final_urls, asset.sitelink_asset.link_text FROM campaign_asset WHERE campaign.id = ${campaignId} AND campaign_asset.field_type = 'SITELINK' AND campaign_asset.status != 'REMOVED'`,
          }),
        }
      );
      if (slSearchRes.ok) {
        const slJson = await slSearchRes.json();
        const slOps: Array<Record<string, unknown>> = [];
        for (const item of slJson.results || []) {
          const urls: string[] = item.asset?.finalUrls || [];
          const needsUpdate = urls.some((u) => u.includes(OLD_PATH) && !u.includes(NEW_PATH));
          if (!needsUpdate) continue;
          slOps.push({
            update: {
              resourceName: item.asset.resourceName,
              finalUrls: urls.map((u) => u.replace(OLD_PATH, NEW_PATH)),
            },
            updateMask: 'final_urls',
          });
        }
        if (slOps.length > 0) {
          const slMutRes = await fetch(
            `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/assets:mutate`,
            {
              method: 'POST',
              headers,
              body: JSON.stringify({ operations: slOps }),
            }
          );
          if (slMutRes.ok) {
            report.updatedSitelinks = slOps.length;
          } else {
            report.warnings.push(`Sitelinks : ${extractGoogleAdsError(await slMutRes.text())}`);
          }
        }
      } else {
        report.warnings.push(`Lecture sitelinks : ${extractGoogleAdsError(await slSearchRes.text())}`);
      }
    } catch (e) {
      report.warnings.push(`Sitelinks : ${e instanceof Error ? e.message : 'erreur'}`);
    }

    // 3. Synchroniser am_ads_proposals dans Supabase
    if (report.warnings.length === 0) {
      await ctx.db
        .from('am_ads_proposals')
        .update({ target_url: NEW_FULL_URL })
        .like('target_url', `%${OLD_PATH}%`);
    }

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_LANDING_URLS', 'am_ads_proposals', campaignId, report);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, report }), ctx);
  }

  // ---------------------------------------------------------------------------
  // ACTION 11: Nettoyer les anciennes actions de conversion parasites (passer en SECONDARY)
  // pour ne garder QUE "Réservation payée Stripe — Air G Énergie" en PRIMARY
  // ---------------------------------------------------------------------------
  if (body.action === 'clean_primary_conversions') {
    const diag = await getGoogleAdsAccessDiagnostics(ctx.db);
    if (!diag.auth) {
      return NextResponse.json(
        { error: 'Session OAuth Google Ads expirée ou non connectée. Reconnectez d’abord Google Ads en 1 clic.' },
        { status: 400 }
      );
    }
    const adsAuth = diag.auth;
    const headers = {
      Authorization: `Bearer ${adsAuth.accessToken}`,
      'Content-Type': 'application/json',
      'x-goog-user-project': adsAuth.projectId,
    };

    const { data: oauthRow } = await ctx.db
      .from('am_oauth_connections')
      .select('conversion_action_id')
      .eq('provider', 'google_ads')
      .maybeSingle();

    const stripeConvId = String(oauthRow?.conversion_action_id || '7935252189').trim();
    const listRes = await fetch(
      `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/googleAds:search`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          query: `
            SELECT
              conversion_action.resource_name,
              conversion_action.id,
              conversion_action.name,
              conversion_action.type,
              conversion_action.status,
              conversion_action.primary_for_goal
            FROM conversion_action
            WHERE conversion_action.status != 'REMOVED'
          `,
        }),
      }
    );

    if (!listRes.ok) {
      return NextResponse.json(
        { error: `Impossible de lire les conversions : ${extractGoogleAdsError(await listRes.text())}` },
        { status: 400 }
      );
    }

    const listJson = await listRes.json();
    const demotedNames: string[] = [];
    const warnings: string[] = [];

    for (const item of listJson.results || []) {
      const ca = item.conversionAction;
      if (!ca?.resourceName) continue;
      const id = String(ca.id || '');
      const name = String(ca.name || '');
      const isStripeGoal = id === stripeConvId || name.toLowerCase().includes('stripe');

      if (!isStripeGoal && ca.primaryForGoal) {
        const mutRes = await fetch(
          `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/conversionActions:mutate`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                {
                  update: {
                    resourceName: ca.resourceName,
                    primaryForGoal: false,
                  },
                  updateMask: 'primary_for_goal',
                },
              ],
            }),
          }
        );
        if (mutRes.ok) {
          demotedNames.push(name);
        } else {
          // Certaines conversions système (LOCAL_SERVICES_ADS / GOOGLE_HOSTED) sont verrouillées par Google : on journalise sans bloquer
          warnings.push(`${name} : ${extractGoogleAdsError(await mutRes.text())}`);
        }
      }
    }

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'CLEAN_PRIMARY_CONVERSIONS', 'am_oauth_connections', 'google_ads', {
      keptPrimaryConversionId: stripeConvId,
      demotedCount: demotedNames.length,
      demotedNames,
      warnings,
    });

    return applyRefreshedAdminCookies(
      NextResponse.json({
        ok: true,
        keptPrimaryConversionId: stripeConvId,
        demotedCount: demotedNames.length,
        demotedNames,
        warnings,
      }),
      ctx
    );
  }

  // ---------------------------------------------------------------------------
  // ACTION 12: Activer (ENABLED) ou mettre en Pause (PAUSED) une campagne existante
  // sur confirmation manuelle explicite de l'administrateur dans /admin/google-ads
  // ---------------------------------------------------------------------------
  if (body.action === 'set_campaign_live_status') {
    const nextStatus = body.nextStatus === 'ENABLED' ? 'ENABLED' : body.nextStatus === 'PAUSED' ? 'PAUSED' : null;
    const numericId = extractCampaignNumericId(body.campaignId, '');
    if (!nextStatus || !numericId) {
      return NextResponse.json({ error: 'Identifiant de campagne ou statut cible invalide.' }, { status: 400 });
    }
    if (nextStatus === 'ENABLED' && settings?.ads_kill_switch) {
      return NextResponse.json(
        { error: 'Kill-Switch d’urgence actif : désactivez d’abord le Kill-Switch en haut de page avant d’activer une campagne.' },
        { status: 403 }
      );
    }

    const diag = await getGoogleAdsAccessDiagnostics(ctx.db);
    if (!diag.auth) {
      return NextResponse.json(
        { error: 'Session OAuth Google Ads expirée ou non connectée. Reconnectez Google Ads en 1 clic en haut de page.' },
        { status: 400 }
      );
    }

    const adsAuth = diag.auth;
    const resourceName = `customers/${adsAuth.customerId}/campaigns/${numericId}`;
    const mutRes = await fetch(
      `https://googleads.googleapis.com/v26/customers/${adsAuth.customerId}/campaigns:mutate`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adsAuth.accessToken}`,
          'Content-Type': 'application/json',
          'x-goog-user-project': adsAuth.projectId,
        },
        body: JSON.stringify({
          operations: [
            {
              update: {
                resourceName,
                status: nextStatus,
              },
              updateMask: 'status',
            },
          ],
        }),
      }
    );

    if (!mutRes.ok) {
      return NextResponse.json(
        { error: `Google Ads a refusé le changement de statut : ${extractGoogleAdsError(await mutRes.text())}` },
        { status: 400 }
      );
    }

    await syncGoogleAdsMetricsNow(ctx.db, adsAuth).catch(() => null);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SET_GOOGLE_ADS_CAMPAIGN_LIVE_STATUS', 'google_ads_campaign', resourceName, {
      campaignId: numericId,
      nextStatus,
    });

    return applyRefreshedAdminCookies(
      NextResponse.json({
        ok: true,
        campaignId: numericId,
        resourceName,
        status: nextStatus,
      }),
      ctx
    );
  }

  return NextResponse.json({ error: 'Action invalide' }, { status: 400 });
}
