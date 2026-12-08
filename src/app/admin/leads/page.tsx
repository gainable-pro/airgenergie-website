'use client';

import React, { useEffect, useState } from 'react';
import { Check, Clock, Phone, RefreshCw } from 'lucide-react';

interface LeadRow {
  id: number;
  created_at: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  service_type: string | null;
  message: string | null;
  status: string | null;
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/crm-retention');
    if (res.ok) {
      const json = await res.json();
      setLeads(json.leads || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const updateStatus = async (id: number, newStatus: string) => {
    await fetch('/api/admin/crm-retention', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_lead_status', leadId: id, status: newStatus }),
    });
    fetchLeads();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Historique des Demandes &amp; Leads ({leads.length})
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Accès authentifié serveur à l&apos;ensemble des demandes enregistrées dans `public.leads`.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchLeads}
          style={{ padding: '0.55rem 0.95rem', borderRadius: '0.55rem', border: '1px solid #CBD5E1', background: '#FFF', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <RefreshCw size={15} /> Actualiser
        </button>
      </div>

      <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: '820px' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
            <tr>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'left', color: '#64748B' }}>DATE</th>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'left', color: '#64748B' }}>CLIENT</th>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'left', color: '#64748B' }}>VILLE / ADRESSE</th>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'left', color: '#64748B' }}>SERVICE</th>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'left', color: '#64748B' }}>STATUT</th>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'right', color: '#64748B' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ padding: '2rem', textAlign: 'center' }}>
                  Chargement...
                </td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '2rem', textAlign: 'center' }}>
                  Aucun lead pour le moment.
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    {new Date(lead.created_at).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A' }}>{lead.full_name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748B' }}>{lead.phone}</div>
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>{lead.city}</td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span style={{ background: '#F1F5F9', color: '#334155', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 600 }}>
                      {lead.service_type || 'Demande'}
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    {lead.status === 'new' || lead.status === 'nouveau' ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#D97706', fontWeight: 'bold' }}>
                        <Clock size={14} /> À traiter
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#059669', fontWeight: 'bold' }}>
                        <Check size={14} /> {lead.status === 'payé' ? 'Payé Stripe' : 'Traité'}
                      </span>
                    )}
                  </td>
                  <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                    {(lead.status === 'new' || lead.status === 'nouveau') && (
                      <button
                        type="button"
                        onClick={() => updateStatus(lead.id, 'contacted')}
                        title="Marquer comme traité"
                        style={{ background: '#22C55E', color: 'white', border: 'none', padding: '0.45rem', borderRadius: '6px', cursor: 'pointer', marginRight: '0.4rem' }}
                      >
                        <Check size={15} />
                      </button>
                    )}
                    {lead.phone && (
                      <a
                        href={`tel:${lead.phone}`}
                        title="Appeler"
                        style={{ display: 'inline-block', background: '#0F172A', color: 'white', padding: '0.45rem', borderRadius: '6px' }}
                      >
                        <Phone size={15} />
                      </a>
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
