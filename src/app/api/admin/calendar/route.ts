import { NextRequest, NextResponse } from 'next/server';
import { applyRefreshedAdminCookies, logAdminAudit, verifyAdminRequest } from '@/lib/admin-auth';
import {
  cancelCalendarEvent,
  getCalendarId,
  listCalendarEventsRange,
  rescheduleCalendarEvent,
  TRAVEL_BUFFER_MINUTES,
} from '@/lib/calendar';

const STANDARD_SLOTS = [
  { id: '08:00', label: '08:00 - 10:00', startH: 8, endH: 10 },
  { id: '10:00', label: '10:00 - 12:00', startH: 10, endH: 12 },
  { id: '14:00', label: '14:00 - 16:00', startH: 14, endH: 16 },
  { id: '16:00', label: '16:00 - 18:00', startH: 16, endH: 18 },
];

export async function GET(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const sp = request.nextUrl.searchParams;
  const today = new Date().toISOString().slice(0, 10);
  const defaultEnd = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
  const start = sp.get('start') || today;
  const end = sp.get('end') || defaultEnd;

  const { data: dbBookings } = await ctx.db
    .from('am_bookings')
    .select('*')
    .gte('scheduled_date', start)
    .lte('scheduled_date', end)
    .order('scheduled_date', { ascending: true });

  let gcalEvents: Array<{
    id: string;
    summary: string;
    location: string;
    start: string;
    end: string;
    isAllDay: boolean;
    isNonBlockingApprentice: boolean;
    stripeSessionId: string | null;
  }> = [];
  let calendarConnected = false;
  let calendarWarning: string | null = null;

  try {
    const rawEvents = await listCalendarEventsRange(start, end);
    calendarConnected = true;
    gcalEvents = rawEvents
      .filter((ev) => ev.status !== 'cancelled')
      .map((ev) => {
        const sum = (ev.summary || '').toLowerCase();
        const desc = (ev.description || '').toLowerCase();
        const nonBlocking =
          ev.transparency === 'transparent' ||
          sum.includes('apprenti') ||
          sum.includes('alternan') ||
          sum.includes('bts') ||
          desc.includes('non bloquant');
        return {
          id: ev.id || '',
          summary: ev.summary || 'Événement agenda',
          location: ev.location || '',
          start: ev.start?.dateTime || ev.start?.date || '',
          end: ev.end?.dateTime || ev.end?.date || '',
          isAllDay: Boolean(ev.start?.date && !ev.start?.dateTime),
          isNonBlockingApprentice: nonBlocking,
          stripeSessionId: ev.extendedProperties?.private?.stripe_session_id || null,
        };
      });
  } catch (err: unknown) {
    calendarWarning = err instanceof Error ? err.message : 'Google Calendar non joignable';
  }

  // Calcul du taux de remplissage et des créneaux disponibles sur les 14 prochains jours ouvrables
  const next14Days: Array<{ date: string; totalSlots: number; freeSlots: number; freeLabels: string[] }> = [];
  let totalOpenableSlots14d = 0;
  let totalFreeSlots14d = 0;

  for (let i = 1; i <= 14; i++) {
    const dObj = new Date(Date.now() + i * 86400000);
    if (dObj.getUTCDay() === 0) continue; // Dimanche fermé
    const dStr = dObj.toISOString().slice(0, 10);
    const dayBlocking = gcalEvents.filter(
      (ev) => !ev.isNonBlockingApprentice && ev.start.slice(0, 10) <= dStr && ev.end.slice(0, 10) >= dStr
    );
    const hasAllDay = dayBlocking.some((ev) => ev.isAllDay && dStr >= ev.start.slice(0, 10) && dStr < ev.end.slice(0, 10));

    const freeLabels: string[] = [];
    for (const slot of STANDARD_SLOTS) {
      totalOpenableSlots14d++;
      if (hasAllDay) continue;
      const slotBusy = dayBlocking.some((ev) => {
        if (ev.isAllDay) return true;
        const evStart = new Date(ev.start);
        const evEnd = new Date(ev.end);
        const sStart = new Date(`${dStr}T${String(slot.startH).padStart(2, '0')}:00:00`);
        const sEnd = new Date(`${dStr}T${String(slot.endH).padStart(2, '0')}:00:00`);
        return sStart < evEnd && sEnd > evStart;
      });
      if (!slotBusy) {
        totalFreeSlots14d++;
        freeLabels.push(slot.label);
      }
    }
    next14Days.push({ date: dStr, totalSlots: 4, freeSlots: freeLabels.length, freeLabels });
  }

  const fillRate14dPct =
    totalOpenableSlots14d > 0
      ? Math.round(((totalOpenableSlots14d - totalFreeSlots14d) / totalOpenableSlots14d) * 1000) / 10
      : 0;

  const adPressureRecommendation =
    fillRate14dPct < 45
      ? 'Pression Ads HAUTE recommandée : nombreux créneaux libres sous 14j — pousser PAC Air/Eau (270 €), Entretien Clim (156–380 €), VMC (230 €) et Diagnostic (100 €).'
      : fillRate14dPct < 80
      ? 'Pression Ads ÉQUILIBRÉE : planning bien alimenté — concentrer le budget sur les forfaits à forte marge horaire (PAC Air/Eau 270 €, Gainable 220 €, Bi/Tri-split).'
      : 'Planning > 80 % rempli : réduire le CPC max sur les petites prestations éloignées et privilégier la proximité Miramas/Salon/Istres.';

  const res = NextResponse.json({
    sourceOfTruth: {
      availabilityAuthority: `Google Calendar (${getCalendarId()})`,
      financialMetadataAuthority: 'Supabase (am_bookings + Stripe Live)',
      travelBufferMinutes: TRAVEL_BUFFER_MINUTES,
    },
    calendarConnected,
    calendarWarning,
    bookings: dbBookings || [],
    googleCalendarEvents: gcalEvents,
    capacity14d: {
      totalOpenableSlots14d,
      totalFreeSlots14d,
      fillRate14dPct,
      adPressureRecommendation,
      days: next14Days,
    },
  });

  return applyRefreshedAdminCookies(res, ctx);
}

export async function PATCH(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });

  const body = await request.json();

  if (body.action === 'update_status' && body.bookingId) {
    const { error } = await ctx.db
      .from('am_bookings')
      .update({
        intervention_status: body.interventionStatus,
        funnel_step: body.interventionStatus === 'completed' ? 8 : body.interventionStatus === 'cancelled' ? 9 : 7,
      })
      .eq('id', body.bookingId);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'UPDATE_INTERVENTION_STATUS', 'am_bookings', body.bookingId, {
      interventionStatus: body.interventionStatus,
    });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  if (body.action === 'reschedule' && body.bookingId && body.newDate && body.newTimeSlot) {
    const { data: bk } = await ctx.db.from('am_bookings').select('*').eq('id', body.bookingId).single();
    if (!bk) return NextResponse.json({ error: 'Réservation introuvable' }, { status: 404 });

    if (bk.google_calendar_event_id) {
      await rescheduleCalendarEvent({
        eventId: bk.google_calendar_event_id,
        newDate: body.newDate,
        newTimeSlot: body.newTimeSlot,
        durationMins: bk.duration_mins,
      }).catch((e) => console.warn('Calendar reschedule notice:', e));
    }

    await ctx.db
      .from('am_bookings')
      .update({
        scheduled_date: body.newDate,
        time_slot: body.newTimeSlot,
        slot_start_time: body.newTimeSlot.split('-')[0]?.trim() || '08:00',
      })
      .eq('id', body.bookingId);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'RESCHEDULE_BOOKING', 'am_bookings', body.bookingId, {
      newDate: body.newDate,
      newTimeSlot: body.newTimeSlot,
    });
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  if (body.action === 'cancel_event' && body.bookingId) {
    const { data: bk } = await ctx.db.from('am_bookings').select('*').eq('id', body.bookingId).single();
    if (bk?.google_calendar_event_id) {
      await cancelCalendarEvent(bk.google_calendar_event_id).catch(() => {});
    }
    await ctx.db
      .from('am_bookings')
      .update({ intervention_status: 'cancelled', funnel_step: 9 })
      .eq('id', body.bookingId);

    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'CANCEL_BOOKING_EVENT', 'am_bookings', body.bookingId);
    return applyRefreshedAdminCookies(NextResponse.json({ ok: true }), ctx);
  }

  return NextResponse.json({ error: 'Action invalide' }, { status: 400 });
}
