'use client';

import React, { useEffect, useState } from 'react';
import { CreditCard, RefreshCw, ExternalLink, ShieldCheck } from 'lucide-react';

interface PaymentRecord {
  id: string;
  stripe_session_id: string;
  service_name: string;
  client_name: string;
  client_city: string;
  amount_paid_ttc: number;
  amount_ht: number;
  amount_refunded_ttc: number;
  stripe_fee_eur: number;
  amount_net_collected_eur: number;
  payment_status: string;
  acquisition_channel: string;
  invoice_pdf_url: string | null;
  booked_at: string;
}

export default function AdminPaiementsPage() {
  const [rows, setRows] = useState<PaymentRecord[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/overview?from=2026-01-01&to=2027-12-31');
    if (res.ok) {
      const json = await res.json();
      setRows((json.recentBookings || []).filter((b: PaymentRecord) => Number(b.amount_paid_ttc) > 0 || b.payment_status === 'refunded'));
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const syncStripeNow = async () => {
    setSyncing(true);
    try {
      await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'sync_stripe_live' }),
      });
      await load();
    } finally {
      setSyncing(false);
    }
  };

  const totalGross = rows.reduce((a, r) => a + Number(r.amount_paid_ttc || 0), 0);
  const totalRefunds = rows.reduce((a, r) => a + Number(r.amount_refunded_ttc || 0), 0);
  const totalFees = rows.reduce((a, r) => a + Number(r.stripe_fee_eur || 0), 0);
  const totalNet = rows.reduce((a, r) => a + Number(r.amount_net_collected_eur || 0), 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Paiements &amp; Réconciliation Stripe Live
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Rapprochement automatique serveur (Webhooks signés + Balance Transactions) : Client ↔ Prestation ↔ Paiement ↔ Frais Stripe ↔ Source.
          </p>
        </div>

        <button
          type="button"
          onClick={syncStripeNow}
          disabled={syncing}
          style={{
            padding: '0.6rem 1.05rem',
            borderRadius: '0.6rem',
            border: 'none',
            background: '#0091DA',
            color: '#FFF',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: syncing ? 'not-allowed' : 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          <RefreshCw size={15} />
          {syncing ? 'Synchronisation Stripe Live...' : 'Re-synchroniser Stripe Live'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Brut TTC Facturé Stripe', val: `${totalGross.toFixed(2)} €`, color: '#0F172A' },
          { label: 'Remboursements Déduits', val: `-${totalRefunds.toFixed(2)} €`, color: '#DC2626' },
          { label: 'Frais Stripe Réels Prélevés', val: `-${totalFees.toFixed(2)} €`, color: '#D97706' },
          { label: 'Net Réellement Encaissé', val: `${totalNet.toFixed(2)} €`, color: '#059669' },
        ].map((card) => (
          <div key={card.label} style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.9rem', padding: '1.1rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748B' }}>{card.label}</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: card.color, marginTop: '0.25rem' }}>{card.val}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '0.75rem', padding: '0.75rem 1rem', marginBottom: '1.25rem', fontSize: '0.82rem', color: '#065F46', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <ShieldCheck size={17} />
        <span>
          <strong>Sécurité anti-fausse conversion active :</strong> Seuls les paiements confirmés côté serveur par Stripe (`payment_status = paid`) sont comptabilisés. Une simple visite de `/booking/success` n&apos;est jamais comptée.
        </span>
      </div>

      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: '880px' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#475569', textAlign: 'left' }}>
            <tr>
              <th style={{ padding: '0.8rem 1rem' }}>Date Paiement</th>
              <th style={{ padding: '0.8rem 1rem' }}>Client &amp; Ville</th>
              <th style={{ padding: '0.8rem 1rem' }}>Prestation</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>TTC</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>HT (TVA 20%)</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>Frais Stripe</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>Net Encaissé</th>
              <th style={{ padding: '0.8rem 1rem' }}>Statut</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>Facture</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>
                  Chargement des transactions Stripe...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>
                  Aucun paiement enregistré.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    {new Date(r.booked_at).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A' }}>{r.client_name}</div>
                    <div style={{ fontSize: '0.76rem', color: '#64748B' }}>{r.client_city}</div>
                  </td>
                  <td style={{ padding: '0.8rem 1rem', fontWeight: 600 }}>{r.service_name}</td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right', fontWeight: 700 }}>
                    {Number(r.amount_paid_ttc).toFixed(2)} €
                  </td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right', color: '#475569' }}>
                    {Number(r.amount_ht).toFixed(2)} €
                  </td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right', color: '#D97706' }}>
                    -{Number(r.stripe_fee_eur).toFixed(2)} €
                  </td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right', fontWeight: 800, color: '#059669' }}>
                    {Number(r.amount_net_collected_eur).toFixed(2)} €
                  </td>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <span
                      style={{
                        padding: '0.2rem 0.55rem',
                        borderRadius: '999px',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        background: r.payment_status === 'refunded' ? '#FEF2F2' : '#ECFDF5',
                        color: r.payment_status === 'refunded' ? '#991B1B' : '#065F46',
                      }}
                    >
                      {r.payment_status === 'refunded' ? 'Remboursé' : 'Encaissé'}
                    </span>
                  </td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>
                    {r.invoice_pdf_url ? (
                      <a href={r.invoice_pdf_url} target="_blank" rel="noopener noreferrer" style={{ color: '#0091DA', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CreditCard size={13} /> PDF <ExternalLink size={12} />
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
