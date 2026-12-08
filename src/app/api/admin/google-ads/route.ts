import { NextRequest, NextResponse } from 'next/server';
import {
  applyRefreshedAdminCookies,
  decryptOAuthToken,
  logAdminAudit,
  verifyAdminRequest,
} from '@/lib/admin-auth';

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
];

function trimMax(str: string, maxLen: number): string {
  return str.length <= maxLen ? str : str.slice(0, maxLen).trim();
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
  const { serviceId, catalogName, priceTTC, landingPath, geoCities, radiusKm, dailyBudgetEur, maxCpcEur } = params;
  const mainCity = geoCities[0] || 'Miramas';
  const targetUrl = `https://www.airgenergie.fr${landingPath}`;

  const keywordTemplates: Record<string, string[]> = {
    'pac-air-eau': [
      'entretien pompe à chaleur air eau',
      'entretien pac air eau obligatoire',
      'contrat entretien pompe à chaleur 13',
      `entretien pompe à chaleur ${mainCity.toLowerCase()}`,
      'révision pompe à chaleur air eau prix',
    ],
    preventive: [
      'entretien climatisation',
      'entretien climatisation prix',
      'révision climatisation réversible 13',
      `entretien climatisation ${mainCity.toLowerCase()}`,
      'attestation entretien climatisation cerfa',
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

  const rawKws = keywordTemplates[serviceId] || [
    `${catalogName.toLowerCase()}`,
    `${catalogName.toLowerCase()} bouches du rhône`,
    `${catalogName.toLowerCase()} ${mainCity.toLowerCase()}`,
  ];

  const keywords = rawKws.flatMap((kw) => [
    { matchType: 'EXACT', text: `[${kw}]` },
    { matchType: 'PHRASE', text: `"${kw}"` },
  ]);

  // 12 titres RSA respectant strictement la limite officielle <= 30 caractères avec tarif réel TTC
  const shortLabel = trimMax(catalogName.replace('Entretien de ', 'Entretien ').replace('climatisation', 'Clim'), 22);
  const headlines = [
    trimMax(`${shortLabel}`, 30),
    trimMax(`Forfait Réel ${priceTTC} € TTC`, 30),
    trimMax('Réservation Directe en Ligne', 30),
    trimMax('Créneau En Direct Sous 48h', 30),
    trimMax('Artisan RGE QualiPAC (13)', 30),
    trimMax('Attestation Cerfa Incluse', 30),
    trimMax(`Intervention ${mainCity} & 13`, 30),
    trimMax('Paiement En Ligne Sécurisé', 30),
    trimMax('Frigoriste Certifié Miramas', 30),
    trimMax('Tarif Fixe Sans Surprise', 30),
    trimMax('Facture TVA Immédiate', 30),
    trimMax('Air G Énergie — Bouches-Rhône', 30),
  ];

  // 4 descriptions RSA <= 90 caractères
  const descriptions = [
    trimMax(
      `Réservez en 2 min votre ${shortLabel.toLowerCase()} à ${priceTTC} € TTC. Créneau 48h & Cerfa inclus.`,
      90
    ),
    trimMax(
      `Artisan frigoriste RGE basé à Miramas (13). Choix du créneau en direct et paiement Stripe.`,
      90
    ),
    trimMax(
      `Déplacement inclus rayon ${radiusKm} km (${geoCities.slice(0, 3).join(', ')}). Facture officielle.`,
      90
    ),
    trimMax(
      `Conforme Décret 2020-912. Intervention soignée multimarques Daikin, Mitsubishi, Airzone.`,
      90
    ),
  ];

  return {
    campaignName: `[SEARCH-13] ${shortLabel} (${priceTTC}€) — Basse Saison 2027`,
    targetUrl,
    valueTrackSuffix:
      '{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}&utm_term={keyword}&device={device}',
    adGroups: [
      {
        name: `AG1 — ${shortLabel} Exact & Phrase`,
        defaultMaxCpcEur: maxCpcEur,
        status: 'PAUSED',
      },
    ],
    rsaAds: [{ headlines, descriptions, finalUrl: targetUrl }],
    keywords,
    negativeKeywords: DEFAULT_NEGATIVE_KEYWORDS,
    adSchedule: {
      days: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
      hours: '07:30 - 20:30 (Europe/Paris)',
      locationOption: 'PRESENCE_ONLY (Personnes présentes dans les zones ciblées)',
      networks: 'Google Search uniquement (Display & Partenaires désactivés)',
    },
    monthlyCapEur: Math.round(dailyBudgetEur * 30.4 * 100) / 100,
  };
}

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const [settingsRes, costsRes, metricsRes, proposalsRes, oauthRes] = await Promise.all([
    ctx.db.from('am_settings').select('*').eq('id', 1).single(),
    ctx.db.from('am_service_costs').select('*').gt('catalog_price_ttc', 0).order('seasonality_jan_apr_score', { ascending: false }),
    ctx.db.from('am_ads_metrics_daily').select('*').order('metric_date', { ascending: false }).limit(200),
    ctx.db.from('am_ads_proposals').select('*').order('created_at', { ascending: false }),
    ctx.db.from('am_oauth_connections').select('*').eq('provider', 'google_ads').maybeSingle(),
  ]);

  const metrics = metricsRes.data || [];
  const totalSpentEur = Math.round(metrics.reduce((a, m) => a + Number(m.cost_eur || 0), 0) * 100) / 100;

  // Détection automatique des campagnes/jours non rentables (dépense > 35 € avec 0 conversion)
  const unprofitableAlerts = metrics.filter((m) => Number(m.cost_eur) >= 35 && Number(m.conversions) === 0);

  const res = NextResponse.json({
    settings: settingsRes.data,
    eligibleServices: costsRes.data || [],
    metrics,
    totalSpentEur,
    unprofitableAlerts,
    proposals: proposalsRes.data || [],
    oauthConnection: oauthRes.data || { status: 'disconnected' },
  });
  return applyRefreshedAdminCookies(res, ctx);
}

export async function POST(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();
  const { data: settings } = await ctx.db.from('am_settings').select('*').eq('id', 1).single();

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

  if (body.action === 'generate_proposal') {
    const { serviceId, geoCities, radiusKm = 50, dailyBudgetEur = 16, maxCpcEur = 2.4 } = body;
    const { data: svc } = await ctx.db.from('am_service_costs').select('*').eq('service_id', serviceId).single();

    if (!svc || Number(svc.catalog_price_ttc) <= 0) {
      return NextResponse.json(
        { error: 'Seules les prestations payantes du catalogue réel peuvent faire l’objet d’une campagne directe.' },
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

    const built = buildCampaignProposalConfig({
      serviceId: svc.service_id,
      catalogName: svc.catalog_name,
      priceTTC: Number(svc.catalog_price_ttc),
      landingPath: svc.landing_path,
      geoCities: Array.isArray(geoCities) && geoCities.length > 0 ? geoCities : ['Miramas', 'Salon-de-Provence', 'Aix-en-Provence', 'Istres', 'Martigues'],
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
        geo_cities: Array.isArray(geoCities) && geoCities.length > 0 ? geoCities : ['Miramas', 'Salon-de-Provence', 'Aix-en-Provence', 'Istres', 'Martigues'],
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

  // Validation manuelle par Maroan -> Création STRICTEMENT EN PAUSE (status = 'PAUSED')
  if (body.action === 'approve_paused' && body.proposalId) {
    if (settings?.ads_kill_switch) {
      return NextResponse.json({ error: 'Kill-Switch actif : désactivez le verrou d’urgence avant toute validation.' }, { status: 403 });
    }

    const { data: proposal } = await ctx.db.from('am_ads_proposals').select('*').eq('id', body.proposalId).single();
    if (!proposal) return NextResponse.json({ error: 'Proposition introuvable' }, { status: 404 });

    // Vérifier le plafond global de 2 000 €
    const { data: metrics } = await ctx.db.from('am_ads_metrics_daily').select('cost_eur');
    const alreadySpent = (metrics || []).reduce((a, m) => a + Number(m.cost_eur || 0), 0);
    if (alreadySpent + Number(proposal.daily_budget_eur) > Number(settings?.ads_global_budget_cap_eur || 2000)) {
      return NextResponse.json({ error: 'Plafond budgétaire global atteint. Aucune création autorisée.' }, { status: 403 });
    }

    const { data: oauth } = await ctx.db.from('am_oauth_connections').select('*').eq('provider', 'google_ads').maybeSingle();
    const customerId = (settings?.google_ads_customer_id || process.env.GOOGLE_ADS_CUSTOMER_ID || '').replace(/-/g, '');
    const refreshToken = oauth?.encrypted_refresh_token
      ? decryptOAuthToken(oauth.encrypted_refresh_token)
      : process.env.GOOGLE_ADS_REFRESH_TOKEN || '';
    const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID || process.env.GOOGLE_ADS_CLIENT_ID || '';
    const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET || process.env.GOOGLE_ADS_CLIENT_SECRET || '';

    let newStatus: 'APPROVED_PAUSED_ONLY' | 'PUSHED_TO_ADS_PAUSED' = 'APPROVED_PAUSED_ONLY';
    let googleCampaignResource: string | null = null;

    // Si OAuth Google Ads est configuré, création réelle sur l'API Google Ads FORCÉE EN PAUSE (status: 'PAUSED')
    if (customerId && refreshToken && clientId && clientSecret) {
      try {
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
        const { access_token } = await tokenRes.json();
        if (access_token) {
          const budgetRes = await fetch(
            `https://googleads.googleapis.com/v18/customers/${customerId}/campaignBudgets:mutate`,
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${access_token}`,
                'Content-Type': 'application/json',
                ...(process.env.GOOGLE_PROJECT_ID ? { 'x-goog-user-project': process.env.GOOGLE_PROJECT_ID } : {}),
              },
              body: JSON.stringify({
                operations: [
                  {
                    create: {
                      name: `Budget ${proposal.campaign_name} ${Date.now()}`,
                      amountMicros: String(Math.round(Number(proposal.daily_budget_eur) * 1_000_000)),
                      deliveryMethod: 'STANDARD',
                    },
                  },
                ],
              }),
            }
          );

          if (budgetRes.ok) {
            const budgetData = await budgetRes.json();
            const budgetResourceName = budgetData.results?.[0]?.resourceName;
            if (budgetResourceName) {
              const campRes = await fetch(
                `https://googleads.googleapis.com/v18/customers/${customerId}/campaigns:mutate`,
                {
                  method: 'POST',
                  headers: {
                    Authorization: `Bearer ${access_token}`,
                    'Content-Type': 'application/json',
                    ...(process.env.GOOGLE_PROJECT_ID ? { 'x-goog-user-project': process.env.GOOGLE_PROJECT_ID } : {}),
                  },
                  body: JSON.stringify({
                    operations: [
                      {
                        create: {
                          name: proposal.campaign_name,
                          status: 'PAUSED', // VERROU SERVEUR INFRANCHISSABLE : TOUJOURS EN PAUSE
                          advertisingChannelType: 'SEARCH',
                          campaignBudget: budgetResourceName,
                          networkSettings: {
                            targetGoogleSearch: true,
                            targetSearchNetwork: false,
                            targetContentNetwork: false,
                          },
                          manualCpc: { enhancedCpcEnabled: false },
                        },
                      },
                    ],
                  }),
                }
              );
              if (campRes.ok) {
                const campJson = await campRes.json();
                googleCampaignResource = campJson.results?.[0]?.resourceName || null;
                newStatus = 'PUSHED_TO_ADS_PAUSED';
              }
            }
          }
        }
      } catch (e) {
        console.warn('[GoogleAdsMutate] Pré-approuvée localement en attente de connexion API:', e);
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
    });

    return applyRefreshedAdminCookies(
      NextResponse.json({
        ok: true,
        api_status: newStatus,
        google_ads_campaign_id: googleCampaignResource,
      }),
      ctx
    );
  }

  if (body.action === 'reject_proposal' && body.proposalId) {
    await ctx.db.from('am_ads_proposals').update({ api_status: 'REJECTED' }).eq('id', body.proposalId);
    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'REJECT_ADS_PROPOSAL', 'am_ads_proposals', body.proposalId);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  return NextResponse.json({ error: 'Action invalide' }, { status: 400 });
}
