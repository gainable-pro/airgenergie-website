/**
 * Utilitaires de nettoyage et déduplication des réservations & prospects pour l'admin AirGEnergie.
 * - Élimine les doublons historiques d'import Stripe (`stripe_historical_charge` doublonnant `organic_or_direct_historical`).
 * - Élimine les faux "paniers abandonnés" lorsqu'un même client a finalement payé peu après (ex: changement de 1 à 2 clims).
 * - Filtre les spams robots évidents sur le formulaire de contact public (`public.leads`).
 */

export interface CleanableBooking {
  id?: string;
  booked_at?: string | null;
  created_at?: string | null;
  payment_status?: string | null;
  acquisition_channel?: string | null;
  amount_paid_ttc?: number | string | null;
  amount_quoted_ttc?: number | string | null;
  client_name?: string | null;
  client_email?: string | null;
  client_phone?: string | null;
  client_city?: string | null;
  gclid?: string | null;
}

function normText(v: string | null | undefined): string {
  return String(v || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function normPhone(v: string | null | undefined): string {
  const digits = String(v || '').replace(/[^0-9]/g, '');
  if (digits.startsWith('33') && digits.length === 11) {
    return '0' + digits.slice(2);
  }
  return digits;
}

function buildCustomerKeys(b: CleanableBooking): string[] {
  const keys: string[] = [];
  const email = normText(b.client_email);
  if (email && email.includes('@')) keys.push(`email:${email}`);

  const phone = normPhone(b.client_phone);
  if (phone.length >= 9) keys.push(`phone:${phone}`);

  const name = normText(b.client_name);
  const city = normText(b.client_city);
  if (name.length >= 3) {
    keys.push(city ? `name_city:${name}|${city}` : `name:${name}`);
  }

  const gclid = String(b.gclid || '').trim();
  if (gclid.length >= 10) keys.push(`gclid:${gclid}`);

  return keys;
}

/**
 * Supprime les lignes `stripe_historical_charge` qui dupliquent exactement une réservation
 * déjà présente (même `booked_at` et même `amount_paid_ttc`).
 */
export function deduplicateHistoricalBookings<T extends CleanableBooking>(bookings: T[]): T[] {
  const nonChargeSignatures = new Set<string>();
  for (const b of bookings) {
    if (b.acquisition_channel !== 'stripe_historical_charge') {
      const ts = String(b.booked_at || '').slice(0, 19);
      const amt = Number(b.amount_paid_ttc || 0).toFixed(2);
      nonChargeSignatures.add(`${ts}|${amt}`);
    }
  }

  return bookings.filter((b) => {
    if (b.acquisition_channel !== 'stripe_historical_charge') return true;
    const ts = String(b.booked_at || '').slice(0, 19);
    const amt = Number(b.amount_paid_ttc || 0).toFixed(2);
    return !nonChargeSignatures.has(`${ts}|${amt}`);
  });
}

/**
 * Retourne uniquement les VRAIS paniers non payés (prospects chauds à rappeler) :
 * - Exclut tout essai dont le même client a payé une réservation dans une fenêtre de ±14 jours.
 * - Déduplique les essais multiples du même client le même jour (ne garde que sa tentative la plus récente).
 */
export function filterGenuineUnpaidBookings<T extends CleanableBooking>(allBookings: T[]): T[] {
  const paidBookings = allBookings.filter((b) =>
    ['paid', 'partially_refunded'].includes(String(b.payment_status || ''))
  );

  const paidTimestampsByKey = new Map<string, number[]>();
  for (const pb of paidBookings) {
    const ts = new Date(pb.booked_at || pb.created_at || 0).getTime();
    for (const k of buildCustomerKeys(pb)) {
      const arr = paidTimestampsByKey.get(k) || [];
      arr.push(ts);
      paidTimestampsByKey.set(k, arr);
    }
  }

  const WINDOW_14_DAYS_MS = 14 * 86400 * 1000;

  const sortedUnpaid = allBookings
    .filter((b) => ['checkout_started', 'expired', 'failed'].includes(String(b.payment_status || '')))
    .sort(
      (a, b) =>
        new Date(b.booked_at || b.created_at || 0).getTime() -
        new Date(a.booked_at || a.created_at || 0).getTime()
    );

  const seenCustomerDay = new Set<string>();
  const genuine: T[] = [];

  for (const ub of sortedUnpaid) {
    const ts = new Date(ub.booked_at || ub.created_at || 0).getTime();
    const keys = buildCustomerKeys(ub);

    // 1. Le client a-t-il payé une réservation proche dans le temps ?
    const alreadyPaid = keys.some((k) => {
      const paidTimes = paidTimestampsByKey.get(k);
      if (!paidTimes) return false;
      return paidTimes.some((pts) => Math.abs(pts - ts) <= WINDOW_14_DAYS_MS || pts >= ts);
    });
    if (alreadyPaid) continue;

    // 2. Éviter d'afficher 3 fois le même prospect s'il a cliqué 3 fois le même jour
    const dayKey = String(ub.booked_at || ub.created_at || '').slice(0, 10);
    const primaryKey = keys[0] || `anon:${ub.id || Math.random()}`;
    const dedupDayToken = `${primaryKey}|${dayKey}`;
    if (seenCustomerDay.has(dedupDayToken)) continue;
    seenCustomerDay.add(dedupDayToken);

    genuine.push(ub);
  }

  return genuine;
}

/**
 * Détecte les soumissions robots évidentes (chaînes aléatoires type "zQGLYbkrUKFUkWzs")
 * ou hors secteur géographique manifeste (ex: Paris) dans `public.leads`.
 */
export function classifyContactLead(lead: {
  full_name?: string | null;
  city?: string | null;
  email?: string | null;
  message?: string | null;
}): { isBotSpam: boolean; isOutOfZone: boolean } {
  const name = String(lead.full_name || '').trim();
  const city = String(lead.city || '').trim();

  const looksLikeRandomToken = (s: string) => {
    if (s.length >= 13 && !s.includes(' ') && !s.includes('-')) {
      const lettersOnly = s.replace(/[^a-zA-Z]/g, '');
      if (lettersOnly.length >= 13) {
        const upperTransitions = (s.match(/[a-z][A-Z]/g) || []).length;
        const vowels = (lettersOnly.match(/[aeiouyAEIOUY]/g) || []).length;
        if (upperTransitions >= 3 || vowels / lettersOnly.length < 0.22) {
          return true;
        }
      }
    }
    return false;
  };

  const cityHasEmail = city.includes('@') && city.includes('.');
  const isBotSpam = looksLikeRandomToken(name) || looksLikeRandomToken(city) || cityHasEmail;

  const cityNorm = normText(city);
  const isOutOfZone =
    !isBotSpam &&
    (cityNorm === 'paris' ||
      cityNorm.startsWith('750') ||
      cityNorm.includes('ile-de-france') ||
      cityNorm.includes('lyon') ||
      cityNorm.includes('lille'));

  return { isBotSpam, isOutOfZone };
}
