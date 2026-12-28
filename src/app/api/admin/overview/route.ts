import { NextRequest, NextResponse } from 'next/server';
import { hasConfiguredResendKey } from '@/lib/email';
import { applyRefreshedAdminCookies, verifyAdminRequest } from '@/lib/admin-auth';
import { computeInterventionProfitability } from '@/lib/acquisition-math';
import {
  classifyContactLead,
  deduplicateHistoricalBookings,
  filterGenuineUnpaidBookings,
} from '@/lib/booking-cleaners';

export async function GET(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  const sp = request.nextUrl.searchParams;
  const now = new Date();
  const defaultFrom = `${now.getFullYear()}-01-01`;
  const defaultTo = `${now.getFullYear()}-12-31`;

  const from = sp.get('from') || defaultFrom;
  const to = sp.get('to') || defaultTo;
  const filterService = sp.get('serviceId') || 'all';
  const filterChannel = sp.get('channel') || 'all';
  const filterCity = sp.get('city') || 'all';
  const filterCampaign = sp.get('campaign') || 'all';

  // Calcul de la période précédente de même durée pour comparaison N-1
  const fromMs = new Date(`${from}T00:00:00Z`).getTime();
  const toMs = new Date(`${to}T23:59:59Z`).getTime();
  const spanMs = Math.max(86400000, toMs - fromMs);
  const prevFrom = new Date(fromMs - spanMs).toISOString().slice(0, 10);
  const prevTo = new Date(fromMs - 1000).toISOString().slice(0, 10);

  const [
    settingsRes,
    goalsRes,
    costsRes,
    bookingsRes,
    adsMetricsRes,
    funnelRes,
    oauthRes,
    leadsRes,
  ] = await Promise.all([
    ctx.db.from('am_settings').select('*').eq('id', 1).single(),
    ctx.db.from('am_monthly_goals').select('*').order('month_key', { ascending: true }),
    ctx.db.from('am_service_costs').select('*').order('catalog_price_ttc', { ascending: false }),
    ctx.db.from('am_bookings').select('*').order('booked_at', { ascending: false }),
    ctx.db.from('am_ads_metrics_daily').select('*').gte('metric_date', prevFrom).lte('metric_date', to),
    ctx.db.from('am_funnel_events').select('step_number, step_name, service_id, acquisition_channel, created_at').gte('created_at', `${from}T00:00:00Z`).lte('created_at', `${to}T23:59:59Z`),
    ctx.db.from('am_oauth_connections').select('provider, account_identifier, status, last_synced_at'),
    ctx.db.from('leads').select('id, created_at, full_name, email, phone, city, service_type, message, status').order('created_at', { ascending: false }).limit(60),
  ]);

  const settings = settingsRes.data || {
    default_hourly_labor_cost_eur: 45,
    default_fuel_cost_per_km_eur: 0.32,
    ads_global_budget_cap_eur: 2000,
    ads_monthly_budget_cap_eur: 500,
    ads_daily_budget_cap_eur: 25,
    ads_kill_switch: false,
    ai_governance_level: 2,
    automations_enabled: false,
  };

  const goals = goalsRes.data || [];
  const serviceCosts = costsRes.data || [];
  const costMap = new Map<string, (typeof serviceCosts)[number]>();
  for (const c of serviceCosts) costMap.set(c.service_id, c);

  const allBookings = deduplicateHistoricalBookings(bookingsRes.data || []);
  const allAds = adsMetricsRes.data || [];

  const matchesFilters = (b: Record<string, unknown>) => {
    if (filterService !== 'all' && b.service_id !== filterService) return false;
    if (filterChannel !== 'all' && b.acquisition_channel !== filterChannel) return false;
    if (filterCity !== 'all' && String(b.client_city || '').toLowerCase() !== filterCity.toLowerCase()) return false;
    if (filterCampaign !== 'all' && (b.utm_campaign || '') !== filterCampaign) return false;
    return true;
  };

  const inDateRange = (isoOrDate: string, start: string, end: string) => {
    const d = (isoOrDate || '').slice(0, 10);
    return d >= start && d <= end;
  };

  const currentBookings = allBookings.filter(
    (b) => inDateRange(b.booked_at || b.created_at, from, to) && matchesFilters(b)
  );
  const previousBookings = allBookings.filter(
    (b) => inDateRange(b.booked_at || b.created_at, prevFrom, prevTo) && matchesFilters(b)
  );

  const currentAds = allAds.filter(
    (m) =>
      m.metric_date >= from &&
      m.metric_date <= to &&
      (filterService === 'all' || m.service_id === filterService) &&
      (filterCampaign === 'all' || m.campaign_name === filterCampaign)
  );
  const previousAds = allAds.filter(
    (m) =>
      m.metric_date >= prevFrom &&
      m.metric_date <= prevTo &&
      (filterService === 'all' || m.service_id === filterService)
  );

  const computePeriodKpis = (bookings: typeof allBookings, adsRows: typeof allAds) => {
    const round2 = (n: number) => Math.round(n * 100) / 100;
    const paidBookings = bookings.filter((b) =>
      ['paid', 'partially_refunded'].includes(b.payment_status)
    );

    const grossTTC = round2(
      bookings.reduce((acc, b) => acc + Number(b.amount_paid_ttc || 0), 0)
    );
    const refundedTTC = round2(
      bookings.reduce((acc, b) => acc + Number(b.amount_refunded_ttc || 0), 0)
    );
    const revenueTTC = round2(Math.max(0, grossTTC - refundedTTC));
    const revenueHT = round2(
      paidBookings.reduce((acc, b) => acc + Number(b.amount_ht || 0), 0)
    );
    const stripeFeesEur = round2(
      bookings.reduce((acc, b) => acc + Number(b.stripe_fee_eur || 0), 0)
    );
    const netCollectedEur = round2(
      bookings.reduce((acc, b) => acc + Number(b.amount_net_collected_eur || 0), 0)
    );

    const paidBookingsCount = paidBookings.length;
    const avgBasketTTC = paidBookingsCount > 0 ? round2(revenueTTC / paidBookingsCount) : 0;

    const adSpendEur = round2(adsRows.reduce((a, r) => a + Number(r.cost_eur || 0), 0));
    const impressions = adsRows.reduce((a, r) => a + Number(r.impressions || 0), 0);
    const clicks = adsRows.reduce((a, r) => a + Number(r.clicks || 0), 0);
    const cpcEur = clicks > 0 ? round2(adSpendEur / clicks) : 0;
    const ctrPct = impressions > 0 ? round2((clicks / impressions) * 100) : 0;

    // CPA & ROAS Google Ads calculés STRICTEMENT sur les réservations payées issues de google_ads (jamais sur le CA organique !)
    const adsPaidBookings = paidBookings.filter(
      (b) => b.acquisition_channel === 'google_ads' || Boolean(b.gclid)
    );
    const adsPaidCount = adsPaidBookings.length;
    const adsRevenueTTC = round2(
      adsPaidBookings.reduce(
        (acc, b) => acc + Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0)),
        0
      )
    );
    const organicPaidCount = Math.max(0, paidBookingsCount - adsPaidCount);
    const organicRevenueTTC = round2(Math.max(0, revenueTTC - adsRevenueTTC));
    const costPerPaidBookingEur = adsPaidCount > 0 && adSpendEur > 0 ? round2(adSpendEur / adsPaidCount) : 0;

    const genuineUnpaidInPeriod = filterGenuineUnpaidBookings(bookings);
    const effectiveAttemptsCount = paidBookingsCount + genuineUnpaidInPeriod.length;
    const checkoutCompletionPct =
      effectiveAttemptsCount > 0 ? round2((paidBookingsCount / effectiveAttemptsCount) * 100) : 0;
    const conversionRatePct =
      filterChannel === 'google_ads' && clicks > 0
        ? round2((adsPaidCount / clicks) * 100)
        : checkoutCompletionPct;
    const roas = adSpendEur > 0 ? round2(adsRevenueTTC / adSpendEur) : null;

    // Rentabilité réelle intervention par intervention (aucun tarif fixe : utilise le montant réellement payé)
    let totalInterventionHours = 0;
    let totalMobilizedHours = 0;
    let totalGrossMarginBeforeAdsEur = 0;

    for (const b of paidBookings) {
      const profile = costMap.get(b.service_id);
      const netPaid = Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0));
      const durationOnSite = Number(b.duration_mins || profile?.default_duration_mins || 45);
      const travelMins = Number(b.travel_mins || profile?.default_travel_mins || 30);
      totalInterventionHours += durationOnSite / 60;

      const prof = computeInterventionProfitability({
        amountNetTTC: netPaid,
        tvaRatePct: Number(b.tva_rate || profile?.tva_rate || 20),
        stripeFeeEur: Number(b.stripe_fee_eur || 0),
        durationOnSiteMins: durationOnSite,
        travelMins,
        distanceOneWayKm: Number(b.distance_km || 12),
        hourlyLaborCostEur: Number(profile?.hourly_labor_cost_eur || settings.default_hourly_labor_cost_eur || 45),
        fuelCostPerKmEur: Number(settings.default_fuel_cost_per_km_eur || 0.32),
        consumablesCostEur: Number(profile?.consumables_cost_eur ?? 8),
        otherChargesEur: Number(profile?.other_charges_eur ?? 0),
        adCostAllocatedEur: 0,
      });

      totalMobilizedHours += prof.totalHoursMobilized;
      totalGrossMarginBeforeAdsEur += prof.grossMarginBeforeAdsEur;
    }

    const estimatedNetProfitEur = round2(totalGrossMarginBeforeAdsEur - adSpendEur);
    const interventionHours = round2(totalInterventionHours);
    const mobilizedHours = round2(totalMobilizedHours);
    const revenueTTCPerInterventionHour = interventionHours > 0 ? round2(revenueTTC / interventionHours) : 0;
    const revenueHTPerMobilizedHour = mobilizedHours > 0 ? round2(revenueHT / mobilizedHours) : 0;

    return {
      revenueTTC,
      revenueHT,
      grossTTC,
      refundedTTC,
      stripeFeesEur,
      netCollectedEur,
      totalBookingsCount: effectiveAttemptsCount,
      paidBookingsCount,
      abandonedCheckoutsCount: genuineUnpaidInPeriod.length,
      avgBasketTTC,
      adSpendEur,
      adsPaidCount,
      adsRevenueTTC,
      organicPaidCount,
      organicRevenueTTC,
      impressions,
      clicks,
      cpcEur,
      ctrPct,
      costPerPaidBookingEur,
      conversionRatePct,
      checkoutCompletionPct,
      roas,
      estimatedNetProfitEur,
      interventionHours,
      mobilizedHours,
      revenueTTCPerInterventionHour,
      revenueHTPerMobilizedHour,
    };
  };

  const currentKpis = computePeriodKpis(currentBookings, currentAds);
  const previousKpis = computePeriodKpis(previousBookings, previousAds);

  // Objectif mensuel applicable à la période sélectionnée
  const selectedMonths = goals.filter((g) => g.month_key >= from.slice(0, 7) && g.month_key <= to.slice(0, 7));
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const activeGoalObj = goals.find((g) => g.month_key === to.slice(0, 7)) || goals.find((g) => g.month_key === currentMonthKey);
  const periodTargetTTC =
    selectedMonths.length > 0
      ? selectedMonths.reduce((a, g) => a + Number(g.revenue_target_ttc || 0), 0)
      : Number(activeGoalObj?.revenue_target_ttc || 5000);

  const goalAchievementPct =
    periodTargetTTC > 0 ? Math.round((currentKpis.revenueTTC / periodTargetTTC) * 1000) / 10 : 0;

  // Prévision de chiffre d'affaires fin de mois (basée sur le mois en cours)
  const daysInCurrMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const dayOfMonth = Math.max(1, now.getDate());
  const thisMonthPaidBookings = allBookings.filter(
    (b) =>
      (b.booked_at || '').slice(0, 7) === currentMonthKey &&
      ['paid', 'partially_refunded'].includes(b.payment_status)
  );
  const thisMonthRealTTC = thisMonthPaidBookings.reduce(
    (a, b) => a + Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0)),
    0
  );
  const forecastEndOfMonthTTC = Math.round((thisMonthRealTTC / dayOfMonth) * daysInCurrMonth * 100) / 100;

  // Agrégations pour filtres & graphiques (par prestation, par commune, par source, par mois)
  const byServiceMap: Record<string, { serviceId: string; name: string; count: number; paidCount: number; revenueTTC: number }> = {};
  const byChannelMap: Record<string, { channel: string; total: number; paid: number; revenueTTC: number }> = {};
  const byCityMap: Record<string, { city: string; paid: number; revenueTTC: number }> = {};
  const byMonthMap: Record<string, { month: string; paid: number; abandoned: number; revenueTTC: number }> = {};

  for (const b of currentBookings) {
    const netTtc = ['paid', 'partially_refunded'].includes(b.payment_status)
      ? Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0))
      : 0;
    const isPaid = ['paid', 'partially_refunded'].includes(b.payment_status);

    const sid = b.service_id || 'autre';
    if (!byServiceMap[sid]) {
      byServiceMap[sid] = { serviceId: sid, name: b.service_name || sid, count: 0, paidCount: 0, revenueTTC: 0 };
    }
    byServiceMap[sid].count++;
    if (isPaid) {
      byServiceMap[sid].paidCount++;
      byServiceMap[sid].revenueTTC = Math.round((byServiceMap[sid].revenueTTC + netTtc) * 100) / 100;
    }

    const ch = b.acquisition_channel || 'direct';
    if (!byChannelMap[ch]) byChannelMap[ch] = { channel: ch, total: 0, paid: 0, revenueTTC: 0 };
    byChannelMap[ch].total++;
    if (isPaid) {
      byChannelMap[ch].paid++;
      byChannelMap[ch].revenueTTC = Math.round((byChannelMap[ch].revenueTTC + netTtc) * 100) / 100;
    }

    const city = b.client_city || 'Non renseigné';
    if (!byCityMap[city]) byCityMap[city] = { city, paid: 0, revenueTTC: 0 };
    if (isPaid) {
      byCityMap[city].paid++;
      byCityMap[city].revenueTTC = Math.round((byCityMap[city].revenueTTC + netTtc) * 100) / 100;
    }

    const mKey = (b.booked_at || '').slice(0, 7);
    if (mKey) {
      if (!byMonthMap[mKey]) byMonthMap[mKey] = { month: mKey, paid: 0, abandoned: 0, revenueTTC: 0 };
      if (isPaid) {
        byMonthMap[mKey].paid++;
        byMonthMap[mKey].revenueTTC = Math.round((byMonthMap[mKey].revenueTTC + netTtc) * 100) / 100;
      } else {
        byMonthMap[mKey].abandoned++;
      }
    }
  }

  const citiesAvailable = Array.from(new Set(allBookings.map((b) => b.client_city).filter(Boolean))).sort();
  const campaignsAvailable = Array.from(new Set(allBookings.map((b) => b.utm_campaign).filter(Boolean))).sort();

  const funnelCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  for (const ev of funnelRes.data || []) {
    funnelCounts[ev.step_number] = (funnelCounts[ev.step_number] || 0) + 1;
  }
  // Enrich steps 5-9 with actual booking records if higher
  funnelCounts[5] = Math.max(funnelCounts[5], currentBookings.length);
  funnelCounts[6] = Math.max(funnelCounts[6], currentKpis.paidBookingsCount);
  funnelCounts[7] = Math.max(funnelCounts[7], currentKpis.paidBookingsCount);
  funnelCounts[8] = currentBookings.filter((b) => b.intervention_status === 'completed').length;
  funnelCounts[9] = currentBookings.filter((b) => b.payment_status === 'refunded' || b.intervention_status === 'cancelled').length;

  // Vrais paniers non payés récents (60 derniers jours) à rappeler, débarrassés des clients ayant payé peu après
  const sixtyDaysAgo = new Date(Date.now() - 60 * 86400 * 1000).toISOString().slice(0, 10);
  const recentGenuineUnpaid = filterGenuineUnpaidBookings(allBookings)
    .filter((b) => String(b.booked_at || '').slice(0, 10) >= sixtyDaysAgo && matchesFilters(b))
    .slice(0, 12)
    .map((b) => ({
      id: b.id,
      clientName: b.client_name || 'Client',
      clientPhone: b.client_phone || null,
      clientEmail: b.client_email || null,
      clientCity: b.client_city || null,
      clientPostalCode: b.client_postal_code || null,
      serviceName: b.service_name || b.service_id,
      composition: b.composition || null,
      amountQuotedTtc: Number(b.amount_quoted_ttc || 0),
      scheduledDate: b.scheduled_date || null,
      timeSlot: b.time_slot || null,
      bookedAt: b.booked_at,
      isFromAds: b.acquisition_channel === 'google_ads' || Boolean(b.gclid),
    }));

  // Vraies demandes de contact locales récentes (en filtrant spams robots aléatoires et hors zone Paris)
  const rawLeads = leadsRes.data || [];
  let spamFilteredCount = 0;
  const localContactLeads = rawLeads
    .filter((l) => {
      if (l.status === 'payé' || l.status === 'archived') return false;
      const cls = classifyContactLead(l);
      if (cls.isBotSpam || cls.isOutOfZone) {
        spamFilteredCount++;
        return false;
      }
      return String(l.created_at || '').slice(0, 10) >= sixtyDaysAgo;
    })
    .slice(0, 8)
    .map((l) => ({
      id: l.id,
      fullName: l.full_name,
      phone: l.phone || null,
      email: l.email || null,
      city: l.city || null,
      serviceType: l.service_type || null,
      message: l.message || null,
      status: l.status || 'new',
      createdAt: l.created_at,
    }));

  const response = NextResponse.json({
    filters: { from, to, prevFrom, prevTo, filterService, filterChannel, filterCity, filterCampaign },
    kpis: {
      ...currentKpis,
      periodTargetTTC,
      goalAchievementPct,
      thisMonthRealTTC: Math.round(thisMonthRealTTC * 100) / 100,
      forecastEndOfMonthTTC,
      isForecastEstimate: true,
    },
    previousKpis,
    actionableFollowUps: {
      unpaidBookings: recentGenuineUnpaid,
      localContactLeads,
      spamFilteredCount,
    },
    goals,
    settings,
    breakdownByService: Object.values(byServiceMap).sort((a, b) => b.revenueTTC - a.revenueTTC),
    breakdownByChannel: Object.values(byChannelMap).sort((a, b) => b.revenueTTC - a.revenueTTC),
    breakdownByCity: Object.values(byCityMap).filter((c) => c.paid > 0).sort((a, b) => b.revenueTTC - a.revenueTTC),
    breakdownByMonth: Object.values(byMonthMap).sort((a, b) => a.month.localeCompare(b.month)),
    funnelCounts,
    recentBookings: currentBookings,
    filterOptions: {
      services: serviceCosts.map((s) => ({ id: s.service_id, name: s.catalog_name, price: s.catalog_price_ttc })),
      cities: citiesAvailable,
      campaigns: campaignsAvailable,
    },
    integrations: {
      stripeLive: Boolean(process.env.STRIPE_SECRET_KEY?.startsWith('sk_live_')),
      googleCalendar: Boolean(process.env.GOOGLE_CALENDAR_ID || process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL),
      progbat: Boolean(process.env.PROGBAT_API_TOKEN),
      resend: await hasConfiguredResendKey(),
      openai: Boolean(process.env.OPENAI_API_KEY),
      oauthConnections: oauthRes.data || [],
    },
  });

  return applyRefreshedAdminCookies(response, ctx);
}
