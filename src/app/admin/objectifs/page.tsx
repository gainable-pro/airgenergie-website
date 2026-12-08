'use client';

import React, { useEffect, useState } from 'react';
import { Target, Save, CheckCircle2 } from 'lucide-react';

interface GoalRow {
  month_key: string;
  label: string;
  revenue_target_ttc: number;
  ad_budget_allocated_eur: number;
  target_roas: number;
  notes: string | null;
  realizedTTC: number;
  realizedPaidCount: number;
}

export default function AdminObjectifsPage() {
  const [goals, setGoals] = useState<GoalRow[]>([]);
  const [avgBasket, setAvgBasket] = useState<number>(200.6);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/admin/goals-market');
    if (res.ok) {
      const json = await res.json();
      setGoals(json.goals || []);
      if (json.observedBaseline?.realAvgBasketTTC) {
        setAvgBasket(json.observedBaseline.realAvgBasketTTC);
      }
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveGoal = async (g: GoalRow) => {
    setSavingKey(g.month_key);
    await fetch('/api/admin/goals-market', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_goal', ...g }),
    });
    setSavingKey(null);
    setSavedKey(g.month_key);
    setTimeout(() => setSavedKey(null), 2000);
    load();
  };

  const janAprGoals = goals.filter((g) => g.month_key >= '2027-01' && g.month_key <= '2027-04');
  const totalTarget2027 = janAprGoals.reduce((a, g) => a + Number(g.revenue_target_ttc || 0), 0);
  const totalBudget2027 = janAprGoals.reduce((a, g) => a + Number(g.ad_budget_allocated_eur || 0), 0);
  const totalRealized2027 = janAprGoals.reduce((a, g) => a + Number(g.realizedTTC || 0), 0);

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          Objectifs Commerciaux — Basse Saison Janvier à Avril 2027
        </h1>
        <p style={{ fontSize: '0.9rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
          Pilotage de l&apos;objectif global de <strong>{totalTarget2027.toLocaleString('fr-FR')} € TTC</strong> en réservations directes payées, adossé à votre enveloppe publicitaire initiale de <strong>{totalBudget2027.toLocaleString('fr-FR')} €</strong>.
        </p>
      </div>

      {/* Synthèse 4 mois Basse Saison */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        <div style={{ background: 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)', color: '#FFF', borderRadius: '1rem', padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', opacity: 0.85 }}>Objectif Cumulé Jan–Avr 2027</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem' }}>{totalTarget2027.toLocaleString('fr-FR')} € TTC</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.9, marginTop: '0.25rem' }}>
            Réalisé à date : {totalRealized2027.toFixed(2)} € TTC
          </div>
        </div>

        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Enveloppe Média Allouée</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', marginTop: '0.25rem' }}>{totalBudget2027.toLocaleString('fr-FR')} €</div>
          <div style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 600, marginTop: '0.25rem' }}>
            ROAS cible moyen : {totalBudget2027 > 0 ? (totalTarget2027 / totalBudget2027).toFixed(1) : 0}×
          </div>
        </div>

        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Cadence Requise (Panier réel {avgBasket} €)</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', marginTop: '0.25rem' }}>
            {Math.ceil(5000 / Math.max(1, avgBasket))} rés. payées / mois
          </div>
          <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: '0.25rem' }}>
            Soit ~{Math.ceil(5000 / Math.max(1, avgBasket) / 4.3)} réservations payées / semaine
          </div>
        </div>
      </div>

      {/* Grille éditable mois par mois */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {goals.map((g, idx) => {
          const is2027Target = g.month_key >= '2027-01' && g.month_key <= '2027-04';
          const pct = g.revenue_target_ttc > 0 ? Math.round((g.realizedTTC / g.revenue_target_ttc) * 1000) / 10 : 0;
          return (
            <div
              key={g.month_key}
              style={{
                background: '#FFF',
                border: is2027Target ? '1.5px solid #BAE6FD' : '1px solid #E2E8F0',
                borderRadius: '1rem',
                padding: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Target size={18} color={is2027Target ? '#0091DA' : '#64748B'} />
                  <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0F172A' }}>{g.label}</span>
                  {is2027Target && (
                    <span style={{ background: '#EFF6FF', color: '#006BA6', fontSize: '0.7rem', fontWeight: 800, padding: '0.15rem 0.55rem', borderRadius: '999px' }}>
                      PRIORITÉ BASSE SAISON
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#059669' }}>
                  Réalisé réel : {g.realizedTTC.toFixed(2)} € TTC ({g.realizedPaidCount} payées • {pct} %)
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', alignItems: 'end' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                    Objectif CA TTC (€)
                  </label>
                  <input
                    type="number"
                    value={g.revenue_target_ttc}
                    onChange={(e) => {
                      const copy = [...goals];
                      copy[idx] = { ...g, revenue_target_ttc: Number(e.target.value) };
                      setGoals(copy);
                    }}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                    Budget Google Ads alloué (€)
                  </label>
                  <input
                    type="number"
                    value={g.ad_budget_allocated_eur}
                    onChange={(e) => {
                      const copy = [...goals];
                      copy[idx] = { ...g, ad_budget_allocated_eur: Number(e.target.value) };
                      setGoals(copy);
                    }}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
                  />
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                    Orientation saisonnière &amp; priorités prestations
                  </label>
                  <input
                    type="text"
                    value={g.notes || ''}
                    onChange={(e) => {
                      const copy = [...goals];
                      copy[idx] = { ...g, notes: e.target.value };
                      setGoals(copy);
                    }}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.84rem' }}
                  />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => saveGoal(g)}
                    disabled={savingKey === g.month_key}
                    style={{
                      width: '100%',
                      padding: '0.55rem 0.9rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      background: savedKey === g.month_key ? '#10B981' : '#0F172A',
                      color: '#FFF',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    {savedKey === g.month_key ? <CheckCircle2 size={15} /> : <Save size={15} />}
                    {savedKey === g.month_key ? 'Enregistré' : 'Sauvegarder'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
