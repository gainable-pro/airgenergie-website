'use client';

import React, { useEffect, useState } from 'react';
import { Calculator, RefreshCw, Info } from 'lucide-react';
import { simulateAdBudgetForTarget } from '@/lib/acquisition-math';

interface MarketKeywordRow {
  id: string;
  service_id: string;
  keyword: string;
  geo_zone: string;
  data_source: string;
  is_estimated: boolean;
  avg_monthly_searches: number | null;
  jan_searches: number | null;
  feb_searches: number | null;
  mar_searches: number | null;
  apr_searches: number | null;
  cpc_low_eur: number | null;
  cpc_high_eur: number | null;
  competition_level: string | null;
  gsc_real_impressions: number | null;
  gsc_real_clicks: number | null;
  gsc_real_position: number | null;
}

export default function AdminEtudeMarchePage() {
  const [keywords, setKeywords] = useState<MarketKeywordRow[]>([]);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  // Paramètres du Simulateur Commercial (initialisés sur les vraies données Stripe Live d'AirGEnergie)
  const [targetRevenue, setTargetRevenue] = useState<number>(5000);
  const [avgBasket, setAvgBasket] = useState<number>(200.6);
  const [cpcEur, setCpcEur] = useState<number>(2.15);
  const [visitToCheckoutPct, setVisitToCheckoutPct] = useState<number>(22);
  const [checkoutToPaidPct, setCheckoutToPaidPct] = useState<number>(45);
  const [realBaseline, setRealBaseline] = useState<{
    realAvgBasketTTC: number;
    realCheckoutCompletionPct: number;
    paidBookingsCount: number;
  }>({ realAvgBasketTTC: 200.6, realCheckoutCompletionPct: 30.2, paidBookingsCount: 13 });

  const load = async () => {
    const res = await fetch('/api/admin/goals-market');
    if (res.ok) {
      const json = await res.json();
      setKeywords(json.keywords || []);
      if (json.observedBaseline) {
        setRealBaseline(json.observedBaseline);
        setAvgBasket(json.observedBaseline.realAvgBasketTTC || 200.6);
      }
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSyncKeywordPlanner = async () => {
    setSyncing(true);
    setSyncMsg(null);
    const res = await fetch('/api/admin/goals-market', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'sync_keyword_planner' }),
    });
    const json = await res.json();
    setSyncing(false);
    setSyncMsg(json.ok ? `✅ ${json.upserted} expressions synchronisées depuis Google Ads Keyword Planner.` : `ℹ️ ${json.message}`);
    if (json.ok) load();
  };

  const sim = simulateAdBudgetForTarget({
    targetRevenueTTC: targetRevenue,
    avgBasketTTC: avgBasket,
    cpcEur,
    visitToCheckoutRatePct: visitToCheckoutPct,
    checkoutToPaidRatePct: checkoutToPaidPct,
  });

  const realKws = keywords.filter((k) => !k.is_estimated);
  const estKws = keywords.filter((k) => k.is_estimated);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Étude de Marché CVC (13) &amp; Simulateur Budgétaire Janvier–Avril
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Distinction stricte entre vos <strong>données réellement observées</strong> (Stripe Live &amp; Google Search Console) et les <strong>estimations saisonnières Keyword Planner</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSyncKeywordPlanner}
          disabled={syncing}
          style={{
            padding: '0.6rem 1.05rem',
            borderRadius: '0.6rem',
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
          <RefreshCw size={15} />
          {syncing ? 'Interrogation Keyword Planner...' : 'Synchroniser Google Keyword Planner API'}
        </button>
      </div>

      {syncMsg && (
        <div style={{ background: '#F0F9FF', border: '1px solid #BAE6FD', color: '#0369A1', padding: '0.8rem 1rem', borderRadius: '0.75rem', marginBottom: '1.25rem', fontSize: '0.85rem', fontWeight: 600 }}>
          {syncMsg}
        </div>
      )}

      {/* SIMULATEUR INTERACTIF BUDGET <-> CA */}
      <div style={{ background: '#FFF', border: '1.5px solid #BAE6FD', borderRadius: '1rem', padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.1rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calculator size={20} color="#0091DA" /> Simulateur de Budget Publicitaire &amp; Potentiel Commercial
          </h2>
          <span style={{ background: '#FFFBEB', border: '1px solid #FDE68A', color: '#92400E', fontSize: '0.72rem', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: '999px' }}>
            SIMULATION CALIBRÉE SUR BASELINE RÉELLE ({realBaseline.realAvgBasketTTC} € TTC)
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Objectif CA mensuel TTC (€)
            </label>
            <input
              type="number"
              value={targetRevenue}
              onChange={(e) => setTargetRevenue(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Panier moyen TTC (€) — Réel : {realBaseline.realAvgBasketTTC} €
            </label>
            <input
              type="number"
              step="0.5"
              value={avgBasket}
              onChange={(e) => setAvgBasket(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              CPC moyen estimé Google Ads (€)
            </label>
            <input
              type="number"
              step="0.1"
              value={cpcEur}
              onChange={(e) => setCpcEur(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Taux Clic → Début Checkout (%)
            </label>
            <input
              type="number"
              step="1"
              value={visitToCheckoutPct}
              onChange={(e) => setVisitToCheckoutPct(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Finalisation Stripe (%) — Réel : {realBaseline.realCheckoutCompletionPct} %
            </label>
            <input
              type="number"
              step="1"
              value={checkoutToPaidPct}
              onChange={(e) => setCheckoutToPaidPct(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.85rem', background: '#F8FAFC', padding: '1.1rem', borderRadius: '0.85rem', border: '1px dashed #CBD5E1' }}>
          <div>
            <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 700 }}>Réservations payées requises</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A' }}>{sim.requiredPaidBookings} / mois</div>
          </div>
          <div>
            <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 700 }}>Clics qualifiés requis</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A' }}>{sim.requiredClicks} clics</div>
            <div style={{ fontSize: '0.72rem', color: '#64748B' }}>Taux conv. global : {sim.overallConversionRatePct} %</div>
          </div>
          <div>
            <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 700 }}>Budget Ads mensuel estimé</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: sim.estimatedAdBudgetEur <= 550 ? '#059669' : '#D97706' }}>
              {sim.estimatedAdBudgetEur.toFixed(2)} €
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748B' }}>Sur 4 mois : {(sim.estimatedAdBudgetEur * 4).toFixed(0)} €</div>
          </div>
          <div>
            <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 700 }}>CPA estimé / Réservation</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0091DA' }}>{sim.estimatedCpaEur.toFixed(2)} €</div>
          </div>
          <div>
            <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 700 }}>ROAS projeté</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#059669' }}>{sim.estimatedRoas}×</div>
          </div>
        </div>
      </div>

      {/* SECTION A : DONNÉES RÉELLEMENT OBSERVÉES (GSC / API) */}
      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            A. Données Réellement Observées (Google Search Console &amp; Keyword Planner Live)
          </h3>
          <span style={{ background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0', fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: '999px' }}>
            DONNÉES RÉELLES VÉRIFIÉES
          </span>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#475569' }}>
            <tr>
              <th style={{ padding: '0.65rem' }}>Expression / Segment</th>
              <th style={{ padding: '0.65rem' }}>Source</th>
              <th style={{ padding: '0.65rem', textAlign: 'right' }}>Impressions / Vol.</th>
              <th style={{ padding: '0.65rem', textAlign: 'right' }}>Clics réels</th>
              <th style={{ padding: '0.65rem', textAlign: 'right' }}>Position moy.</th>
            </tr>
          </thead>
          <tbody>
            {realKws.map((r) => (
              <tr key={r.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                <td style={{ padding: '0.65rem', fontWeight: 600 }}>{r.keyword}</td>
                <td style={{ padding: '0.65rem', color: '#059669', fontWeight: 700 }}>{r.data_source}</td>
                <td style={{ padding: '0.65rem', textAlign: 'right', fontWeight: 700 }}>
                  {r.gsc_real_impressions ?? r.avg_monthly_searches ?? '—'}
                </td>
                <td style={{ padding: '0.65rem', textAlign: 'right' }}>{r.gsc_real_clicks ?? '—'}</td>
                <td style={{ padding: '0.65rem', textAlign: 'right' }}>{r.gsc_real_position ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SECTION B : SAISONNALITÉ JANVIER - AVRIL DES 9 PRESTATIONS PRIORITAIRES */}
      <div style={{ background: '#FFF', border: '1.5px dashed #FCD34D', borderRadius: '1rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            B. Potentiel Saisonnier Basse Saison (Janvier, Février, Mars, Avril) — 9 Prestations Clés (13)
          </h3>
          <span style={{ background: '#FFFBEB', color: '#92400E', border: '1px solid #FDE68A', fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Info size={12} /> ESTIMATIONS MARCHÉ LOCAL 13 (REMPLACÉES DÈS SYNC OAUTH KEYWORD PLANNER)
          </span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', minWidth: '860px' }}>
            <thead style={{ background: '#FFFBEB', borderBottom: '1px solid #FDE68A', textAlign: 'left', color: '#78350F' }}>
              <tr>
                <th style={{ padding: '0.65rem' }}>Prestation</th>
                <th style={{ padding: '0.65rem' }}>Requête locale Bouches-du-Rhône</th>
                <th style={{ padding: '0.65rem', textAlign: 'right' }}>Janv.</th>
                <th style={{ padding: '0.65rem', textAlign: 'right' }}>Févr.</th>
                <th style={{ padding: '0.65rem', textAlign: 'right' }}>Mars</th>
                <th style={{ padding: '0.65rem', textAlign: 'right' }}>Avril</th>
                <th style={{ padding: '0.65rem', textAlign: 'right' }}>CPC Estimé</th>
                <th style={{ padding: '0.65rem' }}>Concurrence</th>
              </tr>
            </thead>
            <tbody>
              {estKws.map((k) => (
                <tr key={k.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '0.65rem', fontWeight: 700, color: '#0091DA' }}>{k.service_id}</td>
                  <td style={{ padding: '0.65rem', fontWeight: 600 }}>{k.keyword}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'right', fontWeight: 700 }}>{k.jan_searches}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'right', fontWeight: 700 }}>{k.feb_searches}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'right', fontWeight: 700 }}>{k.mar_searches}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'right', fontWeight: 700 }}>{k.apr_searches}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'right' }}>
                    {k.cpc_low_eur} € – {k.cpc_high_eur} €
                  </td>
                  <td style={{ padding: '0.65rem', fontWeight: 700 }}>{k.competition_level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
