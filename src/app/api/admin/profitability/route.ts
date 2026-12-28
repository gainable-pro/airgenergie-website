import { NextRequest, NextResponse } from 'next/server';
import { applyRefreshedAdminCookies, logAdminAudit, verifyAdminRequest } from '@/lib/admin-auth';
import { computeInterventionProfitability } from '@/lib/acquisition-math';
import { deduplicateHistoricalBookings } from '@/lib/booking-cleaners';

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const [settingsRes, costsRes, bookingsRes, adsRes] = await Promise.all([
    ctx.db.from('am_settings').select('*').eq('id', 1).single(),
    ctx.db.from('am_service_costs').select('*').order('catalog_price_ttc', { ascending: false }),
    ctx.db.from('am_bookings').select('*').in('payment_status', ['paid', 'partially_refunded']),
    ctx.db.from('am_ads_metrics_daily').select('service_id, campaign_name, cost_eur'),
  ]);

  const settings = settingsRes.data || {
    default_hourly_labor_cost_eur: 45,
    default_fuel_cost_per_km_eur: 0.32,
  };
  const serviceCosts = costsRes.data || [];
  const paidBookings = deduplicateHistoricalBookings(bookingsRes.data || []);
  const adsRows = adsRes.data || [];

  // Dépense Ads réelle par service_id
  const adSpendByService: Record<string, number> = {};
  for (const a of adsRows) {
    const sid = a.service_id || 'preventive';
    adSpendByService[sid] = (adSpendByService[sid] || 0) + Number(a.cost_eur || 0);
  }

  const profilesWithAnalysis = serviceCosts.map((sc) => {
    const realForService = paidBookings.filter((b) => b.service_id === sc.service_id);
    const paidCount = realForService.length;
    const realAvgPaidTTC =
      paidCount > 0
        ? realForService.reduce(
            (acc, b) => acc + Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0)),
            0
          ) / paidCount
        : Number(sc.catalog_price_ttc || 0);

    // Frais Stripe : réel moyen si ventes existantes, sinon barème officiel UE 1.5% + 0.25€ (marqué comme estimation catalogue)
    const realAvgStripeFee =
      paidCount > 0
        ? realForService.reduce((acc, b) => acc + Number(b.stripe_fee_eur || 0), 0) / paidCount
        : Number(sc.catalog_price_ttc) > 0
        ? Math.round((Number(sc.catalog_price_ttc) * 0.015 + 0.25) * 100) / 100
        : 0;

    const realAvgDistanceKm =
      paidCount > 0
        ? realForService.reduce((acc, b) => acc + Number(b.distance_km || 15), 0) / paidCount
        : 18;

    const allocatedCpa =
      paidCount > 0 && adSpendByService[sc.service_id]
        ? adSpendByService[sc.service_id] / paidCount
        : 0;

    const unitEconomics = computeInterventionProfitability({
      amountNetTTC: realAvgPaidTTC,
      tvaRatePct: Number(sc.tva_rate || 20),
      stripeFeeEur: realAvgStripeFee,
      durationOnSiteMins: Number(sc.default_duration_mins || 45),
      travelMins: Number(sc.default_travel_mins || 30),
      distanceOneWayKm: realAvgDistanceKm,
      hourlyLaborCostEur: Number(sc.hourly_labor_cost_eur || settings.default_hourly_labor_cost_eur || 45),
      fuelCostPerKmEur: Number(settings.default_fuel_cost_per_km_eur || 0.32),
      consumablesCostEur: Number(sc.consumables_cost_eur || 0),
      otherChargesEur: Number(sc.other_charges_eur || 0),
      adCostAllocatedEur: allocatedCpa,
      targetNetMarginPct: Number(sc.target_net_margin_pct || 50),
    });

    return {
      ...sc,
      paidCount,
      usesRealObservedPrice: paidCount > 0,
      effectivePriceTTC: Math.round(realAvgPaidTTC * 100) / 100,
      unitEconomics,
    };
  });

  const res = NextResponse.json({
    settings,
    services: profilesWithAnalysis,
  });
  return applyRefreshedAdminCookies(res, ctx);
}

export async function PUT(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();

  if (body.service_id) {
    const {
      service_id,
      tva_rate,
      default_duration_mins,
      default_travel_mins,
      hourly_labor_cost_eur,
      consumables_cost_eur,
      other_charges_eur,
      target_net_margin_pct,
    } = body;

    const { error } = await ctx.db
      .from('am_service_costs')
      .update({
        tva_rate: Number(tva_rate),
        default_duration_mins: Number(default_duration_mins),
        default_travel_mins: Number(default_travel_mins),
        hourly_labor_cost_eur: Number(hourly_labor_cost_eur),
        consumables_cost_eur: Number(consumables_cost_eur),
        other_charges_eur: Number(other_charges_eur),
        target_net_margin_pct: Number(target_net_margin_pct),
      })
      .eq('service_id', service_id);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_SERVICE_COSTS', 'am_service_costs', service_id, body);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  return NextResponse.json({ error: 'Paramètre service_id manquant' }, { status: 400 });
}
