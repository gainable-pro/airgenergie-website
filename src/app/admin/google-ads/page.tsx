'use client';

import React, { useEffect, useState } from 'react';
import { Megaphone, PauseCircle, ShieldAlert, CheckCircle2, XCircle, PlusCircle } from 'lucide-react';

interface EligibleService {
  service_id: string;
  catalog_name: string;
  catalog_price_ttc: number;
  landing_path: string;
}

interface ProposalRow {
  id: string;
  campaign_name: string;
  service_id: string;
  target_url: string;
  geo_cities: string[];
  geo_radius_km: number;
  daily_budget_eur: number;
  monthly_budget_cap_eur: number;
  max_cpc_eur: number;
  rsa_ads_json: Array<{ headlines: string[]; descriptions: string[]; finalUrl: string }>;
  keywords_json: Array<{ matchType: string; text: string }>;
  negative_keywords: string[];
  api_status: string;
  google_ads_campaign_id: string | null;
  created_at: string;
}

export default function AdminGoogleAdsPage() {
  const [services, setServices] = useState<EligibleService[]>([]);
  const [proposals, setProposals] = useState<ProposalRow[]>([]);
  const [totalSpent, setTotalSpent] = useState<number>(0);
  const [killSwitch, setKillSwitch] = useState<boolean>(false);
  const [globalCap, setGlobalCap] = useState<number>(2000);
  const [dailyCap, setDailyCap] = useState<number>(25);

  const [selectedService, setSelectedService] = useState<string>('pac-air-eau');
  const [citiesText, setCitiesText] = useState<string>('Miramas, Salon-de-Provence, Aix-en-Provence, Istres, Martigues');
  const [radiusKm, setRadiusKm] = useState<number>(50);
  const [dailyBudget, setDailyBudget] = useState<number>(16);
  const [maxCpc, setMaxCpc] = useState<number>(2.4);
  const [msg, setMsg] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/admin/google-ads');
    if (res.ok) {
      const json = await res.json();
      setServices(json.eligibleServices || []);
      setProposals(json.proposals || []);
      setTotalSpent(json.totalSpentEur || 0);
      setKillSwitch(Boolean(json.settings?.ads_kill_switch));
      setGlobalCap(Number(json.settings?.ads_global_budget_cap_eur || 2000));
      setDailyCap(Number(json.settings?.ads_daily_budget_cap_eur || 25));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const geoCities = citiesText.split(',').map((c) => c.trim()).filter(Boolean);
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'generate_proposal',
        serviceId: selectedService,
        geoCities,
        radiusKm,
        dailyBudgetEur: dailyBudget,
        maxCpcEur: maxCpc,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setMsg(`❌ ${json.error}`);
      return;
    }
    setMsg('✅ Configuration complète de campagne Search générée en attente de votre validation manuelle (0 € engagé).');
    load();
  };

  const handleApprovePaused = async (proposalId: string) => {
    const res = await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'approve_paused', proposalId }),
    });
    const json = await res.json();
    if (!res.ok) {
      setMsg(`❌ ${json.error}`);
      return;
    }
    setMsg(
      json.api_status === 'PUSHED_TO_ADS_PAUSED'
        ? '✅ Campagne créée sur Google Ads STRICTEMENT EN PAUSE (status = PAUSED).'
        : '✅ Campagne validée et verrouillée en mode PAUSE (prête pour push API dès OAuth Google Ads actif).'
    );
    load();
  };

  const handleReject = async (proposalId: string) => {
    await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'reject_proposal', proposalId }),
    });
    load();
  };

  const toggleKillSwitch = async () => {
    await fetch('/api/admin/google-ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'toggle_kill_switch', killSwitch: !killSwitch }),
    });
    load();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Google Ads Manager — Campagnes Search Réservation Directe
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Création forcée en <strong>PAUSE (`status = PAUSED`)</strong> avec tarifs réels `STRIPE_CATALOG`, mots-clés Exact/Expression, exclusions J0 et double validation manuelle.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleKillSwitch}
          style={{
            padding: '0.6rem 1.05rem',
            borderRadius: '0.6rem',
            border: 'none',
            background: killSwitch ? '#059669' : '#DC2626',
            color: '#FFF',
            fontWeight: 800,
            fontSize: '0.83rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          <ShieldAlert size={16} />
          {killSwitch ? 'Kill-Switch ACTIF (Réactiver le module)' : 'Arrêt d’urgence Ads (Kill-Switch)'}
        </button>
      </div>

      {/* Garde-fou Budgétaire 2 000 € */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Dépensé / Enveloppe Globale</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0F172A', marginTop: '0.2rem' }}>
            {totalSpent.toFixed(2)} € / {globalCap.toFixed(0)} €
          </div>
        </div>
        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Plafond Journalier Autorisé</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0091DA', marginTop: '0.2rem' }}>
            {dailyCap.toFixed(2)} € / jour max
          </div>
        </div>
        <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '0.9rem', padding: '1.1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#065F46' }}>Sécurité Création API</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#065F46', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <PauseCircle size={18} /> Verrou serveur `PAUSED` actif
          </div>
        </div>
      </div>

      {msg && (
        <div style={{ background: '#F0F9FF', border: '1px solid #BAE6FD', color: '#0C4A6E', padding: '0.85rem 1rem', borderRadius: '0.75rem', marginBottom: '1.25rem', fontSize: '0.86rem', fontWeight: 700 }}>
          {msg}
        </div>
      )}

      {/* GÉNÉRATEUR DE CAMPAGNE SEARCH SUR MESURE */}
      <form
        onSubmit={handleGenerate}
        style={{ background: '#FFF', border: '1.5px solid #BAE6FD', borderRadius: '1rem', padding: '1.4rem', marginBottom: '2rem' }}
      >
        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={19} color="#0091DA" /> Générer une configuration complète de campagne Search (en Pause)
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Prestation payante (`STRIPE_CATALOG`)
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700, background: '#FFF' }}
            >
              {services.map((s) => (
                <option key={s.service_id} value={s.service_id}>
                  {s.catalog_name} — {s.catalog_price_ttc} € TTC
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Rayon autour de Miramas (km)
            </label>
            <input
              type="number"
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Budget journalier (€/j — max {dailyCap} €)
            </label>
            <input
              type="number"
              step="1"
              max={dailyCap}
              value={dailyBudget}
              onChange={(e) => setDailyBudget(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
              Plafond CPC Max (€)
            </label>
            <input
              type="number"
              step="0.1"
              value={maxCpc}
              onChange={(e) => setMaxCpc(Number(e.target.value))}
              style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
            Communes ciblées en présence stricte (`PRESENCE_ONLY`, Bouches-du-Rhône — 13)
          </label>
          <input
            type="text"
            value={citiesText}
            onChange={(e) => setCitiesText(e.target.value)}
            style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.86rem' }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '0.65rem 1.25rem',
            borderRadius: '0.6rem',
            border: 'none',
            background: '#0091DA',
            color: '#FFF',
            fontWeight: 700,
            fontSize: '0.88rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <Megaphone size={16} /> Préparer la campagne Search (Brouillon à valider)
        </button>
      </form>

      {/* FILE D'ATTENTE DE VALIDATION DES CAMPAGNES */}
      <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.85rem' }}>
        Campagnes Générées &amp; Statut de Validation ({proposals.length})
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {proposals.length === 0 ? (
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '2rem', textAlign: 'center', color: '#64748B' }}>
            Aucune proposition de campagne générée pour le moment. Utilisez le configurateur ci-dessus pour préparer votre première campagne Hiver 2027 en pause.
          </div>
        ) : (
          proposals.map((p) => {
            const rsa = p.rsa_ads_json?.[0];
            return (
              <div key={p.id} style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0F172A' }}>{p.campaign_name}</div>
                    <div style={{ fontSize: '0.82rem', color: '#006BA6', fontWeight: 600 }}>
                      Destination : {p.target_url} • Budget : {p.daily_budget_eur} €/j (CPC max {p.max_cpc_eur} €) • Rayon {p.geo_radius_km} km
                    </div>
                  </div>
                  <span
                    style={{
                      padding: '0.25rem 0.7rem',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      background: p.api_status === 'REJECTED' ? '#FEF2F2' : '#FFFBEB',
                      color: p.api_status === 'REJECTED' ? '#991B1B' : '#92400E',
                      border: '1px solid #FDE68A',
                    }}
                  >
                    {p.api_status}
                  </span>
                </div>

                {rsa && (
                  <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.9rem', marginBottom: '0.9rem', fontSize: '0.82rem' }}>
                    <div style={{ fontWeight: 700, color: '#1E40AF', marginBottom: '0.3rem' }}>
                      Aperçu Annonce RSA : {rsa.headlines.slice(0, 3).join(' | ')}
                    </div>
                    <div style={{ color: '#047857', fontSize: '0.75rem', marginBottom: '0.3rem' }}>{rsa.finalUrl}</div>
                    <div style={{ color: '#334155' }}>{rsa.descriptions.slice(0, 2).join(' ')}</div>
                  </div>
                )}

                <div style={{ fontSize: '0.79rem', color: '#475569', marginBottom: '0.5rem' }}>
                  <strong>Mots-clés ({p.keywords_json.length}) :</strong>{' '}
                  {p.keywords_json.slice(0, 8).map((k) => k.text).join(' • ')}
                </div>
                <div style={{ fontSize: '0.77rem', color: '#DC2626', marginBottom: '1rem' }}>
                  <strong>Exclusions négatives ({p.negative_keywords.length}) :</strong>{' '}
                  {p.negative_keywords.slice(0, 14).join(', ')}...
                </div>

                {p.api_status === 'PENDING_MANUAL_VALIDATION' && (
                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => handleApprovePaused(p.id)}
                      style={{
                        padding: '0.55rem 1rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        background: '#059669',
                        color: '#FFF',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <CheckCircle2 size={15} /> Valider la création EN PAUSE uniquement
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReject(p.id)}
                      style={{
                        padding: '0.55rem 1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid #FECACA',
                        background: '#FEF2F2',
                        color: '#991B1B',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <XCircle size={15} /> Rejeter
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
