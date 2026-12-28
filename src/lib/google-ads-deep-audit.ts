import fs from 'fs';
import path from 'path';
import type { SupabaseClient } from '@supabase/supabase-js';
import { decryptOAuthToken } from '@/lib/admin-auth';
import {
  ADS_ENTRETIEN_CITIES_22,
  ADS_INCLUDED_GEO_CONSTANTS_22,
  ADS_EXCLUDED_GEO_CONSTANTS,
  ADS_EXCLUDED_CITY_KEYWORDS,
} from '@/lib/seo-data';

export interface GoogleAdsReadOnlyAuth {
  accessToken: string;
  customerId: string;
  projectId: string;
}

export async function resolveGoogleAdsReadOnlyAuth(db: SupabaseClient): Promise<GoogleAdsReadOnlyAuth | null> {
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
    return null;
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

  if (!tokenRes.ok) return null;
  const tokenJson = await tokenRes.json();
  if (!tokenJson?.access_token) return null;

  return {
    accessToken: String(tokenJson.access_token),
    customerId,
    projectId,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GaqlRow = Record<string, any>;

async function gaqlSearchSafe(
  auth: GoogleAdsReadOnlyAuth,
  query: string
): Promise<{ ok: boolean; results: GaqlRow[]; error?: string }> {
  try {
    const res = await fetch(
      `https://googleads.googleapis.com/v26/customers/${auth.customerId}/googleAds:search`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${auth.accessToken}`,
          'Content-Type': 'application/json',
          'x-goog-user-project': auth.projectId,
        },
        body: JSON.stringify({ query }),
      }
    );
    if (!res.ok) {
      const txt = await res.text();
      return { ok: false, results: [], error: txt.slice(0, 400) };
    }
    const json = await res.json();
    return { ok: true, results: Array.isArray(json.results) ? json.results : [] };
  } catch (e) {
    return { ok: false, results: [], error: e instanceof Error ? e.message : 'network_error' };
  }
}

export async function runLiveGoogleAdsDeepAudit(db: SupabaseClient, existingAuth?: GoogleAdsReadOnlyAuth | null) {
  const auth = existingAuth || (await resolveGoogleAdsReadOnlyAuth(db));
  if (!auth) {
    return { ok: false, error: 'OAuth Google Ads indisponible' };
  }

  const [
    campaignsQ,
    criteriaQ,
    userLocQ,
    kwQualityQ,
    kwPerfQ,
    agNegQ,
    sharedSetsQ,
    searchTermsQ,
    deviceQ,
    adsQ,
    campAssetsQ,
    custAssetsQ,
  ] = await Promise.all([
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          campaign.name,
          campaign.status,
          campaign.advertising_channel_type,
          campaign.bidding_strategy_type,
          campaign.manual_cpc.enhanced_cpc_enabled,
          campaign.network_settings.target_google_search,
          campaign.network_settings.target_search_network,
          campaign.network_settings.target_content_network,
          campaign.network_settings.target_partner_search_network,
          campaign.geo_target_type_setting.positive_geo_target_type,
          campaign.geo_target_type_setting.negative_geo_target_type,
          campaign_budget.amount_micros,
          campaign_budget.delivery_method
        FROM campaign
        WHERE campaign.status != 'REMOVED'
          AND campaign.advertising_channel_type = 'SEARCH'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          campaign.name,
          campaign_criterion.criterion_id,
          campaign_criterion.type,
          campaign_criterion.status,
          campaign_criterion.negative,
          campaign_criterion.bid_modifier,
          campaign_criterion.location.geo_target_constant,
          campaign_criterion.proximity.geo_point.latitude_in_micro_degrees,
          campaign_criterion.proximity.geo_point.longitude_in_micro_degrees,
          campaign_criterion.proximity.radius,
          campaign_criterion.proximity.radius_units,
          campaign_criterion.proximity.address.city_name,
          campaign_criterion.proximity.address.postal_code,
          campaign_criterion.keyword.text,
          campaign_criterion.keyword.match_type,
          campaign_criterion.device.type
        FROM campaign_criterion
        WHERE campaign.status != 'REMOVED'
          AND campaign.advertising_channel_type = 'SEARCH'
          AND campaign_criterion.status != 'REMOVED'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          campaign.advertising_channel_type,
          user_location_view.country_criterion_id,
          user_location_view.targeting_location,
          segments.geo_target_city,
          segments.geo_target_most_specific_location,
          metrics.impressions,
          metrics.clicks,
          metrics.cost_micros,
          metrics.conversions,
          metrics.conversions_value
        FROM user_location_view
        WHERE campaign.advertising_channel_type = 'SEARCH'
          AND segments.date DURING LAST_30_DAYS
        ORDER BY metrics.impressions DESC
        LIMIT 120
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          ad_group.id,
          ad_group.name,
          ad_group.cpc_bid_micros,
          ad_group_criterion.criterion_id,
          ad_group_criterion.status,
          ad_group_criterion.effective_cpc_bid_micros,
          ad_group_criterion.keyword.text,
          ad_group_criterion.keyword.match_type,
          ad_group_criterion.quality_info.quality_score,
          ad_group_criterion.quality_info.creative_quality_score,
          ad_group_criterion.quality_info.post_click_quality_score,
          ad_group_criterion.quality_info.search_predicted_ctr
        FROM ad_group_criterion
        WHERE campaign.status != 'REMOVED'
          AND campaign.advertising_channel_type = 'SEARCH'
          AND ad_group_criterion.type = 'KEYWORD'
          AND ad_group_criterion.negative = FALSE
          AND ad_group_criterion.status != 'REMOVED'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          ad_group.id,
          ad_group_criterion.criterion_id,
          ad_group_criterion.keyword.text,
          ad_group_criterion.keyword.match_type,
          metrics.impressions,
          metrics.clicks,
          metrics.cost_micros,
          metrics.average_cpc,
          metrics.ctr,
          metrics.conversions,
          metrics.conversions_value,
          metrics.search_impression_share,
          metrics.search_rank_lost_impression_share
        FROM keyword_view
        WHERE campaign.status != 'REMOVED'
          AND campaign.advertising_channel_type = 'SEARCH'
          AND ad_group_criterion.status != 'REMOVED'
          AND segments.date DURING LAST_30_DAYS
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          ad_group.name,
          ad_group_criterion.keyword.text,
          ad_group_criterion.keyword.match_type
        FROM ad_group_criterion
        WHERE campaign.status != 'REMOVED'
          AND ad_group_criterion.type = 'KEYWORD'
          AND ad_group_criterion.negative = TRUE
          AND ad_group_criterion.status != 'REMOVED'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          shared_set.id,
          shared_set.name,
          shared_set.type,
          shared_set.member_count,
          campaign_shared_set.status
        FROM campaign_shared_set
        WHERE campaign.status != 'REMOVED'
          AND campaign_shared_set.status = 'ENABLED'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          search_term_view.search_term,
          search_term_view.status,
          segments.search_term_match_type,
          ad_group.name,
          metrics.impressions,
          metrics.clicks,
          metrics.cost_micros,
          metrics.conversions,
          metrics.conversions_value
        FROM search_term_view
        WHERE campaign.advertising_channel_type = 'SEARCH'
          AND segments.date DURING LAST_30_DAYS
        ORDER BY metrics.impressions DESC
        LIMIT 200
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          campaign.name,
          segments.device,
          metrics.impressions,
          metrics.clicks,
          metrics.cost_micros,
          metrics.conversions,
          metrics.conversions_value
        FROM campaign
        WHERE campaign.status != 'REMOVED'
          AND campaign.advertising_channel_type = 'SEARCH'
          AND segments.date DURING LAST_30_DAYS
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          ad_group.name,
          ad_group_ad.status,
          ad_group_ad.ad_strength,
          ad_group_ad.policy_summary.approval_status,
          ad_group_ad.ad.id,
          ad_group_ad.ad.final_urls,
          ad_group_ad.ad.responsive_search_ad.headlines,
          ad_group_ad.ad.responsive_search_ad.descriptions,
          metrics.impressions,
          metrics.clicks,
          metrics.cost_micros,
          metrics.conversions
        FROM ad_group_ad
        WHERE campaign.status != 'REMOVED'
          AND campaign.advertising_channel_type = 'SEARCH'
          AND ad_group_ad.status != 'REMOVED'
          AND segments.date DURING LAST_30_DAYS
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          campaign.status,
          campaign_asset.field_type,
          campaign_asset.status,
          asset.id,
          asset.name,
          asset.type,
          asset.final_urls,
          asset.sitelink_asset.link_text,
          asset.sitelink_asset.description1,
          asset.sitelink_asset.description2,
          asset.callout_asset.callout_text,
          asset.structured_snippet_asset.header,
          asset.structured_snippet_asset.values,
          asset.call_asset.phone_number
        FROM campaign_asset
        WHERE campaign.status != 'REMOVED'
          AND campaign_asset.status != 'REMOVED'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          customer_asset.field_type,
          customer_asset.status,
          asset.id,
          asset.name,
          asset.type,
          asset.final_urls,
          asset.sitelink_asset.link_text,
          asset.callout_asset.callout_text,
          asset.structured_snippet_asset.header,
          asset.structured_snippet_asset.values,
          asset.call_asset.phone_number
        FROM customer_asset
        WHERE customer_asset.status != 'REMOVED'
      `
    ),
  ]);

  // Collect all unique geoTargetConstants/... across campaign_criterion and user_location_view to resolve exact city/zone names
  const geoResourceSet = new Set<string>();
  for (const r of criteriaQ.results) {
    const gtc = r.campaignCriterion?.location?.geoTargetConstant;
    if (gtc && /^geoTargetConstants\/\d+$/.test(String(gtc))) {
      geoResourceSet.add(String(gtc));
    }
  }
  for (const r of userLocQ.results) {
    for (const f of [r.segments?.geoTargetCity, r.segments?.geoTargetMostSpecificLocation]) {
      if (f && /^geoTargetConstants\/\d+$/.test(String(f))) {
        geoResourceSet.add(String(f));
      }
    }
  }

  const geoMap: Record<
    string,
    { id: string; name: string; canonicalName: string; targetType: string; countryCode: string; status: string }
  > = {};

  const geoList = Array.from(geoResourceSet);
  for (let i = 0; i < geoList.length; i += 80) {
    const chunk = geoList.slice(i, i + 80);
    const inList = chunk.map((g) => `'${g}'`).join(', ');
    const gRes = await gaqlSearchSafe(
      auth,
      `
        SELECT
          geo_target_constant.resource_name,
          geo_target_constant.id,
          geo_target_constant.name,
          geo_target_constant.canonical_name,
          geo_target_constant.target_type,
          geo_target_constant.country_code,
          geo_target_constant.status
        FROM geo_target_constant
        WHERE geo_target_constant.resource_name IN (${inList})
      `
    );
    for (const gr of gRes.results) {
      const g = gr.geoTargetConstant;
      if (g?.resourceName) {
        geoMap[String(g.resourceName)] = {
          id: String(g.id || ''),
          name: String(g.name || ''),
          canonicalName: String(g.canonicalName || g.name || ''),
          targetType: String(g.targetType || ''),
          countryCode: String(g.countryCode || ''),
          status: String(g.status || ''),
        };
      }
    }
  }

  // Classify campaign criteria cleanly
  const includedLocations: Array<Record<string, unknown>> = [];
  const excludedLocations: Array<Record<string, unknown>> = [];
  const proximityTargets: Array<Record<string, unknown>> = [];
  const campaignNegativeKeywords: Array<{ campaignId: string; text: string; matchType: string }> = [];
  const deviceModifiers: Array<Record<string, unknown>> = [];

  for (const r of criteriaQ.results) {
    const cc = r.campaignCriterion || {};
    const campId = String(r.campaign?.id || '');
    const campName = String(r.campaign?.name || '');
    const isNeg = Boolean(cc.negative);
    const type = String(cc.type || '');

    if (type === 'LOCATION') {
      const resName = String(cc.location?.geoTargetConstant || '');
      const resolved = geoMap[resName];
      const entry = {
        campaignId: campId,
        campaignName: campName,
        criterionId: String(cc.criterionId || ''),
        geoResource: resName,
        name: resolved?.name || resName,
        canonicalName: resolved?.canonicalName || resName,
        targetType: resolved?.targetType || 'UNKNOWN',
        bidModifier: cc.bidModifier ?? null,
      };
      if (isNeg) excludedLocations.push(entry);
      else includedLocations.push(entry);
    } else if (type === 'PROXIMITY') {
      const prox = cc.proximity || {};
      proximityTargets.push({
        campaignId: campId,
        campaignName: campName,
        criterionId: String(cc.criterionId || ''),
        negative: isNeg,
        radius: prox.radius ?? null,
        radiusUnits: prox.radiusUnits || 'KILOMETERS',
        lat: prox.geoPoint?.latitudeInMicroDegrees ? Number(prox.geoPoint.latitudeInMicroDegrees) / 1e6 : null,
        lng: prox.geoPoint?.longitudeInMicroDegrees ? Number(prox.geoPoint.longitudeInMicroDegrees) / 1e6 : null,
        cityName: prox.address?.cityName || null,
        postalCode: prox.address?.postalCode || null,
      });
    } else if (type === 'KEYWORD' && isNeg) {
      campaignNegativeKeywords.push({
        campaignId: campId,
        text: String(cc.keyword?.text || ''),
        matchType: String(cc.keyword?.matchType || 'PHRASE'),
      });
    } else if (type === 'DEVICE') {
      deviceModifiers.push({
        campaignId: campId,
        device: cc.device?.type || '',
        negative: isNeg,
        bidModifier: cc.bidModifier ?? null,
      });
    }
  }

  // Merge keyword Quality Score + 30d performance
  const perfByCriterion = new Map<string, GaqlRow>();
  for (const r of kwPerfQ.results) {
    const cid = String(r.adGroupCriterion?.criterionId || '');
    if (cid) perfByCriterion.set(cid, r.metrics || {});
  }

  const keywordsAudit = kwQualityQ.results.map((r) => {
    const agc = r.adGroupCriterion || {};
    const qi = agc.qualityInfo || {};
    const cid = String(agc.criterionId || '');
    const m = perfByCriterion.get(cid) || {};
    return {
      campaignId: String(r.campaign?.id || ''),
      adGroupName: String(r.adGroup?.name || ''),
      adGroupCpcEur: r.adGroup?.cpcBidMicros ? Math.round((Number(r.adGroup.cpcBidMicros) / 1e6) * 100) / 100 : null,
      criterionId: cid,
      status: String(agc.status || ''),
      keyword: String(agc.keyword?.text || ''),
      matchType: String(agc.keyword?.matchType || ''),
      effectiveCpcBidEur: agc.effectiveCpcBidMicros
        ? Math.round((Number(agc.effectiveCpcBidMicros) / 1e6) * 100) / 100
        : null,
      qualityScore: qi.qualityScore ?? null,
      adRelevance: qi.creativeQualityScore || null,
      landingPageExp: qi.postClickQualityScore || null,
      expectedCtr: qi.searchPredictedCtr || null,
      impressions30d: Number(m.impressions || 0),
      clicks30d: Number(m.clicks || 0),
      costEur30d: Math.round((Number(m.costMicros || 0) / 1e6) * 100) / 100,
      avgCpcEur30d: m.averageCpc ? Math.round((Number(m.averageCpc) / 1e6) * 100) / 100 : null,
      conversions30d: Number(m.conversions || 0),
      impressionShare30d:
        m.searchImpressionShare != null ? Math.round(Number(m.searchImpressionShare) * 1000) / 10 : null,
      rankLostIs30d:
        m.searchRankLostImpressionShare != null
          ? Math.round(Number(m.searchRankLostImpressionShare) * 1000) / 10
          : null,
    };
  });

  const userLocations30d = userLocQ.results.map((r) => {
    const cityRes = String(r.segments?.geoTargetCity || '');
    const specRes = String(r.segments?.geoTargetMostSpecificLocation || '');
    const m = r.metrics || {};
    return {
      campaignId: String(r.campaign?.id || ''),
      targetingLocation: Boolean(r.userLocationView?.targetingLocation),
      cityName: geoMap[cityRes]?.canonicalName || geoMap[specRes]?.canonicalName || cityRes || specRes,
      mostSpecificName: geoMap[specRes]?.canonicalName || specRes,
      impressions: Number(m.impressions || 0),
      clicks: Number(m.clicks || 0),
      costEur: Math.round((Number(m.costMicros || 0) / 1e6) * 100) / 100,
      conversions: Number(m.conversions || 0),
      conversionValueEur: Number(m.conversionsValue || 0),
    };
  });

  const payload = {
    auditedAt: new Date().toISOString(),
    campaigns: campaignsQ.results.map((r) => ({
      id: String(r.campaign?.id || ''),
      name: String(r.campaign?.name || ''),
      status: String(r.campaign?.status || ''),
      biddingStrategyType: String(r.campaign?.biddingStrategyType || ''),
      enhancedCpcEnabled: r.campaign?.manualCpc?.enhancedCpcEnabled ?? null,
      networkSettings: r.campaign?.networkSettings || {},
      geoTargetTypeSetting: r.campaign?.geoTargetTypeSetting || {},
      dailyBudgetEur: r.campaignBudget?.amountMicros
        ? Math.round((Number(r.campaignBudget.amountMicros) / 1e6) * 100) / 100
        : null,
      deliveryMethod: r.campaignBudget?.deliveryMethod || null,
    })),
    geoTargeting: {
      includedLocations,
      excludedLocations,
      proximityTargets,
      userLocations30d,
    },
    keywordsAudit,
    negativeKeywords: {
      campaignLevelCount: campaignNegativeKeywords.length,
      campaignLevel: campaignNegativeKeywords,
      adGroupLevel: agNegQ.results.map((r) => ({
        adGroupName: String(r.adGroup?.name || ''),
        text: String(r.adGroupCriterion?.keyword?.text || ''),
        matchType: String(r.adGroupCriterion?.keyword?.matchType || ''),
      })),
      sharedSets: sharedSetsQ.results,
    },
    searchTerms30d: searchTermsQ.results.map((r) => ({
      searchTerm: String(r.searchTermView?.searchTerm || ''),
      status: String(r.searchTermView?.status || ''),
      matchType: String(r.segments?.searchTermMatchType || ''),
      adGroupName: String(r.adGroup?.name || ''),
      impressions: Number(r.metrics?.impressions || 0),
      clicks: Number(r.metrics?.clicks || 0),
      costEur: Math.round((Number(r.metrics?.costMicros || 0) / 1e6) * 100) / 100,
      conversions: Number(r.metrics?.conversions || 0),
      conversionValueEur: Number(r.metrics?.conversionsValue || 0),
    })),
    devices30d: deviceQ.results.map((r) => ({
      campaignId: String(r.campaign?.id || ''),
      device: String(r.segments?.device || ''),
      impressions: Number(r.metrics?.impressions || 0),
      clicks: Number(r.metrics?.clicks || 0),
      costEur: Math.round((Number(r.metrics?.costMicros || 0) / 1e6) * 100) / 100,
      conversions: Number(r.metrics?.conversions || 0),
      conversionValueEur: Number(r.metrics?.conversionsValue || 0),
    })),
    rsaAds: adsQ.results.map((r) => ({
      adGroupName: String(r.adGroup?.name || ''),
      status: String(r.adGroupAd?.status || ''),
      adStrength: String(r.adGroupAd?.adStrength || ''),
      approvalStatus: String(r.adGroupAd?.policySummary?.approvalStatus || ''),
      finalUrls: r.adGroupAd?.ad?.finalUrls || [],
      headlinesCount: (r.adGroupAd?.ad?.responsiveSearchAd?.headlines || []).length,
      headlines: r.adGroupAd?.ad?.responsiveSearchAd?.headlines || [],
      descriptions: r.adGroupAd?.ad?.responsiveSearchAd?.descriptions || [],
      impressions: Number(r.metrics?.impressions || 0),
      clicks: Number(r.metrics?.clicks || 0),
      costEur: Math.round((Number(r.metrics?.costMicros || 0) / 1e6) * 100) / 100,
      conversions: Number(r.metrics?.conversions || 0),
    })),
    assets: {
      campaignAssets: campAssetsQ.results.map((r) => ({
        fieldType: String(r.campaignAsset?.fieldType || ''),
        status: String(r.campaignAsset?.status || ''),
        name: String(r.asset?.name || ''),
        finalUrls: r.asset?.finalUrls || [],
        linkText: r.asset?.sitelinkAsset?.linkText || null,
        calloutText: r.asset?.calloutAsset?.calloutText || null,
        snippetHeader: r.asset?.structuredSnippetAsset?.header || null,
        snippetValues: r.asset?.structuredSnippetAsset?.values || null,
        phoneNumber: r.asset?.callAsset?.phoneNumber || null,
      })),
      customerAssets: custAssetsQ.results.map((r) => ({
        fieldType: String(r.customerAsset?.fieldType || ''),
        status: String(r.customerAsset?.status || ''),
        name: String(r.asset?.name || ''),
        finalUrls: r.asset?.finalUrls || [],
        linkText: r.asset?.sitelinkAsset?.linkText || null,
        calloutText: r.asset?.calloutAsset?.calloutText || null,
        snippetHeader: r.asset?.structuredSnippetAsset?.header || null,
        phoneNumber: r.asset?.callAsset?.phoneNumber || null,
      })),
    },
    queryErrors: {
      campaigns: campaignsQ.error || null,
      criteria: criteriaQ.error || null,
      userLoc: userLocQ.error || null,
      kwQuality: kwQualityQ.error || null,
      kwPerf: kwPerfQ.error || null,
      searchTerms: searchTermsQ.error || null,
      devices: deviceQ.error || null,
      ads: adsQ.error || null,
      campAssets: campAssetsQ.error || null,
      custAssets: custAssetsQ.error || null,
    },
  };

  await db.from('am_crm_cache').upsert(
    {
      cache_key: 'google_ads_live_deep_audit',
      payload,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'cache_key' }
  );

  return { ok: true, auditedAt: payload.auditedAt };
}

export async function applyValidatedEntretienOptimizations(db: SupabaseClient) {
  const auth = await resolveGoogleAdsReadOnlyAuth(db);
  if (!auth) {
    return { ok: false, error: 'OAuth Google Ads indisponible' };
  }

  const campaignId = '24616223923';
  const campaignRes = `customers/${auth.customerId}/campaigns/${campaignId}`;
  const baseUrl = `https://googleads.googleapis.com/v26/customers/${auth.customerId}`;
  const headers = {
    Authorization: `Bearer ${auth.accessToken}`,
    'Content-Type': 'application/json',
    'x-goog-user-project': auth.projectId,
  };

  const report = {
    addedPositiveKeywords: 0,
    skippedExistingPositiveKeywords: 0,
    addedNegativeKeywords: 0,
    skippedExistingNegativeKeywords: 0,
    callAssetAttached: false,
    calloutsAttached: 0,
    structuredSnippetAttached: false,
    rsaHeadline15Added: false,
    warnings: [] as string[],
  };

  // 1. Trouver le groupe d'annonces actif + les mots-clés positifs & négatifs existants + l'annonce RSA active
  const [agSearch, posKwSearch, negKwSearch, rsaSearch, existingAssetsSearch] = await Promise.all([
    gaqlSearchSafe(
      auth,
      `
        SELECT campaign.id, ad_group.id, ad_group.resource_name, ad_group.name, ad_group.status
        FROM ad_group
        WHERE campaign.id = ${campaignId}
          AND ad_group.status = 'ENABLED'
        LIMIT 5
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT campaign.id, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type
        FROM ad_group_criterion
        WHERE campaign.id = ${campaignId}
          AND ad_group_criterion.type = 'KEYWORD'
          AND ad_group_criterion.negative = FALSE
          AND ad_group_criterion.status != 'REMOVED'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT campaign.id, campaign_criterion.keyword.text, campaign_criterion.keyword.match_type
        FROM campaign_criterion
        WHERE campaign.id = ${campaignId}
          AND campaign_criterion.type = 'KEYWORD'
          AND campaign_criterion.negative = TRUE
          AND campaign_criterion.status != 'REMOVED'
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          ad_group_ad.status,
          ad_group_ad.ad.id,
          ad_group_ad.ad.resource_name,
          ad_group_ad.ad.responsive_search_ad.headlines,
          ad_group_ad.ad.responsive_search_ad.descriptions
        FROM ad_group_ad
        WHERE campaign.id = ${campaignId}
          AND ad_group_ad.status = 'ENABLED'
          AND ad_group_ad.ad.type = 'RESPONSIVE_SEARCH_AD'
        LIMIT 5
      `
    ),
    gaqlSearchSafe(
      auth,
      `
        SELECT
          campaign.id,
          campaign_asset.field_type,
          campaign_asset.status,
          asset.callout_asset.callout_text,
          asset.call_asset.phone_number,
          asset.structured_snippet_asset.header
        FROM campaign_asset
        WHERE campaign.id = ${campaignId}
          AND campaign_asset.status != 'REMOVED'
      `
    ),
  ]);

  const activeAdGroupRes = agSearch.results[0]?.adGroup?.resourceName as string | undefined;
  if (!activeAdGroupRes) {
    return { ok: false, error: 'Groupe d’annonces actif introuvable sur la campagne 24616223923' };
  }

  // A. Ajouter les 9 pépites commerciales en [EXACT] et "PHRASE"
  const NEW_POSITIVE_KWS = [
    'nettoyage climatisation prix',
    'tarif entretien climatisation',
    'tarif entretien climatisation maison',
    'tarif entretien climatisation reversible',
    'tarif nettoyage climatisation',
    'tarif entretien climatisation gainable',
    'entretien climatisation gainable prix',
    'entretien climatisation annuel',
    'entretien climatisation obligatoire',
  ];

  const existingPosSet = new Set(
    posKwSearch.results.map(
      (r) =>
        `${String(r.adGroupCriterion?.keyword?.matchType || '').toUpperCase()}::${String(
          r.adGroupCriterion?.keyword?.text || ''
        )
          .trim()
          .toLowerCase()}`
    )
  );

  const posOps: GaqlRow[] = [];
  for (const kw of NEW_POSITIVE_KWS) {
    for (const mt of ['EXACT', 'PHRASE'] as const) {
      const key = `${mt}::${kw.toLowerCase()}`;
      if (existingPosSet.has(key)) {
        report.skippedExistingPositiveKeywords++;
      } else {
        posOps.push({
          create: {
            adGroup: activeAdGroupRes,
            status: 'ENABLED',
            keyword: { text: kw, matchType: mt },
          },
        });
      }
    }
  }

  if (posOps.length > 0) {
    const posRes = await fetch(`${baseUrl}/adGroupCriteria:mutate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ operations: posOps }),
    });
    if (posRes.ok) {
      report.addedPositiveKeywords = posOps.length;
    } else {
      report.warnings.push(`Mots-clés positifs : ${(await posRes.text()).slice(0, 350)}`);
    }
  }

  // B. Ajouter les 13 mots-clés négatifs validés (en PHRASE, sans kit/nettoyage/désinfection/désinfectant)
  const NEW_NEGATIVE_KWS = [
    'dépannage',
    'depannage',
    'réparation',
    'reparation',
    'réparateur',
    'reparateur',
    'panne',
    'weldom',
    'brico depot',
    'pdf',
    'beziers',
    'carpentras',
    'vaucluse',
  ];

  const existingNegSet = new Set(
    negKwSearch.results.map((r) =>
      String(r.campaignCriterion?.keyword?.text || '')
        .trim()
        .toLowerCase()
    )
  );

  const negOps: GaqlRow[] = [];
  for (const nkw of NEW_NEGATIVE_KWS) {
    if (existingNegSet.has(nkw.toLowerCase())) {
      report.skippedExistingNegativeKeywords++;
    } else {
      negOps.push({
        create: {
          campaign: campaignRes,
          negative: true,
          keyword: { text: nkw, matchType: 'PHRASE' },
        },
      });
    }
  }

  if (negOps.length > 0) {
    const negRes = await fetch(`${baseUrl}/campaignCriteria:mutate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ operations: negOps }),
    });
    if (negRes.ok) {
      report.addedNegativeKeywords = negOps.length;
    } else {
      report.warnings.push(`Mots-clés négatifs : ${(await negRes.text()).slice(0, 350)}`);
    }
  }

  // C1. Extension d'appel 04 13 41 49 01
  const hasCallAsset = existingAssetsSearch.results.some((r) => r.campaignAsset?.fieldType === 'CALL');
  if (!hasCallAsset) {
    const callCreate = await fetch(`${baseUrl}/assets:mutate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        operations: [
          {
            create: {
              name: 'Air G Energie — Appel Direct 04 13 41 49 01',
              callAsset: {
                countryCode: 'FR',
                phoneNumber: '04 13 41 49 01',
              },
            },
          },
        ],
      }),
    });
    if (callCreate.ok) {
      const cj = await callCreate.json();
      const assetRes = cj.results?.[0]?.resourceName;
      if (assetRes) {
        const linkCall = await fetch(`${baseUrl}/campaignAssets:mutate`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            operations: [{ create: { campaign: campaignRes, asset: assetRes, fieldType: 'CALL' } }],
          }),
        });
        if (linkCall.ok) report.callAssetAttached = true;
        else report.warnings.push(`Lien Appel : ${(await linkCall.text()).slice(0, 300)}`);
      }
    } else {
      report.warnings.push(`Création Appel : ${(await callCreate.text()).slice(0, 300)}`);
    }
  } else {
    report.callAssetAttached = true;
  }

  // C2. 6 Accroches (Callouts)
  const CALLOUTS = [
    'Dès 156 € TTC Prix Fixe',
    'Dégressif Dès 2 Unités',
    'Nettoyage & Désinfection',
    'Plus de 200 Avis Google',
    'Agenda en Ligne Direct',
    'Déplacement Inclus',
  ];
  const existingCallouts = new Set(
    existingAssetsSearch.results
      .filter((r) => r.campaignAsset?.fieldType === 'CALLOUT')
      .map((r) => String(r.asset?.calloutAsset?.calloutText || '').trim().toLowerCase())
  );

  for (const coText of CALLOUTS) {
    if (existingCallouts.has(coText.toLowerCase())) {
      report.calloutsAttached++;
      continue;
    }
    const coCreate = await fetch(`${baseUrl}/assets:mutate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        operations: [
          {
            create: {
              name: `Accroche AirGEnergie — ${coText}`,
              calloutAsset: { calloutText: coText },
            },
          },
        ],
      }),
    });
    if (coCreate.ok) {
      const cj = await coCreate.json();
      const assetRes = cj.results?.[0]?.resourceName;
      if (assetRes) {
        const linkCo = await fetch(`${baseUrl}/campaignAssets:mutate`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            operations: [{ create: { campaign: campaignRes, asset: assetRes, fieldType: 'CALLOUT' } }],
          }),
        });
        if (linkCo.ok) report.calloutsAttached++;
        else report.warnings.push(`Lien Accroche ${coText} : ${(await linkCo.text()).slice(0, 250)}`);
      }
    } else {
      report.warnings.push(`Accroche ${coText} : ${(await coCreate.text()).slice(0, 250)}`);
    }
  }

  // C3. Extrait de site (Structured Snippet — Types)
  const hasSnippet = existingAssetsSearch.results.some((r) => r.campaignAsset?.fieldType === 'STRUCTURED_SNIPPET');
  if (!hasSnippet) {
    const snCreate = await fetch(`${baseUrl}/assets:mutate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        operations: [
          {
            create: {
              name: 'Extrait AirGEnergie — Types Climatisation',
              structuredSnippetAsset: {
                header: 'Types',
                values: ['Split mural', 'Multi-split', 'Clim gainable', 'Console basse', 'Cassette'],
              },
            },
          },
        ],
      }),
    });
    if (snCreate.ok) {
      const sj = await snCreate.json();
      const assetRes = sj.results?.[0]?.resourceName;
      if (assetRes) {
        const linkSn = await fetch(`${baseUrl}/campaignAssets:mutate`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            operations: [{ create: { campaign: campaignRes, asset: assetRes, fieldType: 'STRUCTURED_SNIPPET' } }],
          }),
        });
        if (linkSn.ok) report.structuredSnippetAttached = true;
        else report.warnings.push(`Lien Extrait : ${(await linkSn.text()).slice(0, 250)}`);
      }
    } else {
      report.warnings.push(`Extrait Types : ${(await snCreate.text()).slice(0, 250)}`);
    }
  } else {
    report.structuredSnippetAttached = true;
  }

  // C4. Ajout en place du 15e titre RSA "Tarif Entretien Clim 156 €" sur l'annonce active (conserve tout l'historique !)
  const activeAd = rsaSearch.results[0]?.adGroupAd?.ad;
  const adResName = activeAd?.resourceName || (activeAd?.id ? `customers/${auth.customerId}/ads/${activeAd.id}` : null);
  const curHeadlines: Array<{ text: string; pinnedField?: string }> = activeAd?.responsiveSearchAd?.headlines || [];
  const curDescs: Array<{ text: string; pinnedField?: string }> = activeAd?.responsiveSearchAd?.descriptions || [];
  const NEW_H15 = 'Tarif Entretien Clim 156 €';

  if (adResName && curHeadlines.length > 0 && curHeadlines.length < 15) {
    const alreadyHasH15 = curHeadlines.some((h) => h.text.trim().toLowerCase() === NEW_H15.toLowerCase());
    if (!alreadyHasH15) {
      const cleanedHeadlines = [
        ...curHeadlines.map((h) => ({
          text: h.text,
          ...(h.pinnedField ? { pinnedField: h.pinnedField } : {}),
        })),
        { text: NEW_H15 },
      ];
      const cleanedDescs = curDescs.map((d) => ({
        text: d.text,
        ...(d.pinnedField ? { pinnedField: d.pinnedField } : {}),
      }));

      const adMutRes = await fetch(`${baseUrl}/ads:mutate`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          operations: [
            {
              update: {
                resourceName: adResName,
                responsiveSearchAd: {
                  headlines: cleanedHeadlines,
                  descriptions: cleanedDescs,
                },
              },
              updateMask: 'responsive_search_ad.headlines,responsive_search_ad.descriptions',
            },
          ],
        }),
      });
      if (adMutRes.ok) {
        report.rsaHeadline15Added = true;
      } else {
        report.warnings.push(`15e Titre RSA : ${(await adMutRes.text()).slice(0, 300)}`);
      }
    } else {
      report.rsaHeadline15Added = true;
    }
  } else if (curHeadlines.some((h) => h.text.trim().toLowerCase() === NEW_H15.toLowerCase())) {
    report.rsaHeadline15Added = true;
  }

  await db.from('am_audit_logs').insert({
    actor_email: 'gmaroann@gmail.com',
    action_type: 'OPTIMIZE_ENTRETIEN_KEYWORDS_NEGATIVES_ASSETS',
    target_entity: 'google_ads_campaign',
    target_id: campaignId,
    details: report,
  });

  await runLiveGoogleAdsDeepAudit(db, auth);

  return { ok: true, report };
}

export async function buildAndPushPausedDevisCampaignV1(db: SupabaseClient) {
  const auth = await resolveGoogleAdsReadOnlyAuth(db);
  if (!auth) {
    return { ok: false, error: 'OAuth Google Ads indisponible' };
  }

  const baseUrl = `https://googleads.googleapis.com/v26/customers/${auth.customerId}`;
  const headers = {
    Authorization: `Bearer ${auth.accessToken}`,
    'Content-Type': 'application/json',
    'x-goog-user-project': auth.projectId,
  };

  // Garde-fou anti-doublon : vérifier qu'aucune campagne Devis Installation n'a déjà été poussée
  const existingCamps = await gaqlSearchSafe(
    auth,
    `
      SELECT campaign.id, campaign.resource_name, campaign.name, campaign.status
      FROM campaign
      WHERE campaign.status != 'REMOVED'
        AND campaign.advertising_channel_type = 'SEARCH'
    `
  );
  const alreadyCreated = existingCamps.results.find((r) =>
    String(r.campaign?.name || '').includes('Installation Clim & Gainable (RDV Devis)')
  );
  if (alreadyCreated?.campaign?.resourceName) {
    return {
      ok: true,
      alreadyExisted: true,
      campaignResourceName: String(alreadyCreated.campaign.resourceName),
    };
  }

  const normalizeCity = (city: string) =>
    city
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[-']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const cityNamesClean = ADS_ENTRETIEN_CITIES_22.map((c) => normalizeCity(c.label)).filter(Boolean);

  // Mots-clés Groupe 1 : Climatisation Gainable & Airzone (CPC max 1,80 €)
  const ag1RawKws = Array.from(
    new Set([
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
      'installation gainable airzone',
      'climatisation gainable maison',
      'climatisation gainable reversible',
      'climatisation gainable 13',
      ...cityNamesClean.flatMap((c) => [`climatisation gainable ${c}`, `installation climatisation gainable ${c}`]),
    ])
  );

  // Mots-clés Groupe 2 : Installation Clim Réversible, Split & Multi-Split (CPC max 1,75 €)
  const ag2RawKws = Array.from(
    new Set([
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
      'installation climatisation 13',
      'installateur climatisation 13',
      ...cityNamesClean.flatMap((c) => [
        `installation climatisation ${c}`,
        `installation climatisation reversible ${c}`,
        `installateur climatisation ${c}`,
      ]),
    ])
  );

  const ag1Headlines = [
    'Climatisation Gainable (13)',
    'Installation Clim Gainable',
    'Clim {LOCATION(City):Bouches-du-Rhône}',
    'Spécialiste Gainable Airzone',
    'Clim Invisible Sous Plafond',
    'Étude & Devis Clim Gratuit',
    'Dimensionnement sur Place',
    'Réservez Votre Créneau RDV',
    'Expert Vérifié Gainable.fr',
    'Plus de 200 Avis 5 Étoiles',
    'Maison, Villa & Locaux Pros',
    'Daikin, Mitsubishi, Atlantic',
    'Garantie Décennale Incluse',
    'Température Pièce par Pièce',
    'Artisan Frigoriste Miramas',
  ];

  const ag1Descriptions = [
    'Spécialiste climatisation gainable invisible & régulation Airzone pièce par pièce.',
    'Choisissez votre créneau en ligne : visite technique, bilan thermique & devis gratuits.',
    'Expert Vérifié Gainable.fr et plus de 200 avis Google 5 étoiles. Zéro sous-traitance.',
    'Pose soignée Daikin, Mitsubishi, Atlantic en combles ou faux-plafond. Décennale incluse.',
  ];

  const ag2Headlines = [
    'Installation Clim Réversible',
    'Installateur Climatisation',
    'Clim {LOCATION(City):Bouches-du-Rhône}',
    'Étude & Devis Gratuit RDV',
    'Mono-Split, Multi & Gainable',
    'Maison, Appartement & Pro',
    'Réservez Votre Créneau RDV',
    'Expert Vérifié Gainable.fr',
    'Plus de 200 Avis 5 Étoiles',
    'Chauffage & Froid Silencieux',
    'Daikin, Mitsubishi, Atlantic',
    'Garantie Décennale Incluse',
    'Dimensionnement sur Place',
    'Artisan Frigoriste Certifié',
    'Devis Clair Sous 24 à 48h',
  ];

  const ag2Descriptions = [
    'Installation de climatisation réversible : Split, Multi-Split, Gainable & Console.',
    'Configurez votre bien (Maison, Appart, Société) et réservez votre RDV devis gratuit.',
    'Expert Vérifié Gainable.fr et plus de 200 avis Google 5 étoiles. Pose propre garantie.',
    'Équipements Daikin, Mitsubishi, Atlantic avec garantie décennale. Créneau en direct.',
  ];

  const campaignNegatives = Array.from(
    new Set([
      ...ADS_EXCLUDED_CITY_KEYWORDS,
      'carpentras',
      // Anti-cannibalisation avec la campagne Entretien 156 € et hors-promotion dépannage
      'entretien',
      'nettoyage',
      'desinfection',
      'désinfection',
      'depannage',
      'dépannage',
      'reparation',
      'réparation',
      'reparateur',
      'réparateur',
      'panne',
      'fuite',
      'recharge',
      'recharger',
      // Hors-cible RGE / aides / clims mobiles / auto / bricolage / emploi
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
      'sans groupe exterieur',
      'voiture',
      'automobile',
      'norauto',
      'feu vert',
      'midas',
      'recharge gaz auto',
      'leroy merlin',
      'castorama',
      'bricoman',
      'manomano',
      'brico depot',
      'weldom',
      'leboncoin',
      'occasion',
      'location',
      'soi même',
      'faire soi meme',
      'tutoriel',
      'youtube',
      'comment installer',
      'comment poser',
      'notice pdf',
      'pdf',
      'emploi',
      'recrutement',
      'salaire',
      'formation',
      'stage',
      'alternance',
    ])
  );

  const landingUrl = 'https://www.airgenergie.fr/devis-installation-climatisation';
  const budgetTempRes = `customers/${auth.customerId}/campaignBudgets/-1`;
  const campaignTempRes = `customers/${auth.customerId}/campaigns/-2`;
  const ag1TempRes = `customers/${auth.customerId}/adGroups/-3`;
  const ag2TempRes = `customers/${auth.customerId}/adGroups/-4`;
  const suffix = Date.now().toString().slice(-4);
  const campaignFinalName = `[SEARCH-13] Installation Clim & Gainable (RDV Devis) — 2027 #${suffix}`;

  const mutateOperations: GaqlRow[] = [
    // 1. Budget 15,00 € / jour (inactif tant que la campagne est PAUSED)
    {
      campaignBudgetOperation: {
        create: {
          resourceName: budgetTempRes,
          name: `Budget Devis Installation Clim 13 #${suffix}`,
          amountMicros: '15000000',
          deliveryMethod: 'STANDARD',
        },
      },
    },
    // 2. Campagne STRICTEMENT VERROUILLÉE EN PAUSE (OFF — 0,00 € dépensé)
    {
      campaignOperation: {
        create: {
          resourceName: campaignTempRes,
          name: campaignFinalName,
          status: 'PAUSED', // VERROU SERVEUR ABSOLU : CAMPAGNE OFF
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
          manualCpc: {
            enhancedCpcEnabled: false,
          },
        },
      },
    },
    // 3. Groupe d'annonces 1 : Climatisation Gainable & Airzone (CPC max maîtrisé : 1,80 €)
    {
      adGroupOperation: {
        create: {
          resourceName: ag1TempRes,
          name: 'AG1 — Climatisation Gainable & Airzone',
          campaign: campaignTempRes,
          status: 'ENABLED',
          type: 'SEARCH_STANDARD',
          cpcBidMicros: '1800000',
        },
      },
    },
    // 4. Groupe d'annonces 2 : Installation Clim Réversible & Split (CPC max maîtrisé : 1,75 €)
    {
      adGroupOperation: {
        create: {
          resourceName: ag2TempRes,
          name: 'AG2 — Installation Clim Réversible & Split',
          campaign: campaignTempRes,
          status: 'ENABLED',
          type: 'SEARCH_STANDARD',
          cpcBidMicros: '1750000',
        },
      },
    },
    // 5. Annonce RSA Groupe 1 (15 titres + 4 descriptions 100 % Gainable & Airzone)
    {
      adGroupAdOperation: {
        create: {
          adGroup: ag1TempRes,
          status: 'ENABLED',
          ad: {
            finalUrls: [landingUrl],
            responsiveSearchAd: {
              headlines: ag1Headlines.map((text) => ({ text })),
              descriptions: ag1Descriptions.map((text) => ({ text })),
            },
          },
        },
      },
    },
    // 6. Annonce RSA Groupe 2 (15 titres + 4 descriptions Clim Réversible / Split)
    {
      adGroupAdOperation: {
        create: {
          adGroup: ag2TempRes,
          status: 'ENABLED',
          ad: {
            finalUrls: [landingUrl],
            responsiveSearchAd: {
              headlines: ag2Headlines.map((text) => ({ text })),
              descriptions: ag2Descriptions.map((text) => ({ text })),
            },
          },
        },
      },
    },
    // 7. Mots-clés Groupe 1 (Exact + Phrase)
    ...ag1RawKws.flatMap((kw) => [
      {
        adGroupCriterionOperation: {
          create: {
            adGroup: ag1TempRes,
            status: 'ENABLED',
            keyword: { text: kw, matchType: 'EXACT' },
          },
        },
      },
      {
        adGroupCriterionOperation: {
          create: {
            adGroup: ag1TempRes,
            status: 'ENABLED',
            keyword: { text: kw, matchType: 'PHRASE' },
          },
        },
      },
    ]),
    // 8. Mots-clés Groupe 2 (Exact + Phrase)
    ...ag2RawKws.flatMap((kw) => [
      {
        adGroupCriterionOperation: {
          create: {
            adGroup: ag2TempRes,
            status: 'ENABLED',
            keyword: { text: kw, matchType: 'EXACT' },
          },
        },
      },
      {
        adGroupCriterionOperation: {
          create: {
            adGroup: ag2TempRes,
            status: 'ENABLED',
            keyword: { text: kw, matchType: 'PHRASE' },
          },
        },
      },
    ]),
    // 9. Verrou anti-cannibalisation interne sur le Groupe 2 ("gainable" et "airzone" routés à 100 % vers AG1)
    ...['gainable', 'airzone'].map((negKw) => ({
      adGroupCriterionOperation: {
        create: {
          adGroup: ag2TempRes,
          negative: true,
          keyword: { text: negKw, matchType: 'PHRASE' },
        },
      },
    })),
    // 10. Exclusions négatives niveau campagne (villes hors zone + entretien/dépannage + RGE/bricolage/clim mobile)
    ...campaignNegatives.map((neg) => ({
      campaignCriterionOperation: {
        create: {
          campaign: campaignTempRes,
          negative: true,
          keyword: { text: neg, matchType: 'PHRASE' },
        },
      },
    })),
    // 11. Ciblage géographique positif : exactement les 22 zones de Miramas à Cabriès
    ...ADS_INCLUDED_GEO_CONSTANTS_22.map((geoRes) => ({
      campaignCriterionOperation: {
        create: {
          campaign: campaignTempRes,
          negative: false,
          location: { geoTargetConstant: geoRes },
        },
      },
    })),
    // 12. Exclusions géographiques strictes : Marseille, Martigues, Fos-sur-Mer, Port-de-Bouc, Vitrolles, Berre-l'Étang
    ...ADS_EXCLUDED_GEO_CONSTANTS.map((exclRes) => ({
      campaignCriterionOperation: {
        create: {
          campaign: campaignTempRes,
          negative: true,
          location: { geoTargetConstant: exclRes },
        },
      },
    })),
    // 13. Langue : Français
    {
      campaignCriterionOperation: {
        create: {
          campaign: campaignTempRes,
          language: { languageConstant: 'languageConstants/1002' },
        },
      },
    },
  ];

  const batchRes = await fetch(`${baseUrl}/googleAds:mutate`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ mutateOperations }),
  });

  if (!batchRes.ok) {
    const errText = (await batchRes.text()).slice(0, 600);
    await db.from('am_audit_logs').insert({
      actor_email: 'gmaroann@gmail.com',
      action_type: 'CREATE_PAUSED_DEVIS_CAMPAIGN_ERROR',
      target_entity: 'google_ads_campaign',
      target_id: null,
      details: { error: errText },
    });
    return { ok: false, error: errText };
  }

  const batchJson = await batchRes.json();
  const campaignResourceName: string =
    batchJson.mutateOperationResponses?.[1]?.campaignResult?.resourceName || '';

  const assetWarnings: string[] = [];
  let attachedCall = false;
  let attachedCallouts = 0;
  let attachedSnippet = false;
  let attachedSitelinks = 0;
  let attachedImages = 0;

  if (campaignResourceName) {
    // Double sécurité serveur : re-forcer status = PAUSED immédiatement
    await fetch(`${baseUrl}/campaigns:mutate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        operations: [
          {
            update: { resourceName: campaignResourceName, status: 'PAUSED' },
            updateMask: 'status',
          },
        ],
      }),
    }).catch(() => {});

    // A. Extension d'appel 04 13 41 49 01
    try {
      const cRes = await fetch(`${baseUrl}/assets:mutate`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          operations: [
            {
              create: {
                name: `Devis Clim Appel Direct 0413414901 #${suffix}`,
                callAsset: { countryCode: 'FR', phoneNumber: '04 13 41 49 01' },
              },
            },
          ],
        }),
      });
      if (cRes.ok) {
        const aRes = (await cRes.json()).results?.[0]?.resourceName;
        if (aRes) {
          const lRes = await fetch(`${baseUrl}/campaignAssets:mutate`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [{ create: { campaign: campaignResourceName, asset: aRes, fieldType: 'CALL' } }],
            }),
          });
          if (lRes.ok) attachedCall = true;
          else assetWarnings.push(`Lien Call: ${(await lRes.text()).slice(0, 200)}`);
        }
      } else {
        assetWarnings.push(`Call: ${(await cRes.text()).slice(0, 200)}`);
      }
    } catch {}

    // B. 6 Accroches dédiées Installation
    const devisCallouts = [
      'Étude & Devis Gratuits',
      'Expert Vérifié Gainable',
      'Garantie Décennale',
      'Plus de 200 Avis Google',
      'Agenda RDV en Direct',
      'Zéro Sous-Traitance',
    ];
    for (const co of devisCallouts) {
      try {
        const coRes = await fetch(`${baseUrl}/assets:mutate`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            operations: [{ create: { name: `Devis Accroche — ${co} #${suffix}`, calloutAsset: { calloutText: co } } }],
          }),
        });
        if (coRes.ok) {
          const aRes = (await coRes.json()).results?.[0]?.resourceName;
          if (aRes) {
            const lRes = await fetch(`${baseUrl}/campaignAssets:mutate`, {
              method: 'POST',
              headers,
              body: JSON.stringify({
                operations: [{ create: { campaign: campaignResourceName, asset: aRes, fieldType: 'CALLOUT' } }],
              }),
            });
            if (lRes.ok) attachedCallouts++;
          }
        }
      } catch {}
    }

    // C. Extrait de site (Types)
    try {
      const snRes = await fetch(`${baseUrl}/assets:mutate`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          operations: [
            {
              create: {
                name: `Devis Extrait Types Clim #${suffix}`,
                structuredSnippetAsset: {
                  header: 'Types',
                  values: [
                    'Clim Gainable Airzone',
                    'Multi-Split Réversible',
                    'Mono-Split Mural',
                    'Console Basse',
                    'Cassette / DRV Pro',
                  ],
                },
              },
            },
          ],
        }),
      });
      if (snRes.ok) {
        const aRes = (await snRes.json()).results?.[0]?.resourceName;
        if (aRes) {
          const lRes = await fetch(`${baseUrl}/campaignAssets:mutate`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              operations: [
                { create: { campaign: campaignResourceName, asset: aRes, fieldType: 'STRUCTURED_SNIPPET' } },
              ],
            }),
          });
          if (lRes.ok) attachedSnippet = true;
        }
      } else {
        assetWarnings.push(`Snippet: ${(await snRes.text()).slice(0, 200)}`);
      }
    } catch {}

    // D. 4 Liens annexes dédiés Installation
    const devisSitelinks = [
      {
        linkText: 'Choisir Mon Créneau RDV',
        description1: 'Agenda en direct Lun–Sam.',
        description2: 'Visite & devis 100 % gratuits.',
        url: `${landingUrl}#configurateur`,
      },
      {
        linkText: 'Clim Gainable & Airzone',
        description1: '100 % invisible sous plafond.',
        description2: 'Température pièce par pièce.',
        url: `${landingUrl}#gainable`,
      },
      {
        linkText: 'Maison, Appart & Société',
        description1: 'Configurateur rapide 3 clics.',
        description2: 'Dimensionnement sur place.',
        url: `${landingUrl}#projet`,
      },
      {
        linkText: 'Plus de 200 Avis 5/5',
        description1: 'Note 5,0/5 clients vérifiés.',
        description2: 'Artisan local à Miramas (13).',
        url: `${landingUrl}#avis-google`,
      },
    ];
    for (const sl of devisSitelinks) {
      try {
        const slRes = await fetch(`${baseUrl}/assets:mutate`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            operations: [
              {
                create: {
                  name: `Devis Sitelink — ${sl.linkText} #${suffix}`,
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
        });
        if (slRes.ok) {
          const aRes = (await slRes.json()).results?.[0]?.resourceName;
          if (aRes) {
            const lRes = await fetch(`${baseUrl}/campaignAssets:mutate`, {
              method: 'POST',
              headers,
              body: JSON.stringify({
                operations: [{ create: { campaign: campaignResourceName, asset: aRes, fieldType: 'SITELINK' } }],
              }),
            });
            if (lRes.ok) attachedSitelinks++;
          }
        } else {
          assetWarnings.push(`Sitelink ${sl.linkText}: ${(await slRes.text()).slice(0, 200)}`);
        }
      } catch {}
    }

    // E. 3 Photos carrées 600x600 d'installations réelles Air G Énergie
    const installImages = [
      { file: 'install-gainable-1.jpg', name: `Air G Energie — Installation Gainable Salon #${suffix}` },
      { file: 'install-split-daikin-2.jpg', name: `Air G Energie — Installation Split Daikin #${suffix}` },
      { file: 'install-outdoor-daikin-3.jpg', name: `Air G Energie — Groupes Exterieurs Daikin #${suffix}` },
    ];
    for (const img of installImages) {
      try {
        let imgBuffer: Buffer | null = null;
        const localPath = path.join(process.cwd(), 'public', 'images', 'ads', img.file);
        if (fs.existsSync(localPath)) {
          imgBuffer = fs.readFileSync(localPath);
        } else {
          const r = await fetch(`https://www.airgenergie.fr/images/ads/${img.file}`);
          if (r.ok) imgBuffer = Buffer.from(await r.arrayBuffer());
        }
        if (!imgBuffer) continue;

        const imRes = await fetch(`${baseUrl}/assets:mutate`, {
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
        });
        if (imRes.ok) {
          const aRes = (await imRes.json()).results?.[0]?.resourceName;
          if (aRes) {
            const lRes = await fetch(`${baseUrl}/campaignAssets:mutate`, {
              method: 'POST',
              headers,
              body: JSON.stringify({
                operations: [{ create: { campaign: campaignResourceName, asset: aRes, fieldType: 'AD_IMAGE' } }],
              }),
            });
            if (lRes.ok) attachedImages++;
          }
        } else {
          assetWarnings.push(`Image ${img.file}: ${(await imRes.text()).slice(0, 200)}`);
        }
      } catch {}
    }
  }

  // Synchroniser la ligne am_ads_proposals (service_id = 'devis')
  await db
    .from('am_ads_proposals')
    .update({
      campaign_name: campaignFinalName,
      daily_budget_eur: 15.0,
      monthly_budget_cap_eur: 456.0,
      max_cpc_eur: 1.8,
      ad_groups_json: [
        { name: 'AG1 — Climatisation Gainable & Airzone', defaultMaxCpcEur: 1.8, status: 'PAUSED' },
        { name: 'AG2 — Installation Clim Réversible & Split', defaultMaxCpcEur: 1.75, status: 'PAUSED' },
      ],
      rsa_ads_json: [
        { headlines: ag1Headlines, descriptions: ag1Descriptions, finalUrl: landingUrl },
        { headlines: ag2Headlines, descriptions: ag2Descriptions, finalUrl: landingUrl },
      ],
      negative_keywords: campaignNegatives,
      google_ads_campaign_id: campaignResourceName,
      api_status: 'PUSHED_TO_ADS_PAUSED',
      approved_by: 'gmaroann@gmail.com',
      approved_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('service_id', 'devis');

  const summary = {
    campaignName: campaignFinalName,
    campaignResourceName,
    status: 'PAUSED',
    dailyBudgetEur: 15.0,
    ag1MaxCpcEur: 1.8,
    ag2MaxCpcEur: 1.75,
    ag1KeywordsCount: ag1RawKws.length * 2,
    ag2KeywordsCount: ag2RawKws.length * 2,
    campaignNegativesCount: campaignNegatives.length,
    includedGeoCount: ADS_INCLUDED_GEO_CONSTANTS_22.length,
    excludedGeoCount: ADS_EXCLUDED_GEO_CONSTANTS.length,
    attachedCall,
    attachedCallouts,
    attachedSnippet,
    attachedSitelinks,
    attachedImages,
    assetWarnings,
  };

  await db.from('am_audit_logs').insert({
    actor_email: 'gmaroann@gmail.com',
    action_type: 'CREATE_PAUSED_DEVIS_CAMPAIGN_V1',
    target_entity: 'google_ads_campaign',
    target_id: campaignResourceName,
    details: summary,
  });

  await runLiveGoogleAdsDeepAudit(db, auth);

  return { ok: true, summary };
}
