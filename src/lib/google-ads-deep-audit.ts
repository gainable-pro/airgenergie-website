import type { SupabaseClient } from '@supabase/supabase-js';
import { decryptOAuthToken } from '@/lib/admin-auth';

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
