'use client';

import React, { useEffect, useState } from 'react';
import { Phone, Mail, FileText, CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react';

interface BookingRow {
  id: string;
  stripe_session_id: string | null;
  service_id: string;
  service_name: string;
  composition: string | null;
  duration_mins: number;
  scheduled_date: string | null;
  time_slot: string | null;
  client_name: string;
  client_email: string | null;
  client_phone: string | null;
  client_address: string | null;
  client_postal_code: string | null;
  client_city: string | null;
  amount_quoted_ttc: number;
  amount_paid_ttc: number;
  amount_refunded_ttc: number;
  stripe_fee_eur: number;
  payment_status: string;
  intervention_status: string;
  acquisition_channel: string;
  invoice_pdf_url: string | null;
  booked_at: string;
}

export default function AdminReservationsPage() {
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'abandoned' | 'refunded'>('all');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/overview?from=2026-01-01&to=2027-12-31');
    if (res.ok) {
      const json = await res.json();
      setBookings(json.recentBookings || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updateInterventionStatus = async (bookingId: string, newStatus: string) => {
    const res = await fetch('/api/admin/calendar', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_status', bookingId, interventionStatus: newStatus }),
    });
    if (res.ok) load();
  };

  const filtered = bookings.filter((b) => {
    if (statusFilter === 'paid') return ['paid', 'partially_refunded'].includes(b.payment_status);
    if (statusFilter === 'abandoned') return ['expired', 'checkout_started', 'failed'].includes(b.payment_status);
    if (statusFilter === 'refunded') return b.payment_status === 'refunded';
    return true;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Réservations &amp; Parcours Checkout
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Suivi unifié des réservations confirmées Stripe, des interventions réalisées et des abandons de panier.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: `Toutes (${bookings.length})` },
            { id: 'paid', label: `Payées (${bookings.filter((b) => ['paid', 'partially_refunded'].includes(b.payment_status)).length})` },
            { id: 'abandoned', label: `Abandons Checkout (${bookings.filter((b) => ['expired', 'checkout_started', 'failed'].includes(b.payment_status)).length})` },
            { id: 'refunded', label: `Remboursées (${bookings.filter((b) => b.payment_status === 'refunded').length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setStatusFilter(t.id as typeof statusFilter)}
              style={{
                padding: '0.5rem 0.9rem',
                borderRadius: '0.55rem',
                border: '1px solid #CBD5E1',
                background: statusFilter === t.id ? '#0091DA' : '#FFF',
                color: statusFilter === t.id ? '#FFF' : '#334155',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              {t.label}
            </button>
          ))}
          <button
            type="button"
            onClick={load}
            style={{ padding: '0.5rem 0.85rem', borderRadius: '0.55rem', border: '1px solid #CBD5E1', background: '#FFF', cursor: 'pointer' }}
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>

      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: '940px' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#475569', textAlign: 'left' }}>
            <tr>
              <th style={{ padding: '0.85rem 1rem' }}>Date RDV / Créneau</th>
              <th style={{ padding: '0.85rem 1rem' }}>Client &amp; Adresse</th>
              <th style={{ padding: '0.85rem 1rem' }}>Prestation &amp; Durée</th>
              <th style={{ padding: '0.85rem 1rem' }}>Paiement Stripe</th>
              <th style={{ padding: '0.85rem 1rem' }}>Source</th>
              <th style={{ padding: '0.85rem 1rem' }}>Statut Intervention</th>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>
                  Chargement des réservations...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>
                  Aucune réservation dans ce filtre.
                </td>
              </tr>
            ) : (
              filtered.map((b) => {
                const isPaid = ['paid', 'partially_refunded'].includes(b.payment_status);
                return (
                  <tr key={b.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: 700, color: '#0F172A' }}>
                        {b.scheduled_date ? new Date(b.scheduled_date).toLocaleDateString('fr-FR') : 'Non planifié'}
                      </div>
                      <div style={{ fontSize: '0.77rem', color: '#64748B' }}>{b.time_slot || '—'}</div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: 700, color: '#0F172A' }}>{b.client_name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#475569' }}>
                        {[b.client_address, b.client_postal_code, b.client_city].filter(Boolean).join(', ')}
                      </div>
                      <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.2rem', fontSize: '0.76rem' }}>
                        {b.client_phone && (
                          <a href={`tel:${b.client_phone}`} style={{ color: '#0091DA', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                            <Phone size={12} /> {b.client_phone}
                          </a>
                        )}
                        {b.client_email && (
                          <a href={`mailto:${b.client_email}`} style={{ color: '#64748B', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                            <Mail size={12} /> {b.client_email}
                          </a>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ fontWeight: 700, color: '#0F172A' }}>{b.service_name}</div>
                      {b.composition && <div style={{ fontSize: '0.76rem', color: '#64748B' }}>{b.composition}</div>}
                      <div style={{ fontSize: '0.75rem', color: '#64748B' }}>⏱️ {b.duration_mins} min</div>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      {isPaid ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#ECFDF5', color: '#065F46', padding: '0.2rem 0.55rem', borderRadius: '999px', fontWeight: 700, fontSize: '0.76rem' }}>
                          <CheckCircle size={13} /> {Number(b.amount_paid_ttc).toFixed(2)} € TTC
                        </span>
                      ) : b.payment_status === 'refunded' ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#FEF2F2', color: '#991B1B', padding: '0.2rem 0.55rem', borderRadius: '999px', fontWeight: 700, fontSize: '0.76rem' }}>
                          <XCircle size={13} /> Remboursé ({Number(b.amount_refunded_ttc).toFixed(2)} €)
                        </span>
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#FFFBEB', color: '#92400E', padding: '0.2rem 0.55rem', borderRadius: '999px', fontWeight: 700, fontSize: '0.76rem' }}>
                          <Clock size={13} /> Abandon ({Number(b.amount_quoted_ttc).toFixed(2)} €)
                        </span>
                      )}
                      {b.stripe_fee_eur > 0 && (
                        <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: '2px' }}>
                          Frais Stripe : {Number(b.stripe_fee_eur).toFixed(2)} €
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.78rem', fontWeight: 600, color: '#334155' }}>
                      {b.acquisition_channel}
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <select
                        value={b.intervention_status}
                        onChange={(e) => updateInterventionStatus(b.id, e.target.value)}
                        style={{ padding: '0.35rem 0.5rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', fontSize: '0.78rem', fontWeight: 600 }}
                      >
                        <option value="scheduled">Planifiée</option>
                        <option value="completed">Réalisée ✅</option>
                        <option value="abandoned_checkout">Abandon paiement</option>
                        <option value="cancelled">Annulée</option>
                      </select>
                    </td>
                    <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                      {b.invoice_pdf_url && (
                        <a
                          href={b.invoice_pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '0.35rem 0.65rem',
                            borderRadius: '0.45rem',
                            background: '#F0F9FF',
                            color: '#006BA6',
                            fontWeight: 700,
                            fontSize: '0.76rem',
                          }}
                        >
                          <FileText size={13} /> Facture PDF
                        </a>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
