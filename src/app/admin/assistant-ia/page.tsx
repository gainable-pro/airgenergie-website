'use client';

import React, { useEffect, useState } from 'react';
import { Bot, CheckCircle2, XCircle, Send, ShieldCheck } from 'lucide-react';

interface AiRec {
  id: string;
  category: string;
  priority: string;
  title: string;
  rationale: string;
  expected_impact_eur: number | null;
  status: string;
}

export default function AdminAssistantIaPage() {
  const [level, setLevel] = useState<number>(2);
  const [recs, setRecs] = useState<AiRec[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [asking, setAsking] = useState<boolean>(false);

  const load = async () => {
    const res = await fetch('/api/admin/ai-assistant');
    if (res.ok) {
      const json = await res.json();
      setLevel(json.governanceLevel ?? 2);
      setRecs(json.recommendations || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const changeLevel = async (newLevel: number) => {
    await fetch('/api/admin/ai-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'set_governance_level', level: newLevel }),
    });
    setLevel(newLevel);
  };

  const decideRec = async (id: string, decision: 'approved' | 'dismissed') => {
    await fetch('/api/admin/ai-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'decide_recommendation', id, decision }),
    });
    load();
  };

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setAsking(true);
    setAnswer(null);
    const res = await fetch('/api/admin/ai-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'ask_assistant', prompt }),
    });
    const json = await res.json();
    setAsking(false);
    setAnswer(json.answer || 'Aucune réponse.');
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          Assistant Marketing IA — Spécialisé AirGEnergie (Janvier–Avril 2027)
        </h1>
        <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
          Analyse en temps réel vos réservations Stripe Live, vos coûts/marges par prestation, vos abandons Checkout et vos disponibilités Google Calendar (zéro donnée personnelle client envoyée au modèle).
        </p>
      </div>

      {/* SÉLECTEUR DES 3 NIVEAUX DE GOUVERNANCE */}
      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem', marginBottom: '1.75rem' }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <ShieldCheck size={17} color="#0091DA" /> Niveau de fonctionnement &amp; Gouvernance (Défaut : Niveau 2 — Validation manuelle)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.85rem' }}>
          {[
            { n: 1, title: '1. Analyse uniquement', desc: 'Diagnostics et alertes en lecture seule sans proposition d’action.' },
            { n: 2, title: '2. Recommandations + Validation manuelle', desc: 'Mode par défaut recommandé : aucune modification sans votre accord explicite.' },
            { n: 3, title: '3. Automatisation encadrée', desc: 'Sous règles strictes, plafonds budgétaires (2 000 € max) et Kill-Switch.' },
          ].map((opt) => (
            <button
              key={opt.n}
              type="button"
              onClick={() => changeLevel(opt.n)}
              style={{
                textAlign: 'left',
                padding: '0.9rem 1rem',
                borderRadius: '0.75rem',
                border: level === opt.n ? '2px solid #0091DA' : '1px solid #E2E8F0',
                background: level === opt.n ? '#F0F9FF' : '#FFF',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0F172A' }}>{opt.title}</div>
              <div style={{ fontSize: '0.77rem', color: '#64748B', marginTop: '0.25rem' }}>{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* CONSOLE INTERACTIVE */}
      <form
        onSubmit={handleAsk}
        style={{ background: '#FFF', border: '1.5px solid #BAE6FD', borderRadius: '1rem', padding: '1.25rem', marginBottom: '1.75rem' }}
      >
        <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0F172A', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Bot size={19} color="#0091DA" /> Interroger l&apos;Assistant sur vos données réelles
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex : Comment répartir 500 € en janvier 2027 entre PAC Air/Eau, VMC et Gainable autour de Salon et Aix ?"
            style={{ flex: 1, minWidth: '260px', padding: '0.65rem 0.9rem', borderRadius: '0.6rem', border: '1px solid #CBD5E1', fontSize: '0.88rem' }}
          />
          <button
            type="submit"
            disabled={asking}
            style={{
              padding: '0.65rem 1.2rem',
              borderRadius: '0.6rem',
              border: 'none',
              background: '#0091DA',
              color: '#FFF',
              fontWeight: 700,
              fontSize: '0.86rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <Send size={15} /> {asking ? 'Analyse...' : 'Analyser'}
          </button>
        </div>

        {answer && (
          <div style={{ marginTop: '1rem', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '1rem', fontSize: '0.86rem', color: '#1E293B', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
            {answer}
          </div>
        )}
      </form>

      {/* RECOMMANDATIONS PRIORISÉES */}
      <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.9rem' }}>
        Recommandations Stratégiques Générées sur vos Données Réelles
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        {recs.map((r) => (
          <div key={r.id} style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0F172A' }}>{r.title}</div>
              {r.expected_impact_eur && (
                <span style={{ background: '#ECFDF5', color: '#065F46', fontSize: '0.75rem', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: '999px' }}>
                  Potentiel estimé : +{Number(r.expected_impact_eur).toFixed(0)} € TTC
                </span>
              )}
            </div>
            <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.55, margin: '0.6rem 0 0.9rem 0' }}>{r.rationale}</p>
            {r.status === 'pending_approval' ? (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => decideRec(r.id, 'approved')}
                  style={{ padding: '0.45rem 0.85rem', borderRadius: '0.45rem', border: 'none', background: '#059669', color: '#FFF', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <CheckCircle2 size={14} /> Approuver cette recommandation
                </button>
                <button
                  type="button"
                  onClick={() => decideRec(r.id, 'dismissed')}
                  style={{ padding: '0.45rem 0.85rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', background: '#FFF', color: '#475569', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <XCircle size={14} /> Écarter
                </button>
              </div>
            ) : (
              <span style={{ fontSize: '0.76rem', fontWeight: 700, color: r.status === 'approved' ? '#059669' : '#64748B' }}>
                Statut : {r.status === 'approved' ? '✅ Approuvée' : 'Écartée'}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
