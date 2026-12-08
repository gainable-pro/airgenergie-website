'use client';

import React, { useEffect, useState } from 'react';
import { Send, CheckCircle2, ShieldCheck } from 'lucide-react';

interface EquipmentRow {
  id: string;
  customer_id: string;
  equipment_type: string;
  equipment_label: string;
  units_count: number;
  recommended_service_id: string;
  last_service_date: string | null;
  next_recommended_date: string | null;
  legal_deadline_date: string | null;
  last_reminder_sent_at: string | null;
  reminder_status: string;
}

interface CustomerRow {
  id: string;
  full_name: string;
  email: string | null;
  phone_display: string | null;
  city: string | null;
  marketing_opt_out: boolean;
}

export default function AdminFidelisationPage() {
  const [equipments, setEquipments] = useState<EquipmentRow[]>([]);
  const [customersMap, setCustomersMap] = useState<Record<string, CustomerRow>>({});
  const [summary, setSummary] = useState<{
    paidCustomersCount: number;
    recurringCustomersCount: number;
    recurringRatePct: number;
    avgLtvTTC: number;
    equipmentsTrackedCount: number;
  } | null>(null);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/admin/crm-retention');
    if (res.ok) {
      const json = await res.json();
      setEquipments(json.equipments || []);
      setSummary(json.summary || null);
      const map: Record<string, CustomerRow> = {};
      for (const c of json.customers || []) map[c.id] = c;
      setCustomersMap(map);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const sendReminder = async (eqId: string) => {
    setSendingId(eqId);
    setFeedback(null);
    const res = await fetch('/api/admin/crm-retention', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'send_retention_reminder', equipmentId: eqId }),
    });
    const json = await res.json();
    setSendingId(null);
    if (!res.ok) {
      setFeedback(`❌ ${json.error}`);
      return;
    }
    setFeedback('✅ Rappel d’entretien envoyé avec lien de réservation directe tracké et lien de désinscription RGPD.');
    load();
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          Fidélisation Client &amp; Échéancier d&apos;Entretien (CPA = 0 €)
        </h1>
        <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
          Suivi des équipements entretenus, échéances annuelles (+12 mois) et légales Décret n° 2020-912 (+24 mois) pour réduire progressivement votre dépendance publicitaire.
        </p>
      </div>

      {summary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Équipements CVC suivis</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginTop: '0.2rem' }}>{summary.equipmentsTrackedCount}</div>
          </div>
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Valeur Client Moyenne (LTV)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669', marginTop: '0.2rem' }}>{summary.avgLtvTTC.toFixed(2)} €</div>
          </div>
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Clients Récurrents</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0091DA', marginTop: '0.2rem' }}>
              {summary.recurringCustomersCount} ({summary.recurringRatePct} %)
            </div>
          </div>
        </div>
      )}

      <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '0.75rem', padding: '0.75rem 1rem', marginBottom: '1.25rem', fontSize: '0.82rem', color: '#065F46', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <ShieldCheck size={17} />
        <span>
          <strong>Conformité RGPD / CNIL :</strong> Chaque e-mail de rappel inclut un lien direct vers `/reservation-en-ligne/[service]` pré-sélectionné ainsi qu&apos;un en-tête `List-Unsubscribe` et un lien de désinscription en 1 clic.
        </span>
      </div>

      {feedback && (
        <div style={{ background: '#F0F9FF', border: '1px solid #BAE6FD', color: '#0C4A6E', padding: '0.8rem 1rem', borderRadius: '0.75rem', marginBottom: '1rem', fontSize: '0.84rem', fontWeight: 700 }}>
          {feedback}
        </div>
      )}

      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', minWidth: '900px' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#475569' }}>
            <tr>
              <th style={{ padding: '0.8rem 1rem' }}>Client &amp; Ville</th>
              <th style={{ padding: '0.8rem 1rem' }}>Équipement entretenu</th>
              <th style={{ padding: '0.8rem 1rem' }}>Dernier Entretien</th>
              <th style={{ padding: '0.8rem 1rem' }}>Prochain Recommandé (12m)</th>
              <th style={{ padding: '0.8rem 1rem' }}>Limite Décret 2020-912 (24m)</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>Rappel E-mail</th>
            </tr>
          </thead>
          <tbody>
            {equipments.map((eq) => {
              const cust = customersMap[eq.customer_id];
              const canEmail = Boolean(cust?.email) && !cust?.marketing_opt_out;
              return (
                <tr key={eq.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A' }}>{cust?.full_name || 'Client'}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                      {cust?.city || '13'} • {cust?.email || 'Pas d’email'}
                    </div>
                  </td>
                  <td style={{ padding: '0.8rem 1rem', fontWeight: 600 }}>{eq.equipment_label}</td>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    {eq.last_service_date ? new Date(eq.last_service_date).toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td style={{ padding: '0.8rem 1rem', fontWeight: 700, color: '#0091DA' }}>
                    {eq.next_recommended_date ? new Date(eq.next_recommended_date).toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td style={{ padding: '0.8rem 1rem', color: '#475569' }}>
                    {eq.legal_deadline_date ? new Date(eq.legal_deadline_date).toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>
                    {cust?.marketing_opt_out ? (
                      <span style={{ fontSize: '0.75rem', color: '#DC2626', fontWeight: 700 }}>Désinscrit RGPD</span>
                    ) : eq.reminder_status === 'sent' ? (
                      <span style={{ fontSize: '0.76rem', color: '#059669', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={14} /> Envoyé
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!canEmail || sendingId === eq.id}
                        onClick={() => sendReminder(eq.id)}
                        style={{
                          padding: '0.4rem 0.75rem',
                          borderRadius: '0.45rem',
                          border: 'none',
                          background: canEmail ? '#0091DA' : '#CBD5E1',
                          color: '#FFF',
                          fontWeight: 700,
                          fontSize: '0.76rem',
                          cursor: canEmail ? 'pointer' : 'not-allowed',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Send size={12} /> {sendingId === eq.id ? 'Envoi...' : 'Envoyer rappel'}
                      </button>
                    )}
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
