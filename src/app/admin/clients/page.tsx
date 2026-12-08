'use client';

import React, { useEffect, useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

interface CustomerRow {
  id: string;
  full_name: string;
  email: string | null;
  phone_display: string | null;
  street_address: string | null;
  postal_code: string | null;
  city: string | null;
  distance_km_from_miramas: number;
  first_acquisition_channel: string;
  total_bookings_count: number;
  paid_bookings_count: number;
  ltv_net_ttc: number;
  last_booking_at: string | null;
  marketing_opt_out: boolean;
}

export default function AdminClientsPage() {
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/crm-retention')
      .then((r) => r.json())
      .then((j) => setCustomers(j.customers || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return (
      !q ||
      c.full_name.toLowerCase().includes(q) ||
      (c.city || '').toLowerCase().includes(q) ||
      (c.email || '').toLowerCase().includes(q) ||
      (c.phone_display || '').includes(q)
    );
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Base Clients 360° &amp; Valeur Client (LTV)
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Enrichissement automatique à chaque réservation Stripe confirmée (historique des paiements, distance depuis Miramas et canal d&apos;origine).
          </p>
        </div>

        <input
          type="search"
          placeholder="Rechercher nom, ville, téléphone, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '300px', padding: '0.6rem 0.9rem', borderRadius: '0.6rem', border: '1px solid #CBD5E1', fontSize: '0.85rem' }}
        />
      </div>

      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: '880px' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#475569' }}>
            <tr>
              <th style={{ padding: '0.8rem 1rem' }}>Client</th>
              <th style={{ padding: '0.8rem 1rem' }}>Commune &amp; Distance Miramas</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'center' }}>Interventions Payées</th>
              <th style={{ padding: '0.8rem 1rem', textAlign: 'right' }}>Valeur LTV Nette TTC</th>
              <th style={{ padding: '0.8rem 1rem' }}>Source Initiale</th>
              <th style={{ padding: '0.8rem 1rem' }}>Dernière Activité</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>
                  Chargement des clients...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: '#64748B' }}>
                  Aucun client correspondant.
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A' }}>{c.full_name}</div>
                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.76rem', marginTop: '2px' }}>
                      {c.phone_display && (
                        <a href={`tel:${c.phone_display}`} style={{ color: '#0091DA', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                          <Phone size={12} /> {c.phone_display}
                        </a>
                      )}
                      {c.email && (
                        <a href={`mailto:${c.email}`} style={{ color: '#64748B', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                          <Mail size={12} /> {c.email}
                        </a>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <div style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={13} color="#0091DA" /> {c.city || '—'}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748B' }}>~{c.distance_km_from_miramas} km de Miramas</div>
                  </td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'center', fontWeight: 700 }}>
                    {c.paid_bookings_count} / {c.total_bookings_count}
                  </td>
                  <td style={{ padding: '0.8rem 1rem', textAlign: 'right', fontWeight: 800, color: '#059669' }}>
                    {Number(c.ltv_net_ttc).toFixed(2)} €
                  </td>
                  <td style={{ padding: '0.8rem 1rem', fontSize: '0.78rem', color: '#334155' }}>
                    {c.first_acquisition_channel}
                  </td>
                  <td style={{ padding: '0.8rem 1rem', fontSize: '0.8rem', color: '#64748B' }}>
                    {c.last_booking_at ? new Date(c.last_booking_at).toLocaleDateString('fr-FR') : '—'}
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
