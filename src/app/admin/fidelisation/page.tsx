'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Send,
  CheckCircle2,
  ShieldCheck,
  Eye,
  CalendarClock,
  RefreshCw,
  X,
  Sparkles,
  Ban,
} from 'lucide-react';
import {
  buildMaintenanceReminderEmail,
  formatFrenchDate,
  isEligibleMaintenanceEquipment,
} from '@/lib/maintenance-reminders';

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
  unsubscribe_token?: string | null;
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
    eligibleEquipmentsCount?: number;
  } | null>(null);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [syncingStripe, setSyncingStripe] = useState(false);
  const [runningDue, setRunningDue] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [filterMode, setFilterMode] = useState<'eligible' | 'all'>('eligible');
  const [previewEquipmentId, setPreviewEquipmentId] = useState<string | null>(null);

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

  const enrichedRows = useMemo(() => {
    return equipments.map((eq) => {
      const cust = customersMap[eq.customer_id] || {
        id: eq.customer_id,
        full_name: 'Client',
        email: null,
        phone_display: null,
        city: null,
        marketing_opt_out: false,
      };
      const built = buildMaintenanceReminderEmail(eq, cust, 'https://www.airgenergie.fr');
      return { eq, cust, built };
    });
  }, [equipments, customersMap]);

  const eligibleRows = useMemo(() => enrichedRows.filter((r) => r.built.eligible), [enrichedRows]);
  const excludedCount = enrichedRows.length - eligibleRows.length;
  const dueNowCount = useMemo(
    () =>
      eligibleRows.filter(
        (r) => r.built.schedule.isDueNow && Boolean(r.cust.email) && !r.cust.marketing_opt_out
      ).length,
    [eligibleRows]
  );

  const displayedRows = filterMode === 'eligible' ? eligibleRows : enrichedRows;

  const previewRow = useMemo(
    () => (previewEquipmentId ? enrichedRows.find((r) => r.eq.id === previewEquipmentId) || null : null),
    [previewEquipmentId, enrichedRows]
  );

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
    setFeedback('✅ Rappel d’entretien personnalisé envoyé avec lien de réservation direct et désinscription RGPD.');
    setPreviewEquipmentId(null);
    load();
  };

  const syncStripeFullYear = async () => {
    setSyncingStripe(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/crm-retention', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'sync_stripe_full_year' }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback(`❌ ${json.error || 'Erreur lors de la synchronisation Stripe'}`);
      } else {
        setFeedback(
          `✅ Synchronisation Stripe (12 derniers mois) terminée : ${json.syncedPaid} réservations payées importées sur ${json.scanned} sessions analysées.`
        );
        await load();
      }
    } catch {
      setFeedback('❌ Erreur réseau lors de la synchronisation Stripe.');
    } finally {
      setSyncingStripe(false);
    }
  };

  const runDueRemindersNow = async () => {
    setRunningDue(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/crm-retention', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'run_due_reminders' }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback(`❌ ${json.error}`);
      } else {
        setFeedback(`✅ Envoi automatique exécuté : ${json.sentCount} rappel(s) arrivé(s) à échéance J-2 mois envoyé(s).`);
        await load();
      }
    } finally {
      setRunningDue(false);
    }
  };

  return (
    <div>
      {/* Header + Actions */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Fidélisation Client &amp; Planificateur d&apos;Entretien (CPA = 0 €)
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Envoi automatique programmé <strong>2 mois avant la date anniversaire</strong> pour les entretiens uniquement (règle <strong>Curatif → Préventif</strong> active).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            disabled={syncingStripe}
            onClick={syncStripeFullYear}
            style={{
              padding: '0.55rem 0.95rem',
              borderRadius: '0.55rem',
              border: '1px solid #CBD5E1',
              background: '#FFF',
              color: '#0F172A',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: syncingStripe ? 'wait' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            <RefreshCw size={14} />
            {syncingStripe ? 'Sync Stripe (12 mois)...' : 'Synchroniser Stripe (année complète)'}
          </button>

          {dueNowCount > 0 && (
            <button
              type="button"
              disabled={runningDue}
              onClick={runDueRemindersNow}
              style={{
                padding: '0.55rem 0.95rem',
                borderRadius: '0.55rem',
                border: 'none',
                background: '#FF6B00',
                color: '#FFF',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: runningDue ? 'wait' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <Send size={14} />
              {runningDue ? 'Envoi en cours...' : `Envoyer les ${dueNowCount} rappel(s) dus`}
            </button>
          )}
        </div>
      </div>

      {/* KPIs */}
      {summary && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Entretiens programmés (J-2 mois)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#4F46E5', marginTop: '0.2rem' }}>
              {eligibleRows.length}
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748B', marginLeft: '0.4rem' }}>
                ({excludedCount} diag/hors-entretien exclus)
              </span>
            </div>
          </div>
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Valeur Client Moyenne (LTV)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669', marginTop: '0.2rem' }}>
              {summary.avgLtvTTC.toFixed(2)} €
            </div>
          </div>
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Clients Récurrents</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0091DA', marginTop: '0.2rem' }}>
              {summary.recurringCustomersCount} ({summary.recurringRatePct} %)
            </div>
          </div>
          <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B' }}>Prêts à partir aujourd&apos;hui</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: dueNowCount > 0 ? '#EA580C' : '#0F172A', marginTop: '0.2rem' }}>
              {dueNowCount}
            </div>
          </div>
        </div>
      )}

      {/* Bandeau Règle Automatique + RGPD */}
      <div
        style={{
          background: '#EEF2FF',
          border: '1px solid #C7D2FE',
          borderRadius: '0.75rem',
          padding: '0.85rem 1rem',
          marginBottom: '0.85rem',
          fontSize: '0.82rem',
          color: '#312E81',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.6rem',
        }}
      >
        <CalendarClock size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Règle automatique active (Cron quotidien 09h/10h) :</strong> chaque client ayant réservé un <strong>entretien</strong> (préventif, curatif, bi/tri-split, gainable, console, PAC, VRV, VMC) reçoit automatiquement un e-mail personnalisé à son prénom <strong>2 mois avant sa date anniversaire</strong> (+10 mois). Les <strong>Diagnostics / Devis / Dépannages</strong> sont automatiquement exclus. Pour toute réservation en <strong>Curatif</strong>, le mail propose automatiquement le <strong>forfait Préventif (156 € TTC)</strong> car le gros nettoyage a déjà été fait l&apos;an dernier.
        </div>
      </div>

      <div
        style={{
          background: '#ECFDF5',
          border: '1px solid #A7F3D0',
          borderRadius: '0.75rem',
          padding: '0.7rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.8rem',
          color: '#065F46',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <ShieldCheck size={16} />
        <span>
          <strong>Conformité RGPD / CNIL :</strong> lien direct `/reservation-en-ligne/[service]` pré-sélectionné, en-tête `List-Unsubscribe` et désinscription en 1 clic.
        </span>
      </div>

      {feedback && (
        <div
          style={{
            background: '#F0F9FF',
            border: '1px solid #BAE6FD',
            color: '#0C4A6E',
            padding: '0.8rem 1rem',
            borderRadius: '0.75rem',
            marginBottom: '1rem',
            fontSize: '0.84rem',
            fontWeight: 700,
          }}
        >
          {feedback}
        </div>
      )}

      {/* Onglets de filtre */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.85rem' }}>
        <button
          type="button"
          onClick={() => setFilterMode('eligible')}
          style={{
            padding: '0.45rem 0.9rem',
            borderRadius: '999px',
            border: filterMode === 'eligible' ? 'none' : '1px solid #CBD5E1',
            background: filterMode === 'eligible' ? '#0F172A' : '#FFF',
            color: filterMode === 'eligible' ? '#FFF' : '#475569',
            fontWeight: 700,
            fontSize: '0.78rem',
            cursor: 'pointer',
          }}
        >
          Entretiens programmés ({eligibleRows.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterMode('all')}
          style={{
            padding: '0.45rem 0.9rem',
            borderRadius: '999px',
            border: filterMode === 'all' ? 'none' : '1px solid #CBD5E1',
            background: filterMode === 'all' ? '#0F172A' : '#FFF',
            color: filterMode === 'all' ? '#FFF' : '#475569',
            fontWeight: 700,
            fontSize: '0.78rem',
            cursor: 'pointer',
          }}
        >
          Tout afficher avec Diagnostics exclus ({enrichedRows.length})
        </button>
      </div>

      {/* Tableau */}
      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', minWidth: '1020px' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#475569' }}>
            <tr>
              <th style={{ padding: '0.8rem 1rem' }}>Client &amp; Ville</th>
              <th style={{ padding: '0.8rem 1rem' }}>Dernière Prestation &amp; Règle</th>
              <th style={{ padding: '0.8rem 1rem' }}>Dernier Entretien</th>
              <th style={{ padding: '0.8rem 1rem' }}>Envoi Auto (J-2 mois)</th>
              <th style={{ padding: '0.8rem 1rem' }}>Anniversaire (12m)</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>Aperçu &amp; Envoi</th>
            </tr>
          </thead>
          <tbody>
            {displayedRows.map(({ eq, cust, built }) => {
              const isEligible = isEligibleMaintenanceEquipment(eq);
              const canEmail = isEligible && Boolean(cust?.email) && !cust?.marketing_opt_out;
              const daysUntil = built.schedule.daysUntilSend;

              return (
                <tr
                  key={eq.id}
                  style={{
                    borderBottom: '1px solid #F1F5F9',
                    opacity: isEligible ? 1 : 0.58,
                    background: isEligible ? '#FFF' : '#F8FAFC',
                  }}
                >
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A' }}>{cust?.full_name || 'Client'}</div>
                    <div style={{ fontSize: '0.74rem', color: '#64748B' }}>
                      {cust?.city || '13'} • {cust?.email || 'Pas d’email'}
                    </div>
                  </td>

                  <td style={{ padding: '0.8rem 1rem' }}>
                    <div style={{ fontWeight: 600, color: '#0F172A' }}>{eq.equipment_label}</div>
                    {!isEligible ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          marginTop: '4px',
                          padding: '2px 7px',
                          borderRadius: '999px',
                          background: '#FEE2E2',
                          color: '#991B1B',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                        }}
                      >
                        <Ban size={11} /> Exclu (hors entretien)
                      </span>
                    ) : built.isCurativeToPreventive ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          marginTop: '4px',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          background: '#FEF3C7',
                          color: '#92400E',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                        }}
                      >
                        <Sparkles size={11} /> Curatif → Propose Préventif (156 €)
                      </span>
                    ) : (
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: '4px',
                          fontSize: '0.71rem',
                          color: '#0369A1',
                          fontWeight: 600,
                        }}
                      >
                        → {built.targetServiceLabel}
                      </span>
                    )}
                  </td>

                  <td style={{ padding: '0.8rem 1rem' }}>
                    {eq.last_service_date ? formatFrenchDate(eq.last_service_date) : '—'}
                  </td>

                  <td style={{ padding: '0.8rem 1rem' }}>
                    {!isEligible ? (
                      <span style={{ color: '#94A3B8', fontSize: '0.76rem' }}>Non programmé</span>
                    ) : eq.reminder_status === 'sent' ? (
                      <span style={{ color: '#059669', fontWeight: 700, fontSize: '0.78rem' }}>
                        Envoyé le {formatFrenchDate(eq.last_reminder_sent_at)}
                      </span>
                    ) : (
                      <div>
                        <div style={{ fontWeight: 800, color: built.schedule.isDueNow ? '#EA580C' : '#4F46E5' }}>
                          {formatFrenchDate(built.schedule.scheduledSendDateISO)}
                        </div>
                        <div style={{ fontSize: '0.71rem', color: '#64748B' }}>
                          {daysUntil === null
                            ? 'Date manquante'
                            : daysUntil <= 0
                              ? 'Échéance atteinte'
                              : `Programmé dans ${daysUntil} j`}
                        </div>
                      </div>
                    )}
                  </td>

                  <td style={{ padding: '0.8rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0091DA' }}>
                      {formatFrenchDate(built.schedule.anniversaryDateISO)}
                    </div>
                    <div style={{ fontSize: '0.71rem', color: '#64748B' }}>
                      Décret 24m : {eq.legal_deadline_date ? formatFrenchDate(eq.legal_deadline_date) : '—'}
                    </div>
                  </td>

                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>
                    {!isEligible ? (
                      <span style={{ fontSize: '0.74rem', color: '#94A3B8', fontWeight: 600 }}>Ignoré</span>
                    ) : cust?.marketing_opt_out ? (
                      <span style={{ fontSize: '0.75rem', color: '#DC2626', fontWeight: 700 }}>Désinscrit RGPD</span>
                    ) : (
                      <div style={{ display: 'inline-flex', gap: '0.45rem', alignItems: 'center' }}>
                        <button
                          type="button"
                          onClick={() => setPreviewEquipmentId(eq.id)}
                          style={{
                            padding: '0.4rem 0.65rem',
                            borderRadius: '0.45rem',
                            border: '1px solid #CBD5E1',
                            background: '#FFF',
                            color: '#0F172A',
                            fontWeight: 700,
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <Eye size={13} /> Aperçu
                        </button>

                        {eq.reminder_status === 'sent' ? (
                          <span
                            style={{
                              fontSize: '0.75rem',
                              color: '#059669',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '0.35rem 0.55rem',
                            }}
                          >
                            <CheckCircle2 size={14} /> Envoyé
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={!canEmail || sendingId === eq.id}
                            onClick={() => sendReminder(eq.id)}
                            style={{
                              padding: '0.4rem 0.7rem',
                              borderRadius: '0.45rem',
                              border: 'none',
                              background: canEmail ? '#0091DA' : '#CBD5E1',
                              color: '#FFF',
                              fontWeight: 700,
                              fontSize: '0.75rem',
                              cursor: canEmail ? 'pointer' : 'not-allowed',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                          >
                            <Send size={12} /> {sendingId === eq.id ? 'Envoi...' : 'Envoyer'}
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal Aperçu du Mail Programmé */}
      {previewRow && (
        <div
          onClick={() => setPreviewEquipmentId(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FFF',
              borderRadius: '1rem',
              maxWidth: '720px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 20px 50px rgba(15, 23, 42, 0.25)',
            }}
          >
            <div
              style={{
                padding: '1rem 1.25rem',
                borderBottom: '1px solid #E2E8F0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>
                  Aperçu du mail programmé — {previewRow.cust.full_name}
                </h2>
                <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '2px' }}>
                  Envoi automatique prévu le <strong>{formatFrenchDate(previewRow.built.schedule.scheduledSendDateISO)}</strong> (2 mois avant l&apos;anniversaire du {formatFrenchDate(previewRow.built.schedule.anniversaryDateISO)})
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewEquipmentId(null)}
                style={{
                  border: 'none',
                  background: '#F1F5F9',
                  borderRadius: '0.5rem',
                  padding: '0.4rem',
                  cursor: 'pointer',
                  color: '#475569',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: '1rem 1.25rem', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: '0.8rem', color: '#334155', display: 'grid', gap: '0.35rem' }}>
              <div><strong>À :</strong> {previewRow.cust.email || 'Aucun e-mail'}</div>
              <div><strong>Objet :</strong> {previewRow.built.subject}</div>
              <div>
                <strong>Règle appliquée :</strong>{' '}
                {previewRow.built.isCurativeToPreventive ? (
                  <span style={{ color: '#92400E', fontWeight: 700 }}>
                    Curatif l&apos;an dernier → Proposition Entretien Préventif (156 € TTC)
                  </span>
                ) : (
                  <span style={{ color: '#0369A1', fontWeight: 700 }}>
                    Renouvellement {previewRow.built.targetServiceLabel}
                  </span>
                )}
              </div>
              <div style={{ wordBreak: 'break-all' }}>
                <strong>Lien de réservation pré-sélectionné :</strong>{' '}
                <a href={previewRow.built.bookingUrl} target="_blank" rel="noreferrer" style={{ color: '#0091DA' }}>
                  {previewRow.built.bookingUrl}
                </a>
              </div>
            </div>

            <div style={{ padding: '1.25rem', background: '#F1F5F9' }}>
              <div dangerouslySetInnerHTML={{ __html: previewRow.built.html }} />
            </div>

            <div
              style={{
                padding: '0.9rem 1.25rem',
                borderTop: '1px solid #E2E8F0',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '0.6rem',
              }}
            >
              <button
                type="button"
                onClick={() => setPreviewEquipmentId(null)}
                style={{
                  padding: '0.5rem 0.9rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #CBD5E1',
                  background: '#FFF',
                  color: '#475569',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                Fermer
              </button>
              {previewRow.eq.reminder_status !== 'sent' && previewRow.cust.email && !previewRow.cust.marketing_opt_out && (
                <button
                  type="button"
                  disabled={sendingId === previewRow.eq.id}
                  onClick={() => sendReminder(previewRow.eq.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    background: '#0091DA',
                    color: '#FFF',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <Send size={13} /> {sendingId === previewRow.eq.id ? 'Envoi...' : 'Envoyer maintenant'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
