'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Calendar as CalIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';

interface BookingItem {
  id: string;
  scheduled_date: string;
  time_slot: string;
  client_name: string;
  client_email?: string | null;
  client_phone: string;
  client_address: string;
  client_postal_code: string;
  client_city: string;
  service_name: string;
  duration_mins: number;
  amount_paid_ttc: number;
  stripe_fee_eur?: number | null;
  stripe_session_id?: string | null;
  stripe_receipt_url?: string | null;
  payment_status: string;
  intervention_status: string;
  acquisition_channel: string;
  internal_notes?: string | null;
}

interface GcalEventItem {
  id: string;
  summary: string;
  location: string;
  start: string;
  end: string;
  isAllDay: boolean;
  isNonBlockingApprentice: boolean;
  stripeSessionId?: string | null;
}

interface CalendarResponse {
  sourceOfTruth: {
    availabilityAuthority: string;
    financialMetadataAuthority: string;
    travelBufferMinutes: number;
  };
  calendarConnected: boolean;
  calendarWarning: string | null;
  bookings: BookingItem[];
  googleCalendarEvents: GcalEventItem[];
  capacity14d: {
    totalOpenableSlots14d: number;
    totalFreeSlots14d: number;
    fillRate14dPct: number;
    adPressureRecommendation: string;
    days: Array<{ date: string; totalSlots: number; freeSlots: number; freeLabels: string[] }>;
  };
}

type SelectedDetail =
  | { kind: 'booking'; item: BookingItem }
  | { kind: 'gcal'; item: GcalEventItem }
  | null;

const WEEKDAYS_FR = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function toIsoDate(year: number, monthIndex0: number, day: number): string {
  return `${year}-${pad2(monthIndex0 + 1)}-${pad2(day)}`;
}

function formatHourRange(ev: GcalEventItem): string {
  if (ev.isAllDay) return 'Journée';
  if (ev.start.includes('T')) {
    const s = ev.start.slice(11, 16);
    const e = ev.end.includes('T') ? ev.end.slice(11, 16) : '';
    return e ? `${s} - ${e}` : s;
  }
  return '';
}

export default function AdminCalendrierPage() {
  const now = new Date();
  const [viewMode, setViewMode] = useState<'month' | 'list'>('month');
  const [currentYear, setCurrentYear] = useState<number>(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(now.getMonth()); // 0..11
  const [data, setData] = useState<CalendarResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<SelectedDetail>(null);

  const todayIso = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;

  const load = useCallback(async () => {
    setLoading(true);
    // Charger de 7 jours avant le 1er du mois jusqu'à 7 jours après la fin du mois
    const firstOfMonth = new Date(Date.UTC(currentYear, currentMonth, 1));
    const lastOfMonth = new Date(Date.UTC(currentYear, currentMonth + 1, 0));
    const rangeStart = new Date(firstOfMonth.getTime() - 7 * 86400000).toISOString().slice(0, 10);
    const rangeEnd = new Date(lastOfMonth.getTime() + 7 * 86400000).toISOString().slice(0, 10);
    const res = await fetch(`/api/admin/calendar?start=${rangeStart}&end=${rangeEnd}`);
    if (res.ok) {
      setData(await res.json());
    }
    setLoading(false);
  }, [currentYear, currentMonth]);

  useEffect(() => {
    load();
  }, [load]);

  const paidOrScheduled = useMemo(
    () =>
      (data?.bookings || []).filter(
        (b) => ['paid', 'partially_refunded'].includes(b.payment_status) || Number(b.amount_paid_ttc) === 0
      ),
    [data]
  );

  // Construire les 42 cases (6 semaines) de la grille mensuelle Lundi -> Dimanche
  const calendarCells = useMemo(() => {
    const firstDay = new Date(Date.UTC(currentYear, currentMonth, 1));
    const daysInMonth = new Date(Date.UTC(currentYear, currentMonth + 1, 0)).getUTCDate();
    // 0=Dimanche -> décalage pour Lundi=0 ... Dimanche=6
    const startOffset = (firstDay.getUTCDay() + 6) % 7;
    const prevMonthLastDate = new Date(Date.UTC(currentYear, currentMonth, 0)).getUTCDate();

    const cells: Array<{ iso: string; dayNum: number; inCurrentMonth: boolean; isSunday: boolean }> = [];
    for (let i = 0; i < 42; i++) {
      let y = currentYear;
      let m = currentMonth;
      let d = 1;
      let inCurrentMonth = true;

      if (i < startOffset) {
        inCurrentMonth = false;
        d = prevMonthLastDate - startOffset + i + 1;
        m = currentMonth - 1;
        if (m < 0) {
          m = 11;
          y = currentYear - 1;
        }
      } else if (i >= startOffset + daysInMonth) {
        inCurrentMonth = false;
        d = i - (startOffset + daysInMonth) + 1;
        m = currentMonth + 1;
        if (m > 11) {
          m = 0;
          y = currentYear + 1;
        }
      } else {
        d = i - startOffset + 1;
      }

      cells.push({
        iso: toIsoDate(y, m, d),
        dayNum: d,
        inCurrentMonth,
        isSunday: i % 7 === 6,
      });
    }
    return cells;
  }, [currentYear, currentMonth]);

  // Indexer les réservations Stripe et événements Google Calendar par date ISO
  const eventsByDate = useMemo(() => {
    const map: Record<string, { bookings: BookingItem[]; gcal: GcalEventItem[] }> = {};
    const bookingSessionIds = new Set<string>();

    for (const b of paidOrScheduled) {
      if (!b.scheduled_date) continue;
      if (b.stripe_session_id) bookingSessionIds.add(b.stripe_session_id);
      if (!map[b.scheduled_date]) map[b.scheduled_date] = { bookings: [], gcal: [] };
      map[b.scheduled_date].bookings.push(b);
    }

    for (const ev of data?.googleCalendarEvents || []) {
      const evDate = ev.start.slice(0, 10);
      if (!evDate) continue;
      // Éviter le doublon visuel si l'événement Google Calendar correspond déjà à une réservation Stripe affichée
      if (ev.stripeSessionId && bookingSessionIds.has(ev.stripeSessionId)) continue;
      const existingBookings = map[evDate]?.bookings || [];
      const isDuplicateName = existingBookings.some(
        (b) => b.client_name && ev.summary.toLowerCase().includes(b.client_name.toLowerCase().split(' ')[0])
      );
      if (isDuplicateName) continue;

      if (!map[evDate]) map[evDate] = { bookings: [], gcal: [] };
      map[evDate].gcal.push(ev);
    }

    return map;
  }, [paidOrScheduled, data]);

  const monthTitle = new Date(Date.UTC(currentYear, currentMonth, 1)).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const goPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentYear((y) => y - 1);
      setCurrentMonth(11);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentYear((y) => y + 1);
      setCurrentMonth(0);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth());
  };

  const monthIsoPrefix = `${currentYear}-${pad2(currentMonth + 1)}`;
  const monthBookings = paidOrScheduled.filter((b) => b.scheduled_date?.startsWith(monthIsoPrefix));

  return (
    <div>
      {/* BARRE DE NAVIGATION STYLE GOOGLE AGENDA */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CalIcon size={24} color="#0091DA" /> Agenda des Réservations
          </h1>
          <p style={{ fontSize: '0.84rem', color: '#64748B', margin: '0.2rem 0 0 0' }}>
            Cliquez sur une réservation dans le calendrier pour voir tous les détails (téléphone, adresse Google Maps, tarif Stripe, source).
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={goToday}
            style={{
              padding: '0.5rem 0.9rem',
              borderRadius: '0.5rem',
              border: '1px solid #CBD5E1',
              background: '#FFF',
              color: '#0F172A',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            Aujourd&apos;hui
          </button>

          <div style={{ display: 'inline-flex', alignItems: 'center', background: '#FFF', border: '1px solid #CBD5E1', borderRadius: '0.5rem', overflow: 'hidden' }}>
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Mois précédent"
              style={{ padding: '0.45rem 0.65rem', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              <ChevronLeft size={18} color="#334155" />
            </button>
            <span style={{ padding: '0 0.85rem', fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', textTransform: 'capitalize', minWidth: '140px', textAlign: 'center' }}>
              {monthTitle}
            </span>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Mois suivant"
              style={{ padding: '0.45rem 0.65rem', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              <ChevronRight size={18} color="#334155" />
            </button>
          </div>

          <div style={{ display: 'inline-flex', border: '1px solid #CBD5E1', borderRadius: '0.5rem', overflow: 'hidden' }}>
            <button
              type="button"
              onClick={() => setViewMode('month')}
              style={{
                padding: '0.5rem 0.85rem',
                border: 'none',
                background: viewMode === 'month' ? '#0091DA' : '#FFF',
                color: viewMode === 'month' ? '#FFF' : '#334155',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Mois
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              style={{
                padding: '0.5rem 0.85rem',
                border: 'none',
                borderLeft: '1px solid #CBD5E1',
                background: viewMode === 'list' ? '#0091DA' : '#FFF',
                color: viewMode === 'list' ? '#FFF' : '#334155',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Liste ({monthBookings.length})
            </button>
          </div>

          <button
            type="button"
            onClick={load}
            title="Actualiser"
            style={{ padding: '0.5rem 0.7rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', background: '#FFF', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
          >
            <RefreshCw size={15} color="#334155" />
          </button>
        </div>
      </div>

      {/* BANDEAU SYNTHÈSE RAPIDE + LÉGENDE COULEURS */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          background: '#F0F9FF',
          border: '1px solid #BAE6FD',
          borderRadius: '0.85rem',
          padding: '0.75rem 1.1rem',
          marginBottom: '1.15rem',
          fontSize: '0.8rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap', color: '#0C4A6E', fontWeight: 700 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShieldCheck size={16} color="#0091DA" />
            {monthBookings.length} réservation(s) payée(s) sur {monthTitle}
          </span>
          {data?.capacity14d && (
            <span>
              • Remplissage 14j : <strong>{data.capacity14d.fillRate14dPct} %</strong> ({data.capacity14d.totalFreeSlots14d} créneaux libres)
            </span>
          )}
          <span style={{ color: data?.calendarConnected ? '#059669' : '#D97706' }}>
            {data?.calendarConnected ? '🟢 Google Calendar synchronisé' : `⚠️ ${data?.calendarWarning || 'Non connecté'}`}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.74rem', fontWeight: 700 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#065F46' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#059669', display: 'inline-block' }} />
            Réservation Stripe
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#0369A1' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#0284C7', display: 'inline-block' }} />
            Google Calendar
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#64748B' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#CBD5E1', display: 'inline-block' }} />
            Apprenti (non bloquant)
          </span>
        </div>
      </div>

      {/* VUE GRILLE MENSUELLE STYLE GOOGLE AGENDA */}
      {viewMode === 'month' ? (
        <div style={{ background: '#FFF', border: '1px solid #CBD5E1', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 2px 10px rgba(15,23,42,0.04)' }}>
          {/* En-tête jours de la semaine */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', borderBottom: '1px solid #CBD5E1', background: '#F8FAFC' }}>
            {WEEKDAYS_FR.map((dayLabel, idx) => (
              <div
                key={dayLabel}
                style={{
                  padding: '0.6rem 0.5rem',
                  textAlign: 'center',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: idx === 6 ? '#DC2626' : '#475569',
                  borderRight: idx < 6 ? '1px solid #E2E8F0' : 'none',
                }}
              >
                {dayLabel}
              </div>
            ))}
          </div>

          {/* 42 cases (6 semaines) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))' }}>
            {calendarCells.map((cell, idx) => {
              const dayEvents = eventsByDate[cell.iso] || { bookings: [], gcal: [] };
              const isToday = cell.iso === todayIso;
              return (
                <div
                  key={cell.iso}
                  style={{
                    minHeight: '118px',
                    padding: '0.4rem',
                    borderRight: idx % 7 !== 6 ? '1px solid #E2E8F0' : 'none',
                    borderBottom: idx < 35 ? '1px solid #E2E8F0' : 'none',
                    background: !cell.inCurrentMonth
                      ? '#F8FAFC'
                      : cell.isSunday
                      ? '#FEF2F2'
                      : isToday
                      ? '#F0F9FF'
                      : '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.28rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.1rem' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '24px',
                        height: '24px',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: isToday ? 900 : 700,
                        background: isToday ? '#0091DA' : 'transparent',
                        color: isToday ? '#FFFFFF' : !cell.inCurrentMonth ? '#94A3B8' : cell.isSunday ? '#DC2626' : '#0F172A',
                      }}
                    >
                      {cell.dayNum}
                    </span>
                    {dayEvents.bookings.length > 0 && (
                      <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#059669' }}>
                        {dayEvents.bookings.reduce((a, b) => a + Number(b.amount_paid_ttc || 0), 0).toFixed(0)} €
                      </span>
                    )}
                  </div>

                  {/* Pastilles réservations Stripe */}
                  {dayEvents.bookings.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelected({ kind: 'booking', item: b })}
                      title={`${b.time_slot || ''} — ${b.client_name} — ${b.service_name} (${Number(b.amount_paid_ttc).toFixed(0)} €)`}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        border: 'none',
                        borderLeft: '3px solid #047857',
                        borderRadius: '0.35rem',
                        padding: '0.25rem 0.35rem',
                        background: '#ECFDF5',
                        color: '#065F46',
                        fontSize: '0.71rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <strong>{(b.time_slot || '').slice(0, 5)}</strong> {b.client_name} · {Number(b.amount_paid_ttc).toFixed(0)}€
                    </button>
                  ))}

                  {/* Pastilles événements Google Calendar */}
                  {dayEvents.gcal.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setSelected({ kind: 'gcal', item: ev })}
                      title={`${formatHourRange(ev)} — ${ev.summary}`}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        border: 'none',
                        borderLeft: `3px solid ${ev.isNonBlockingApprentice ? '#94A3B8' : '#0284C7'}`,
                        borderRadius: '0.35rem',
                        padding: '0.22rem 0.35rem',
                        background: ev.isNonBlockingApprentice ? '#F1F5F9' : '#E0F2FE',
                        color: ev.isNonBlockingApprentice ? '#475569' : '#0C4A6E',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {ev.start.includes('T') ? <strong>{ev.start.slice(11, 16)} </strong> : ''}
                      {ev.summary}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* VUE LISTE DÉTAILLÉE DU MOIS */
        <div style={{ background: '#FFF', border: '1px solid #CBD5E1', borderRadius: '1rem', padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: '0 0 1rem 0', textTransform: 'capitalize' }}>
            Toutes les réservations de {monthTitle} ({monthBookings.length})
          </h3>
          {loading ? (
            <p style={{ color: '#64748B', fontSize: '0.86rem' }}>Chargement...</p>
          ) : monthBookings.length === 0 ? (
            <p style={{ color: '#64748B', fontSize: '0.86rem' }}>Aucune réservation payée sur ce mois.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {monthBookings.map((b) => (
                <div
                  key={b.id}
                  onClick={() => setSelected({ kind: 'booking', item: b })}
                  style={{
                    border: '1px solid #E2E8F0',
                    borderLeft: '4px solid #059669',
                    borderRadius: '0.75rem',
                    padding: '0.9rem 1rem',
                    background: '#F8FAFC',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.92rem' }}>
                      📅 {b.scheduled_date} • ⏰ {b.time_slot || 'Créneau à confirmer'} — {b.client_name}
                    </span>
                    <span style={{ background: '#ECFDF5', color: '#065F46', fontWeight: 800, fontSize: '0.78rem', padding: '0.2rem 0.65rem', borderRadius: '999px' }}>
                      {Number(b.amount_paid_ttc).toFixed(2)} € TTC
                    </span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#006BA6', fontWeight: 700, marginTop: '0.25rem' }}>
                    🔧 {b.service_name} ({b.duration_mins} min) • Source : {b.acquisition_channel}
                  </div>
                  <div style={{ fontSize: '0.81rem', color: '#334155', marginTop: '0.25rem' }}>
                    📍 {[b.client_address, b.client_postal_code, b.client_city].filter(Boolean).join(', ')} • 📞 {b.client_phone}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MODALE DÉTAIL COMME GOOGLE AGENDA */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            zIndex: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FFFFFF',
              borderRadius: '1.1rem',
              maxWidth: '520px',
              width: '100%',
              padding: '1.5rem',
              boxShadow: '0 20px 50px rgba(15, 23, 42, 0.25)',
              borderTop: `5px solid ${selected.kind === 'booking' ? '#059669' : '#0284C7'}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', color: selected.kind === 'booking' ? '#059669' : '#0284C7' }}>
                  {selected.kind === 'booking' ? '✅ Réservation Stripe confirmée' : '📅 Événement Google Calendar'}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0F172A', margin: '0.25rem 0 0 0' }}>
                  {selected.kind === 'booking' ? selected.item.client_name : selected.item.summary}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                style={{ border: 'none', background: '#F1F5F9', borderRadius: '999px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={16} color="#334155" />
              </button>
            </div>

            {selected.kind === 'booking' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem', color: '#1E293B' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <Clock size={16} color="#0091DA" />
                  <span>
                    {new Date(`${selected.item.scheduled_date}T00:00:00Z`).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}{' '}
                    • <strong>{selected.item.time_slot || 'Créneau à confirmer'}</strong> ({selected.item.duration_mins} min)
                  </span>
                </div>

                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.85rem' }}>
                  <div style={{ fontWeight: 800, color: '#006BA6', fontSize: '0.94rem' }}>🔧 {selected.item.service_name}</div>
                  <div style={{ marginTop: '0.35rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ background: '#ECFDF5', color: '#065F46', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.8rem' }}>
                      Payé : {Number(selected.item.amount_paid_ttc).toFixed(2)} € TTC
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#475569' }}>
                      Statut : <strong>{selected.item.intervention_status}</strong>
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#475569' }}>
                      Source : <strong>{selected.item.acquisition_channel}</strong>
                    </span>
                  </div>
                </div>

                {selected.item.client_phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Phone size={15} color="#0091DA" />
                    <a href={`tel:${selected.item.client_phone}`} style={{ color: '#0091DA', fontWeight: 800, textDecoration: 'none' }}>
                      {selected.item.client_phone}
                    </a>
                  </div>
                )}

                {selected.item.client_email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Mail size={15} color="#0091DA" />
                    <a href={`mailto:${selected.item.client_email}`} style={{ color: '#0F172A', fontWeight: 600, textDecoration: 'none' }}>
                      {selected.item.client_email}
                    </a>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <MapPin size={15} color="#0091DA" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <div>{[selected.item.client_address, selected.item.client_postal_code, selected.item.client_city].filter(Boolean).join(', ')}</div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        [selected.item.client_address, selected.item.client_postal_code, selected.item.client_city].filter(Boolean).join(' ')
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: '0.78rem', color: '#0091DA', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '0.2rem' }}
                    >
                      Ouvrir l&apos;itinéraire Google Maps <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                {selected.item.internal_notes && (
                  <div style={{ fontSize: '0.8rem', color: '#475569', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '0.6rem', padding: '0.6rem 0.75rem' }}>
                    <strong>Note :</strong> {selected.item.internal_notes}
                  </div>
                )}

                {selected.item.stripe_receipt_url && (
                  <a
                    href={selected.item.stripe_receipt_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      marginTop: '0.3rem',
                      padding: '0.6rem 1rem',
                      borderRadius: '0.6rem',
                      background: '#0F172A',
                      color: '#FFF',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      textDecoration: 'none',
                      textAlign: 'center',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    Ouvrir le reçu / facture Stripe <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: '#1E293B' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <Clock size={16} color="#0284C7" />
                  <span>
                    {selected.item.start.slice(0, 10)} • {formatHourRange(selected.item)}
                  </span>
                </div>
                {selected.item.location && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <MapPin size={15} color="#0284C7" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <div>
                      <div>{selected.item.location}</div>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.item.location)}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: '0.78rem', color: '#0284C7', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '0.2rem' }}
                      >
                        Ouvrir dans Google Maps <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                )}
                {selected.item.isNonBlockingApprentice && (
                  <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                    ℹ️ Événement identifié comme non bloquant (Apprenti / Alternance).
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
