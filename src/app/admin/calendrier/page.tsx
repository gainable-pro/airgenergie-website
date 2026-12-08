'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Calendar as CalIcon, Clock, MapPin, Phone, RefreshCw, ShieldCheck } from 'lucide-react';

interface CalendarResponse {
  sourceOfTruth: {
    availabilityAuthority: string;
    financialMetadataAuthority: string;
    travelBufferMinutes: number;
  };
  calendarConnected: boolean;
  calendarWarning: string | null;
  bookings: Array<{
    id: string;
    scheduled_date: string;
    time_slot: string;
    client_name: string;
    client_phone: string;
    client_address: string;
    client_postal_code: string;
    client_city: string;
    service_name: string;
    duration_mins: number;
    amount_paid_ttc: number;
    payment_status: string;
    intervention_status: string;
    acquisition_channel: string;
  }>;
  googleCalendarEvents: Array<{
    id: string;
    summary: string;
    location: string;
    start: string;
    end: string;
    isAllDay: boolean;
    isNonBlockingApprentice: boolean;
  }>;
  capacity14d: {
    totalOpenableSlots14d: number;
    totalFreeSlots14d: number;
    fillRate14dPct: number;
    adPressureRecommendation: string;
    days: Array<{ date: string; totalSlots: number; freeSlots: number; freeLabels: string[] }>;
  };
}

export default function AdminCalendrierPage() {
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month' | 'list'>('week');
  const [anchorDate, setAnchorDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [data, setData] = useState<CalendarResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const startObj = new Date(`${anchorDate}T00:00:00Z`);
    const rangeStart = new Date(startObj.getTime() - 15 * 86400000).toISOString().slice(0, 10);
    const rangeEnd = new Date(startObj.getTime() + 35 * 86400000).toISOString().slice(0, 10);
    const res = await fetch(`/api/admin/calendar?start=${rangeStart}&end=${rangeEnd}`);
    if (res.ok) {
      setData(await res.json());
    }
    setLoading(false);
  }, [anchorDate]);

  useEffect(() => {
    load();
  }, [load]);

  const paidOrScheduled = (data?.bookings || []).filter(
    (b) => ['paid', 'partially_refunded'].includes(b.payment_status) || b.amount_paid_ttc === 0
  );

  // Filtrer selon la vue choisie (Journée / Semaine / Mois / Liste)
  const visibleBookings = paidOrScheduled.filter((b) => {
    if (!b.scheduled_date) return viewMode === 'list';
    if (viewMode === 'day') return b.scheduled_date === anchorDate;
    if (viewMode === 'week') {
      const a = new Date(`${anchorDate}T00:00:00Z`).getTime();
      const t = new Date(`${b.scheduled_date}T00:00:00Z`).getTime();
      return t >= a - 2 * 86400000 && t <= a + 6 * 86400000;
    }
    if (viewMode === 'month') return b.scheduled_date.slice(0, 7) === anchorDate.slice(0, 7);
    return true;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Calendrier Opérationnel &amp; Disponibilités Google Calendar
          </h1>
          <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Source de référence officielle des disponibilités : <strong>{data?.sourceOfTruth.availabilityAuthority || 'Google Calendar (airgenergie@gmail.com)'}</strong> (tampon déplacement {data?.sourceOfTruth.travelBufferMinutes ?? 25} min).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="date"
            value={anchorDate}
            onChange={(e) => setAnchorDate(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
          />
          {[
            { id: 'day', label: 'Journée' },
            { id: 'week', label: 'Semaine' },
            { id: 'month', label: 'Mois' },
            { id: 'list', label: 'Liste des interventions' },
          ].map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setViewMode(v.id as typeof viewMode)}
              style={{
                padding: '0.5rem 0.85rem',
                borderRadius: '0.5rem',
                border: '1px solid #CBD5E1',
                background: viewMode === v.id ? '#0091DA' : '#FFF',
                color: viewMode === v.id ? '#FFF' : '#334155',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              {v.label}
            </button>
          ))}
          <button
            type="button"
            onClick={load}
            style={{ padding: '0.5rem 0.75rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', background: '#FFF', cursor: 'pointer' }}
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>

      {/* JAUGE DE DISPONIBILITÉS J+14 -> STRATÉGIE PUBLICITAIRE */}
      {data?.capacity14d && (
        <div
          style={{
            background: '#F0F9FF',
            border: '1px solid #BAE6FD',
            borderRadius: '1rem',
            padding: '1.2rem 1.35rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, color: '#0C4A6E' }}>
              <ShieldCheck size={19} color="#0091DA" />
              <span>
                Remplissage Planning 14 jours : {data.capacity14d.fillRate14dPct} % ({data.capacity14d.totalFreeSlots14d} créneaux de 2h disponibles sur {data.capacity14d.totalOpenableSlots14d})
              </span>
            </div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: data.calendarConnected ? '#059669' : '#D97706' }}>
              {data.calendarConnected ? '🟢 Synchronisé en direct avec Google Calendar' : `⚠️ ${data.calendarWarning}`}
            </span>
          </div>
          <p style={{ margin: '0 0 0.85rem 0', fontSize: '0.85rem', color: '#0369A1', fontWeight: 600 }}>
            💡 {data.capacity14d.adPressureRecommendation}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '0.45rem' }}>
            {data.capacity14d.days.slice(0, 12).map((d) => (
              <div
                key={d.date}
                style={{
                  background: '#FFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '0.55rem',
                  padding: '0.45rem 0.6rem',
                  fontSize: '0.75rem',
                }}
              >
                <div style={{ fontWeight: 700, color: '#0F172A' }}>
                  {new Date(d.date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}
                </div>
                <div style={{ color: d.freeSlots > 0 ? '#059669' : '#DC2626', fontWeight: 700 }}>
                  {d.freeSlots} / 4 libres
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VUE DES INTERVENTIONS & ÉVÉNEMENTS GOOGLE CALENDAR */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '1.25rem' }}>
        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.9rem' }}>
            Interventions Réservées ({visibleBookings.length}) — Vue {viewMode.toUpperCase()}
          </h3>
          {loading ? (
            <p style={{ color: '#64748B', fontSize: '0.86rem' }}>Chargement du planning...</p>
          ) : visibleBookings.length === 0 ? (
            <p style={{ color: '#64748B', fontSize: '0.86rem' }}>Aucune intervention réservée sur cette fenêtre.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {visibleBookings.map((b) => (
                <div
                  key={b.id}
                  style={{
                    border: '1px solid #E2E8F0',
                    borderLeft: '4px solid #0091DA',
                    borderRadius: '0.75rem',
                    padding: '0.85rem 1rem',
                    background: '#F8FAFC',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.9rem' }}>
                      {b.scheduled_date} • {b.time_slot || 'Créneau à préciser'}
                    </span>
                    <span style={{ background: '#ECFDF5', color: '#065F46', fontSize: '0.74rem', fontWeight: 800, padding: '0.15rem 0.55rem', borderRadius: '999px' }}>
                      {Number(b.amount_paid_ttc).toFixed(2)} € ({b.payment_status})
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, color: '#006BA6', fontSize: '0.86rem', marginTop: '0.25rem' }}>
                    🔧 {b.service_name} ({b.duration_mins} min) — Statut : {b.intervention_status}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#334155', marginTop: '0.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <span>👤 <strong>{b.client_name}</strong></span>
                    {b.client_phone && (
                      <a href={`tel:${b.client_phone}`} style={{ color: '#0091DA', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <Phone size={12} /> {b.client_phone}
                      </a>
                    )}
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                      <MapPin size={12} /> {[b.client_address, b.client_postal_code, b.client_city].filter(Boolean).join(', ')}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#64748B', marginTop: '0.25rem' }}>
                    Source d&apos;acquisition : <strong>{b.acquisition_channel}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Événements directs lus sur Google Calendar airgenergie@gmail.com */}
        <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <CalIcon size={18} color="#0091DA" /> Agenda Google Calendar en Direct (`airgenergie@gmail.com`)
          </h3>
          {(data?.googleCalendarEvents || []).length === 0 ? (
            <p style={{ color: '#64748B', fontSize: '0.86rem' }}>Aucun événement Google Calendar sur la période affichée.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '540px', overflowY: 'auto' }}>
              {data!.googleCalendarEvents.map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    padding: '0.7rem 0.9rem',
                    borderRadius: '0.65rem',
                    border: '1px solid #E2E8F0',
                    background: ev.isNonBlockingApprentice ? '#F8FAFC' : '#FFFFFF',
                    opacity: ev.isNonBlockingApprentice ? 0.68 : 1,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.84rem', fontWeight: 700, color: '#0F172A' }}>
                    <span>{ev.summary}</span>
                    {ev.isNonBlockingApprentice && (
                      <span style={{ fontSize: '0.68rem', background: '#E2E8F0', color: '#475569', padding: '0.1rem 0.45rem', borderRadius: '999px' }}>
                        Non bloquant (Apprenti/BTS)
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.77rem', color: '#64748B', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Clock size={12} />
                    <span>
                      {ev.start.slice(0, 16).replace('T', ' ')} → {ev.end.slice(0, 16).replace('T', ' ')}
                    </span>
                  </div>
                  {ev.location && (
                    <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.15rem' }}>📍 {ev.location}</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
