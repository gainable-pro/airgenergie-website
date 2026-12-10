import type { SupabaseClient } from '@supabase/supabase-js';

function addMonthsISO(isoDate: string, months: number): string {
  const d = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate.slice(0, 10);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

function normalizeServiceKey(serviceId: string | null | undefined, serviceName: string | null | undefined): string {
  const id = (serviceId || '').trim().toLowerCase();
  if (id) return id;
  return (serviceName || 'entretien')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 60) || 'preventive';
}

/**
 * Synchronise automatiquement TOUTES les réservations payées de `am_bookings`
 * (historiques antérieures + nouvelles réservations) vers `am_customer_equipments`.
 * - Crée l'équipement si absent (ex: réservations de janv./févr./mai/juin 2026)
 * - Si un client refait une nouvelle réservation plus récente, met à jour les dates
 *   et remet `reminder_status = 'scheduled'` pour programmer le renouvellement de l'an prochain.
 */
export async function syncBookingsToEquipments(db: SupabaseClient): Promise<{
  inserted: number;
  updated: number;
}> {
  const [bookingsRes, equipmentsRes, customersRes] = await Promise.all([
    db
      .from('am_bookings')
      .select(
        'id, customer_id, service_id, service_name, scheduled_date, booked_at, client_name, client_email, client_phone, client_city, payment_status, intervention_status'
      )
      .in('payment_status', ['paid', 'partially_refunded'])
      .neq('intervention_status', 'cancelled')
      .order('scheduled_date', { ascending: true }),
    db.from('am_customer_equipments').select('*'),
    db.from('am_customers').select('id, email, full_name'),
  ]);

  if (bookingsRes.error || equipmentsRes.error || customersRes.error) {
    return { inserted: 0, updated: 0 };
  }

  const bookings = bookingsRes.data || [];
  const equipments = equipmentsRes.data || [];
  const customers = customersRes.data || [];

  const customerByEmail = new Map<string, string>();
  for (const c of customers) {
    if (c.email) customerByEmail.set(String(c.email).trim().toLowerCase(), c.id);
  }

  // Index des équipements existants par (customer_id, equipment_type/service_id)
  const existingByKey = new Map<string, any>();
  for (const eq of equipments) {
    const k1 = `${eq.customer_id}::${normalizeServiceKey(eq.equipment_type, eq.equipment_label)}`;
    const k2 = `${eq.customer_id}::${normalizeServiceKey(eq.recommended_service_id, eq.equipment_label)}`;
    existingByKey.set(k1, eq);
    existingByKey.set(k2, eq);
  }

  // Regrouper par (customer_id, serviceKey) en gardant la réservation la plus récente
  const latestByPair = new Map<
    string,
    {
      customerId: string;
      serviceKey: string;
      serviceName: string;
      serviceDateISO: string;
    }
  >();

  for (const b of bookings) {
    let customerId: string | null = b.customer_id || null;
    const normEmail = b.client_email ? String(b.client_email).trim().toLowerCase() : '';

    if (!customerId && normEmail) {
      customerId = customerByEmail.get(normEmail) || null;
    }

    // Créer le client s'il manque dans am_customers
    if (!customerId && (normEmail || b.client_name)) {
      const { data: createdCust } = await db
        .from('am_customers')
        .insert({
          email: normEmail || null,
          full_name: b.client_name || 'Client Air G Énergie',
          phone_display: b.client_phone || null,
          city: b.client_city || 'Miramas',
          paid_bookings_count: 1,
          total_bookings_count: 1,
        })
        .select('id')
        .single();
      if (createdCust?.id) {
        customerId = createdCust.id;
        if (normEmail) customerByEmail.set(normEmail, createdCust.id);
      }
    }

    if (!customerId) continue;

    const rawDate = b.scheduled_date || b.booked_at;
    if (!rawDate) continue;
    const serviceDateISO = String(rawDate).slice(0, 10);
    const serviceKey = normalizeServiceKey(b.service_id, b.service_name);
    const pairKey = `${customerId}::${serviceKey}`;

    const prev = latestByPair.get(pairKey);
    if (!prev || serviceDateISO > prev.serviceDateISO) {
      latestByPair.set(pairKey, {
        customerId,
        serviceKey,
        serviceName: b.service_name || 'Entretien climatisation',
        serviceDateISO,
      });
    }
  }

  let inserted = 0;
  let updated = 0;

  for (const [pairKey, item] of latestByPair.entries()) {
    const existing = existingByKey.get(pairKey);
    const nextDate = addMonthsISO(item.serviceDateISO, 12);
    const legalDate = addMonthsISO(item.serviceDateISO, 24);

    if (!existing) {
      const { error } = await db.from('am_customer_equipments').insert({
        customer_id: item.customerId,
        equipment_type: item.serviceKey,
        equipment_label: item.serviceName,
        units_count: 1,
        recommended_service_id: item.serviceKey,
        last_service_date: item.serviceDateISO,
        next_recommended_date: nextDate,
        legal_deadline_date: legalDate,
        reminder_status: 'scheduled',
      });
      if (!error) inserted++;
    } else {
      const existingLast = existing.last_service_date ? String(existing.last_service_date).slice(0, 10) : '';
      if (!existingLast || item.serviceDateISO > existingLast) {
        const { error } = await db
          .from('am_customer_equipments')
          .update({
            equipment_label: item.serviceName,
            last_service_date: item.serviceDateISO,
            next_recommended_date: nextDate,
            legal_deadline_date: legalDate,
            reminder_status: 'scheduled',
          })
          .eq('id', existing.id);
        if (!error) updated++;
      }
    }
  }

  return { inserted, updated };
}
