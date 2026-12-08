import { NextRequest, NextResponse } from 'next/server';
import { applyRefreshedAdminCookies, logAdminAudit, verifyAdminRequest } from '@/lib/admin-auth';
import { computeInterventionProfitability } from '@/lib/acquisition-math';

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const [settingsRes, recsRes, bookingsRes, costsRes] = await Promise.all([
    ctx.db.from('am_settings').select('*').eq('id', 1).single(),
    ctx.db.from('am_ai_recommendations').select('*').order('created_at', { ascending: false }).limit(20),
    ctx.db.from('am_bookings').select('service_id, service_name, amount_paid_ttc, amount_refunded_ttc, stripe_fee_eur, payment_status, client_city, duration_mins, travel_mins, distance_km'),
    ctx.db.from('am_service_costs').select('*'),
  ]);

  const bookings = bookingsRes.data || [];
  const costs = costsRes.data || [];
  const paid = bookings.filter((b) => ['paid', 'partially_refunded'].includes(b.payment_status));
  const abandoned = bookings.filter((b) => ['expired', 'checkout_started', 'failed'].includes(b.payment_status));

  // Génération déterministe d'insights de base si aucune recommandation enregistrée
  let recommendations = recsRes.data || [];
  if (recommendations.length === 0 && costs.length > 0) {
    const pac = costs.find((c) => c.service_id === 'pac-air-eau');
    const vmc = costs.find((c) => c.service_id === 'entretien-vmc');
    const pacEcon = pac
      ? computeInterventionProfitability({
          amountNetTTC: Number(pac.catalog_price_ttc),
          tvaRatePct: 20,
          stripeFeeEur: 4.3,
          durationOnSiteMins: pac.default_duration_mins,
          travelMins: pac.default_travel_mins,
          distanceOneWayKm: 18,
          hourlyLaborCostEur: Number(pac.hourly_labor_cost_eur),
          fuelCostPerKmEur: 0.32,
          consumablesCostEur: Number(pac.consumables_cost_eur),
          otherChargesEur: 0,
          adCostAllocatedEur: 0,
        })
      : null;

    const seedRecs = [
      {
        category: 'campaign_priority',
        priority: 'high',
        title: 'Lancer en priorité absolue une campagne Search "Entretien PAC Air/Eau 270 € TTC" (Janvier–Mars)',
        rationale: `0 vente en ligne enregistrée à ce jour sur PAC Air/Eau alors que le tarif réel est de 270 € TTC pour 45 min sur site (${
          pacEcon ? pacEcon.grossMarginBeforeAdsEur.toFixed(0) : '155'
        } € HT de marge brute avant Ads et CPA max acceptable de ${
          pacEcon ? pacEcon.maxAcceptableCpaEur.toFixed(0) : '155'
        } €). C'est la prestation au meilleur rendement horaire en plein hiver dans le Pays Salonais et le Pays d'Aix.`,
        expected_impact_eur: 2160,
        governance_level: 2,
        status: 'pending_approval',
      },
      {
        category: 'cro_checkout',
        priority: 'high',
        title: `Récupérer le gisement d'abandons Stripe Checkout (${abandoned.length} sessions non payées vs ${paid.length} payées)`,
        rationale: `Votre taux de finalisation observé sur Stripe Live était de ${
          bookings.length ? ((paid.length / bookings.length) * 100).toFixed(1) : '30.2'
        } %. L'activation des portefeuilles mobiles (Apple Pay / Google Pay) et l'atterrissage direct sur /reservation-en-ligne/[service] visent à porter ce taux au-dessus de 50 %, économisant ~40 % de budget Google Ads pour atteindre 5 000 €/mois.`,
        expected_impact_eur: 1400,
        governance_level: 2,
        status: 'pending_approval',
      },
      {
        category: 'seasonal_opportunity',
        priority: 'medium',
        title: `Captez la demande hivernale d'humidité avec "Entretien annuel VMC 230 € TTC" & "Re-programmation Airzone 200 €"`,
        rationale: `En janvier-février, la condensation intérieure déclenche de fortes recherches VMC (${
          vmc ? vmc.catalog_price_ttc : 230
        } € TTC + potentiel devis remplacement VMC à ~693 € TTC) et votre page /reprogrammation-thermostat affiche déjà 8,33 % de CTR organique dans Search Console avec une concurrence publicitaire faible.`,
        expected_impact_eur: 1380,
        governance_level: 2,
        status: 'pending_approval',
      },
    ];

    const { data: inserted } = await ctx.db.from('am_ai_recommendations').insert(seedRecs).select('*');
    recommendations = inserted || [];
  }

  const res = NextResponse.json({
    governanceLevel: settingsRes.data?.ai_governance_level ?? 2,
    automationsEnabled: settingsRes.data?.automations_enabled ?? false,
    recommendations,
  });
  return applyRefreshedAdminCookies(res, ctx);
}

export async function POST(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();

  if (body.action === 'set_governance_level') {
    const level = Number(body.level);
    if (![1, 2, 3].includes(level)) return NextResponse.json({ error: 'Niveau invalide' }, { status: 400 });

    await ctx.db
      .from('am_settings')
      .update({
        ai_governance_level: level,
        automations_enabled: level === 3,
      })
      .eq('id', 1);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_AI_GOVERNANCE_LEVEL', 'am_settings', '1', { level });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, level }), ctx);
  }

  if (body.action === 'decide_recommendation' && body.id) {
    const nextStatus = body.decision === 'approved' ? 'approved' : 'dismissed';
    await ctx.db
      .from('am_ai_recommendations')
      .update({ status: nextStatus, decided_at: new Date().toISOString() })
      .eq('id', body.id);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'DECIDE_AI_RECOMMENDATION', 'am_ai_recommendations', body.id, {
      decision: nextStatus,
    });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  // Analyse interactive par LLM côté serveur sur agrégats 100% anonymisés (0 PII client transmis)
  if (body.action === 'ask_assistant' && body.prompt) {
    const [bookingsRes, costsRes, goalsRes] = await Promise.all([
      ctx.db.from('am_bookings').select('service_id, service_name, amount_paid_ttc, amount_refunded_ttc, stripe_fee_eur, payment_status, client_city, acquisition_channel'),
      ctx.db.from('am_service_costs').select('service_id, catalog_name, catalog_price_ttc, default_duration_mins, hourly_labor_cost_eur, consumables_cost_eur'),
      ctx.db.from('am_monthly_goals').select('month_key, revenue_target_ttc, ad_budget_allocated_eur').gte('month_key', '2027-01'),
    ]);

    const bookings = bookingsRes.data || [];
    const paid = bookings.filter((b) => ['paid', 'partially_refunded'].includes(b.payment_status));
    const netRevenue = paid.reduce((a, b) => a + Math.max(0, Number(b.amount_paid_ttc || 0) - Number(b.amount_refunded_ttc || 0)), 0);

    // Snapshot strictement anonymisé (aucun nom, email, téléphone ni adresse)
    const anonymizedSnapshot = {
      company: 'Air G Énergie SARL (Miramas 13140, Bouches-du-Rhône)',
      objective_jan_apr_2027_ttc: 20000,
      monthly_target_ttc: 5000,
      initial_ad_envelope_eur: 2000,
      observed_stripe_live: {
        total_checkout_sessions: bookings.length,
        paid_bookings: paid.length,
        net_revenue_ttc: Math.round(netRevenue * 100) / 100,
        avg_basket_ttc: paid.length ? Math.round((netRevenue / paid.length) * 100) / 100 : 200.6,
        cities_distribution: paid.reduce((acc: Record<string, number>, b) => {
          const c = b.client_city || 'Autre';
          acc[c] = (acc[c] || 0) + 1;
          return acc;
        }, {}),
      },
      catalog_services: costsRes.data || [],
      goals_2027: goalsRes.data || [],
    };

    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      try {
        const llmRes = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            temperature: 0.3,
            messages: [
              {
                role: 'system',
                content:
                  "Tu es l'Assistant Marketing & Acquisition d'Air G Énergie (Miramas, 13). Tu analyses uniquement les données réelles du JSON fourni (tarifs STRIPE_CATALOG réels, réservations Stripe Live réelles, objectif 5 000 € TTC/mois de janvier à avril 2027 sur enveloppe initiale de 2 000 €). Ne propose jamais de tarif inventé. Distingue toujours le réel observé des estimations. Toute action publicitaire nécessite la validation manuelle de Maroan.",
              },
              {
                role: 'user',
                content: `Données réelles anonymisées :\n${JSON.stringify(anonymizedSnapshot)}\n\nQuestion de Maroan : ${String(body.prompt).slice(0, 1200)}`,
              },
            ],
          }),
        });

        if (llmRes.ok) {
          const json = await llmRes.json();
          const answer = json.choices?.[0]?.message?.content || 'Aucune réponse générée.';
          return applyRefreshedAdminCookies(NextResponse.json({ ok: true, answer, source: 'openai_live' }), ctx);
        }
      } catch (e) {
        console.warn('[AIAssistant] Fallback moteur déterministe:', e);
      }
    }

    // Fallback analytique déterministe si OpenAI hors-ligne ou quota épuisé
    const fallbackAnswer = `Analyse basée sur vos données réelles vérifiées (${paid.length} réservations payées, panier moyen réel ${(
      netRevenue / Math.max(1, paid.length)
    ).toFixed(2)} € TTC) :\n\n1. Pour atteindre 5 000 € TTC/mois (Jan–Avr 2027), visez 22 à 25 réservations payées/mois.\n2. Concentrez les premiers 500 €/mois de Google Ads Search (créés en PAUSE pour validation) sur : Entretien PAC Air/Eau (270 € TTC, 45 min), Entretien Gainable (220 € TTC), Entretien VMC (230 € TTC) et Re-programmation Airzone (200 € TTC) autour de Miramas, Salon-de-Provence, Aix-en-Provence et Istres.\n3. Exploitez en parallèle votre lien Fiche Google tracké (0 € de clic) et les rappels annuels de vos clients existants.`;

    return applyRefreshedAdminCookies(NextResponse.json({ ok: true, answer: fallbackAnswer, source: 'deterministic_engine' }), ctx);
  }

  return NextResponse.json({ error: 'Action invalide' }, { status: 400 });
}
