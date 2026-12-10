import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isEligibleMaintenanceEquipment } from '@/lib/maintenance-reminders';

function addMonthsISO(isoDate: string, months: number): string {
  const d = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate.slice(0, 10);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function normalizeNameKey(name: string | null | undefined): string {
  return (name || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function normalizeServiceKey(serviceId: string | null | undefined, serviceName: string | null | undefined): string {
  const id = (serviceId || '').trim().toLowerCase();
  if (id) {
    if (id.includes('ballon') || id.includes('thermo')) return 'thermodynamique';
    return id;
  }
  return (
    (serviceName || 'entretien')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 60) || 'preventive'
  );
}

/**
 * Synchronise automatiquement TOUTES les réservations payées de `am_bookings`
 * (historiques antérieures + nouvelles réservations) vers `am_customer_equipments`,
 * sans créer de doublons (matching par email OU nom normalisé) et en nettoyant
 * les éventuels doublons existants.
 */
export async function syncBookingsToEquipments(db: SupabaseClient): Promise<{
  inserted: number;
  updated: number;
  deduplicated: number;
  removedCancelled: number;
}> {
  const [bookingsRes, cancelledRes, equipmentsRes, customersRes] = await Promise.all([
    db
      .from('am_bookings')
      .select(
        'id, customer_id, service_id, service_name, scheduled_date, booked_at, client_name, client_email, client_phone, client_city, payment_status, intervention_status'
      )
      .in('payment_status', ['paid', 'partially_refunded'])
      .neq('intervention_status', 'cancelled')
      .order('scheduled_date', { ascending: true }),
    db
      .from('am_bookings')
      .select('customer_id, client_name, service_id, service_name, payment_status, intervention_status')
      .or('payment_status.eq.refunded,intervention_status.eq.cancelled'),
    db.from('am_customer_equipments').select('*'),
    db.from('am_customers').select('id, email, full_name, stripe_customer_id'),
  ]);

  if (bookingsRes.error || equipmentsRes.error || customersRes.error) {
    return { inserted: 0, updated: 0, deduplicated: 0, removedCancelled: 0 };
  }

  const bookings = bookingsRes.data || [];
  const cancelledBookings = cancelledRes.data || [];
  const equipments = equipmentsRes.data || [];
  const customers = customersRes.data || [];

  const customerById = new Map<string, any>();
  const customerByEmail = new Map<string, string>();
  const customerByName = new Map<string, string>();

  // Privilégier les fiches clients qui ont déjà un e-mail lors du mapping par nom
  for (const c of customers) {
    customerById.set(c.id, c);
    if (c.email) {
      customerByEmail.set(String(c.email).trim().toLowerCase(), c.id);
    }
    const nk = normalizeNameKey(c.full_name);
    if (nk) {
      const existingId = customerByName.get(nk);
      const existingCust = existingId ? customerById.get(existingId) : null;
      if (!existingId || (!existingCust?.email && c.email)) {
        customerByName.set(nk, c.id);
      }
    }
  }

  // 1. Dédupliquer les équipements identiques (même nom normalisé + même serviceKey + même date)
  let deduplicated = 0;
  const keptEquipmentBySig = new Map<string, any>();
  const duplicateIdsToDelete: string[] = [];

  for (const eq of equipments) {
    const cust = customerById.get(eq.customer_id);
    const nk = normalizeNameKey(cust?.full_name) || eq.customer_id;
    const sk = normalizeServiceKey(eq.equipment_type || eq.recommended_service_id, eq.equipment_label);
    const dateKey = eq.last_service_date ? String(eq.last_service_date).slice(0, 10) : '';
    const sig = `${nk}::${sk}::${dateKey}`;

    const prev = keptEquipmentBySig.get(sig);
    if (!prev) {
      keptEquipmentBySig.set(sig, eq);
    } else {
      const prevCust = customerById.get(prev.customer_id);
      const prevScore = (prev.reminder_status === 'sent' ? 10 : 0) + (prevCust?.email ? 5 : 0);
      const currScore = (eq.reminder_status === 'sent' ? 10 : 0) + (cust?.email ? 5 : 0);
      if (currScore > prevScore) {
        duplicateIdsToDelete.push(prev.id);
        keptEquipmentBySig.set(sig, eq);
      } else {
        duplicateIdsToDelete.push(eq.id);
      }
    }
  }

  if (duplicateIdsToDelete.length > 0) {
    await db.from('am_customer_equipments').delete().in('id', duplicateIdsToDelete);
    deduplicated = duplicateIdsToDelete.length;
  }

  const cleanEquipments = Array.from(keptEquipmentBySig.values());

  // Index des équipements existants par (customer_id ou nom normalisé, serviceKey)
  const existingByKey = new Map<string, any>();
  for (const eq of cleanEquipments) {
    const cust = customerById.get(eq.customer_id);
    const nk = normalizeNameKey(cust?.full_name);
    const sk1 = normalizeServiceKey(eq.equipment_type, eq.equipment_label);
    const sk2 = normalizeServiceKey(eq.recommended_service_id, eq.equipment_label);
    existingByKey.set(`${eq.customer_id}::${sk1}`, eq);
    existingByKey.set(`${eq.customer_id}::${sk2}`, eq);
    if (nk) {
      existingByKey.set(`name:${nk}::${sk1}`, eq);
      existingByKey.set(`name:${nk}::${sk2}`, eq);
    }
  }

  // 2. Regrouper par (customer, serviceKey) en gardant la réservation la plus récente
  const latestByPair = new Map<
    string,
    {
      customerId: string;
      nameKey: string;
      serviceKey: string;
      serviceName: string;
      serviceDateISO: string;
    }
  >();

  for (const b of bookings) {
    let customerId: string | null = b.customer_id || null;
    const normEmail = b.client_email ? String(b.client_email).trim().toLowerCase() : '';
    const nk = normalizeNameKey(b.client_name);

    if (!customerId && normEmail) {
      customerId = customerByEmail.get(normEmail) || null;
    }
    if (!customerId && nk) {
      customerId = customerByName.get(nk) || null;
    }

    // Si on a trouvé un client par nom/id qui n'avait pas encore d'email mais la résa en a un, on le complète
    if (customerId && normEmail) {
      const existingCust = customerById.get(customerId);
      if (existingCust && !existingCust.email) {
        await db.from('am_customers').update({ email: normEmail }).eq('id', customerId);
        existingCust.email = normEmail;
        customerByEmail.set(normEmail, customerId);
      }
    }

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
        .select('id, email, full_name')
        .single();
      if (createdCust?.id) {
        customerId = createdCust.id;
        customerById.set(createdCust.id, createdCust);
        if (normEmail) customerByEmail.set(normEmail, createdCust.id);
        if (nk) customerByName.set(nk, createdCust.id);
      }
    }

    if (!customerId) continue;

    const rawDate = b.scheduled_date || b.booked_at;
    if (!rawDate) continue;
    const serviceDateISO = String(rawDate).slice(0, 10);
    const serviceKey = normalizeServiceKey(b.service_id, b.service_name);
    const pairKey = `${nk || customerId}::${serviceKey}`;

    const prev = latestByPair.get(pairKey);
    if (!prev || serviceDateISO > prev.serviceDateISO) {
      latestByPair.set(pairKey, {
        customerId,
        nameKey: nk,
        serviceKey,
        serviceName: b.service_name || 'Entretien climatisation',
        serviceDateISO,
      });
    }
  }

  let inserted = 0;
  let updated = 0;

  for (const item of latestByPair.values()) {
    // Ne pas programmer automatiquement les Diagnostics / Programmations / Devis
    if (
      !isEligibleMaintenanceEquipment({
        id: '',
        customer_id: item.customerId,
        equipment_type: item.serviceKey,
        equipment_label: item.serviceName,
        recommended_service_id: item.serviceKey,
      })
    ) {
      continue;
    }

    const existing =
      existingByKey.get(`${item.customerId}::${item.serviceKey}`) ||
      (item.nameKey ? existingByKey.get(`name:${item.nameKey}::${item.serviceKey}`) : undefined);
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

  // 3. Supprimer tout rappel programmé correspondant uniquement à une réservation annulée ou remboursée intégralement
  let removedCancelled = 0;
  if (cancelledBookings.length > 0) {
    const activePairs = new Set<string>();
    for (const item of latestByPair.values()) {
      activePairs.add(`${item.customerId}::${item.serviceKey}`);
      if (item.nameKey) activePairs.add(`name:${item.nameKey}::${item.serviceKey}`);
    }

    const cancelledPairs = new Set<string>();
    for (const cb of cancelledBookings) {
      const sk = normalizeServiceKey(cb.service_id, cb.service_name);
      if (cb.customer_id) cancelledPairs.add(`${cb.customer_id}::${sk}`);
      const cnk = normalizeNameKey(cb.client_name);
      if (cnk) cancelledPairs.add(`name:${cnk}::${sk}`);
    }

    const cancelledEquipmentIds: string[] = [];
    for (const eq of cleanEquipments) {
      const cust = customerById.get(eq.customer_id);
      const nk = normalizeNameKey(cust?.full_name);
      const sk = normalizeServiceKey(eq.equipment_type || eq.recommended_service_id, eq.equipment_label);
      const isCancelled =
        cancelledPairs.has(`${eq.customer_id}::${sk}`) ||
        (nk ? cancelledPairs.has(`name:${nk}::${sk}`) : false);
      const hasActivePaid =
        activePairs.has(`${eq.customer_id}::${sk}`) ||
        (nk ? activePairs.has(`name:${nk}::${sk}`) : false);

      if (isCancelled && !hasActivePaid) {
        cancelledEquipmentIds.push(eq.id);
      }
    }

    if (cancelledEquipmentIds.length > 0) {
      await db.from('am_customer_equipments').delete().in('id', cancelledEquipmentIds);
      removedCancelled = cancelledEquipmentIds.length;
    }
  }

  return { inserted, updated, deduplicated, removedCancelled };
}

/**
 * Helper sûr pour le webhook Stripe (utilise la clé service role en temps réel).
 */
export async function syncBookingsToEquipmentsWithServiceRole(): Promise<void> {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return;
    const db = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    await syncBookingsToEquipments(db);
  } catch (err) {
    console.error('[MaintenanceReminders] Erreur sync webhook:', err);
  }
}
