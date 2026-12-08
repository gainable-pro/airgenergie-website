'use client';

import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';

interface ServiceProfitRow {
  service_id: string;
  catalog_name: string;
  category: string;
  catalog_price_ttc: number;
  tva_rate: number;
  default_duration_mins: number;
  default_travel_mins: number;
  hourly_labor_cost_eur: number;
  consumables_cost_eur: number;
  other_charges_eur: number;
  target_net_margin_pct: number;
  paidCount: number;
  usesRealObservedPrice: boolean;
  effectivePriceTTC: number;
  unitEconomics: {
    revenueHT: number;
    directCostBeforeAdsEur: number;
    grossMarginBeforeAdsEur: number;
    maxAcceptableCpaEur: number;
    recommendedTargetCpaEur: number;
    netMarginAfterAdsEur: number;
    revenueHTPerHour: number;
    revenueTTCPerHour: number;
    stripeFeeEur: number;
    fuelRoundtripCostEur: number;
    laborCostEur: number;
  };
}

export default function AdminRentabilitePage() {
  const [services, setServices] = useState<ServiceProfitRow[]>([]);
  const [savedId, setSavedId] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/admin/profitability');
    if (res.ok) {
      const json = await res.json();
      setServices(json.services || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveRow = async (row: ServiceProfitRow) => {
    await fetch('/api/admin/profitability', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(row),
    });
    setSavedId(row.service_id);
    setTimeout(() => setSavedId(null), 2000);
    load();
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          Rentabilité Réelle par Prestation &amp; CPA Maximal Acceptable
        </h1>
        <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
          Ajustez vos coûts réels (main-d&apos;œuvre, durée terrain, déplacement, consommables, TVA) : le système recalcule automatiquement votre <strong>marge nette HT</strong>, votre <strong>CA par heure travaillée</strong> et le <strong>coût d&apos;acquisition Google Ads maximal (CPA Max)</strong> à ne jamais dépasser.
        </p>
      </div>

      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.81rem', minWidth: '1150px' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#475569', textAlign: 'left' }}>
            <tr>
              <th style={{ padding: '0.75rem' }}>Prestation (`STRIPE_CATALOG`)</th>
              <th style={{ padding: '0.75rem', textAlign: 'right' }}>Tarif TTC / HT</th>
              <th style={{ padding: '0.75rem', textAlign: 'center' }}>Durée (min)</th>
              <th style={{ padding: '0.75rem', textAlign: 'center' }}>Trajet (min)</th>
              <th style={{ padding: '0.75rem', textAlign: 'center' }}>MO (€/h)</th>
              <th style={{ padding: '0.75rem', textAlign: 'center' }}>Conso. (€)</th>
              <th style={{ padding: '0.75rem', textAlign: 'right' }}>Coûts Directs</th>
              <th style={{ padding: '0.75rem', textAlign: 'right' }}>Marge avant Ads</th>
              <th style={{ padding: '0.75rem', textAlign: 'right' }}>CPA Max / Cible</th>
              <th style={{ padding: '0.75rem', textAlign: 'right' }}>CA HT / heure</th>
              <th style={{ padding: '0.75rem', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s, idx) => {
              const u = s.unitEconomics;
              return (
                <tr key={s.service_id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '0.75rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A' }}>{s.catalog_name}</div>
                    <div style={{ fontSize: '0.72rem', color: s.usesRealObservedPrice ? '#059669' : '#64748B', fontWeight: 600 }}>
                      {s.usesRealObservedPrice
                        ? `✓ Moyenne réelle sur ${s.paidCount} vente(s)`
                        : 'Tarif catalogue officiel'}
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                    <div style={{ fontWeight: 800, color: '#0F172A' }}>{s.effectivePriceTTC.toFixed(2)} €</div>
                    <div style={{ fontSize: '0.73rem', color: '#64748B' }}>{u.revenueHT.toFixed(2)} € HT</div>
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                    <input
                      type="number"
                      value={s.default_duration_mins}
                      onChange={(e) => {
                        const copy = [...services];
                        copy[idx] = { ...s, default_duration_mins: Number(e.target.value) };
                        setServices(copy);
                      }}
                      style={{ width: '62px', padding: '0.35rem', borderRadius: '0.4rem', border: '1px solid #CBD5E1', textAlign: 'center' }}
                    />
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                    <input
                      type="number"
                      value={s.default_travel_mins}
                      onChange={(e) => {
                        const copy = [...services];
                        copy[idx] = { ...s, default_travel_mins: Number(e.target.value) };
                        setServices(copy);
                      }}
                      style={{ width: '62px', padding: '0.35rem', borderRadius: '0.4rem', border: '1px solid #CBD5E1', textAlign: 'center' }}
                    />
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                    <input
                      type="number"
                      value={s.hourly_labor_cost_eur}
                      onChange={(e) => {
                        const copy = [...services];
                        copy[idx] = { ...s, hourly_labor_cost_eur: Number(e.target.value) };
                        setServices(copy);
                      }}
                      style={{ width: '64px', padding: '0.35rem', borderRadius: '0.4rem', border: '1px solid #CBD5E1', textAlign: 'center' }}
                    />
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                    <input
                      type="number"
                      step="0.5"
                      value={s.consumables_cost_eur}
                      onChange={(e) => {
                        const copy = [...services];
                        copy[idx] = { ...s, consumables_cost_eur: Number(e.target.value) };
                        setServices(copy);
                      }}
                      style={{ width: '64px', padding: '0.35rem', borderRadius: '0.4rem', border: '1px solid #CBD5E1', textAlign: 'center' }}
                    />
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', color: '#475569' }}>
                    <div>{u.directCostBeforeAdsEur.toFixed(2)} €</div>
                    <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                      dont Stripe {u.stripeFeeEur.toFixed(2)} €
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', fontWeight: 800, color: u.grossMarginBeforeAdsEur > 0 ? '#059669' : '#DC2626' }}>
                    {u.grossMarginBeforeAdsEur.toFixed(2)} € HT
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                    <div style={{ fontWeight: 800, color: '#0091DA' }}>Max : {u.maxAcceptableCpaEur.toFixed(0)} €</div>
                    <div style={{ fontSize: '0.73rem', color: '#059669', fontWeight: 700 }}>
                      Cible : ≤ {u.recommendedTargetCpaEur.toFixed(0)} €
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', fontWeight: 700, color: '#0F172A' }}>
                    {u.revenueHTPerHour.toFixed(2)} €/h
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={() => saveRow(s)}
                      style={{
                        padding: '0.4rem 0.65rem',
                        borderRadius: '0.45rem',
                        border: 'none',
                        background: savedId === s.service_id ? '#10B981' : '#0F172A',
                        color: '#FFF',
                        fontWeight: 700,
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      {savedId === s.service_id ? <CheckCircle2 size={13} /> : <Save size={13} />}
                      {savedId === s.service_id ? 'OK' : 'MAJ'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
