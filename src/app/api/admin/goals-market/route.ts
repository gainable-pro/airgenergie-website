import { NextRequest, NextResponse } from 'next/server';
import {
  applyRefreshedAdminCookies,
  decryptOAuthToken,
  logAdminAudit,
  verifyAdminRequest,
} from '@/lib/admin-auth';
import { deduplicateHistoricalBookings } from '@/lib/booking-cleaners';

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const [goalsRes, kwRes, bookingsRes, oauthRes] = await Promise.all([
    ctx.db.from('am_monthly_goals').select('*').order('month_key', { ascending: true }),
    ctx.db.from('am_market_keywords').select('*').order('is_estimated', { ascending: true }).order('jan_searches', { ascending: false }),
    ctx.db.from('am_bookings').select('amount_paid_ttc, amount_refunded_ttc, payment_status, booked_at, service_id, acquisition_channel'),
    ctx.db.from('am_oauth_connections').select('*').eq('provider', 'google_ads').maybeSingle(),
  ]);

  const bookings = deduplicateHistoricalBookings(bookingsRes.data || []);
  const paid = bookings.filter((b) => ['paid', 'partially_refunded'].includes(b.payment_status));
  const totalNetPaidTTC = paid.reduce(
    (a, b) => a + Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0)),
    0
  );
  const realAvgBasketTTC = paid.length > 0 ? Math.round((totalNetPaidTTC / paid.length) * 100) / 100 : 200.6;
  const realCheckoutCompletionPct =
    bookings.length > 0 ? Math.round((paid.length / bookings.length) * 1000) / 10 : 30.2;

  // Agréger le réalisé réel par mois en face de chaque objectif
  const realizedByMonth: Record<string, { paidCount: number; revenueTTC: number }> = {};
  for (const b of paid) {
    const mk = (b.booked_at || '').slice(0, 7);
    if (!mk) continue;
    if (!realizedByMonth[mk]) realizedByMonth[mk] = { paidCount: 0, revenueTTC: 0 };
    realizedByMonth[mk].paidCount++;
    realizedByMonth[mk].revenueTTC =
      Math.round(
        (realizedByMonth[mk].revenueTTC +
          Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0))) *
          100
      ) / 100;
  }

  const res = NextResponse.json({
    goals: (goalsRes.data || []).map((g) => ({
      ...g,
      realizedTTC: realizedByMonth[g.month_key]?.revenueTTC || 0,
      realizedPaidCount: realizedByMonth[g.month_key]?.paidCount || 0,
    })),
    keywords: kwRes.data || [],
    observedBaseline: {
      totalCheckoutSessions: bookings.length,
      paidBookingsCount: paid.length,
      realAvgBasketTTC,
      realCheckoutCompletionPct,
    },
    googleAdsConnected: oauthRes.data?.status === 'connected',
  });
  return applyRefreshedAdminCookies(res, ctx);
}

export async function POST(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();

  if (body.action === 'update_goal') {
    const { month_key, revenue_target_ttc, ad_budget_allocated_eur, target_roas, notes } = body;
    const { error } = await ctx.db
      .from('am_monthly_goals')
      .update({
        revenue_target_ttc: Number(revenue_target_ttc),
        ad_budget_allocated_eur: Number(ad_budget_allocated_eur),
        target_roas: Number(target_roas || 10),
        notes: notes || null,
      })
      .eq('month_key', month_key);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_MONTHLY_GOAL', 'am_monthly_goals', month_key, {
      revenue_target_ttc,
      ad_budget_allocated_eur,
    });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  // Synchronisation Keyword Planner officielle Google Ads API lorsque OAuth est connecté
  if (body.action === 'sync_keyword_planner') {
    const { data: oauth } = await ctx.db
      .from('am_oauth_connections')
      .select('*')
      .eq('provider', 'google_ads')
      .maybeSingle();
    const { data: settings } = await ctx.db.from('am_settings').select('*').eq('id', 1).single();

    const customerId = (settings?.google_ads_customer_id || process.env.GOOGLE_ADS_CUSTOMER_ID || '').replace(/-/g, '');
    const refreshToken = oauth?.encrypted_refresh_token
      ? decryptOAuthToken(oauth.encrypted_refresh_token)
      : process.env.GOOGLE_ADS_REFRESH_TOKEN || '';
    const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID || process.env.GOOGLE_ADS_CLIENT_ID || '';
    const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET || process.env.GOOGLE_ADS_CLIENT_SECRET || '';

    if (!customerId || !refreshToken || !clientId || !clientSecret) {
      return applyRefreshedAdminCookies(
        NextResponse.json(
          {
            ok: false,
            requiresOAuth: true,
            message:
              'Connectez votre compte Google Ads OAuth dans Paramètres & Intégrations pour interroger KeywordPlanIdeaService en direct.',
          },
          { status: 200 }
        ),
        ctx
      );
    }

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
      const tokenJson = await tokenRes.json();
      if (!tokenRes.ok || !tokenJson.access_token) {
        return NextResponse.json({ ok: false, message: 'Token OAuth Google Ads expiré ou invalide.' }, { status: 400 });
      }

      const seedKeywords = [
        { service_id: 'pac-air-eau', kw: 'entretien pompe à chaleur air eau' },
        { service_id: 'preventive', kw: 'entretien climatisation' },
        { service_id: 'double-split', kw: 'entretien climatisation bi split' },
        { service_id: 'curative', kw: 'nettoyage climatisation vapeur' },
        { service_id: 'gainable', kw: 'entretien climatisation gainable' },
        { service_id: 'reprogrammation-thermostat', kw: 'dépannage thermostat airzone' },
        { service_id: 'thermodynamique', kw: 'entretien ballon thermodynamique' },
        { service_id: 'entretien-vmc', kw: 'entretien vmc' },
        { service_id: 'diagnostic', kw: 'dépannage climatisation' },
      ];

      const kpRes = await fetch(
        `https://googleads.googleapis.com/v26/customers/${customerId}:generateKeywordHistoricalMetrics`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${tokenJson.access_token}`,
            'Content-Type': 'application/json',
            ...(process.env.GOOGLE_PROJECT_ID ? { 'x-goog-user-project': process.env.GOOGLE_PROJECT_ID } : {}),
          },
          body: JSON.stringify({
            keywords: seedKeywords.map((s) => s.kw),
            language: 'languageConstants/1002',
            geoTargetConstants: ['geoTargetConstants/2250'], // France (filtré localement ou 13)
            keywordPlanNetwork: 'GOOGLE_SEARCH',
          }),
        }
      );

      if (!kpRes.ok) {
        const errText = await kpRes.text();
        return NextResponse.json({ ok: false, message: `API Google Ads: ${errText.slice(0, 220)}` }, { status: 400 });
      }

      const kpData = await kpRes.json();
      let upserted = 0;
      for (const resItem of kpData.results || []) {
        const text = resItem.text;
        const metrics = resItem.keywordMetrics || {};
        const matched = seedKeywords.find((s) => s.kw === text);
        const vols: Array<{ month: string; monthlySearches: string }> = metrics.monthlySearchVolumes || [];
        const findMonth = (mName: string) => {
          const found = vols.find((v) => v.month === mName);
          return found ? Number(found.monthlySearches || 0) : null;
        };

        await ctx.db.from('am_market_keywords').upsert(
          {
            service_id: matched?.service_id || 'preventive',
            keyword: text,
            geo_zone: 'France / Pondéré 13 (Keyword Planner API)',
            data_source: 'google_keyword_planner',
            is_estimated: false,
            avg_monthly_searches: Number(metrics.avgMonthlySearches || 0),
            jan_searches: findMonth('JANUARY'),
            feb_searches: findMonth('FEBRUARY'),
            mar_searches: findMonth('MARCH'),
            apr_searches: findMonth('APRIL'),
            cpc_low_eur: metrics.lowTopOfPageBidMicros ? Number(metrics.lowTopOfPageBidMicros) / 1e6 : null,
            cpc_high_eur: metrics.highTopOfPageBidMicros ? Number(metrics.highTopOfPageBidMicros) / 1e6 : null,
            competition_level: metrics.competition || 'MEDIUM',
            fetched_at: new Date().toISOString(),
          },
          { onConflict: 'keyword,geo_zone,data_source' }
        );
        upserted++;
      }

      await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'SYNC_KEYWORD_PLANNER', 'am_market_keywords', null, { upserted });
      return applyRefreshedAdminCookies(NextResponse.json({ ok: true, upserted }), ctx);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Erreur inconnue';
      return NextResponse.json({ ok: false, message: msg }, { status: 500 });
    }
  }

  return NextResponse.json({ error: 'Action inconnue' }, { status: 400 });
}
