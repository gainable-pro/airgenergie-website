export interface ReminderEquipmentInput {
  id: string;
  customer_id: string;
  equipment_type?: string | null;
  equipment_label?: string | null;
  units_count?: number | null;
  recommended_service_id?: string | null;
  last_service_date?: string | null;
  next_recommended_date?: string | null;
  legal_deadline_date?: string | null;
  last_reminder_sent_at?: string | null;
  reminder_status?: string | null;
}

export interface ReminderCustomerInput {
  id: string;
  full_name?: string | null;
  email?: string | null;
  city?: string | null;
  marketing_opt_out?: boolean | null;
  unsubscribe_token?: string | null;
}

const EXCLUDED_KEYWORDS = [
  'diagnostic',
  'diag',
  'rapport de panne',
  'panne',
  'devis',
  'etude thermique',
  'étude thermique',
  'programmation',
  'reprogrammation',
  'thermostat',
  'depannage',
  'dépannage',
  'visite technique',
];

const MAINTENANCE_SERVICE_IDS = new Set([
  'preventive',
  'curative',
  'double-split',
  'tri-split',
  'quadri-split',
  'gainable',
  'console',
  'cassette',
  'pac-air-eau',
  'thermodynamique',
  'vrv-drv',
  'entretien-vmc',
  'vmc',
]);

const SERVICE_LABELS: Record<string, string> = {
  preventive: 'Entretien de climatisation préventif (156 € TTC)',
  curative: 'Entretien de climatisation curatif vapeur 100°C (192 € TTC)',
  'double-split': 'Entretien climatisation Bi-Split (270 € TTC)',
  'tri-split': 'Entretien climatisation Tri-Split (380 € TTC)',
  'quadri-split': 'Entretien climatisation Quadri-Split',
  gainable: 'Entretien climatisation Gainable & Airzone (220 € TTC)',
  console: 'Entretien climatisation Console',
  cassette: 'Entretien climatisation Cassette',
  'pac-air-eau': 'Entretien Pompe à Chaleur Air/Eau (270 € TTC)',
  thermodynamique: 'Entretien Ballon Thermodynamique (174 € TTC)',
  'vrv-drv': 'Entretien Système VRV / DRV',
  'entretien-vmc': 'Entretien annuel VMC (230 € TTC)',
};

export const MAINTENANCE_SERVICE_OPTIONS: Array<{ slug: string; label: string }> = Object.entries(
  SERVICE_LABELS
).map(([slug, label]) => ({ slug, label }));

function normalizeText(value: string | null | undefined): string {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Seules les prestations d'entretien (préventif, curatif, bi/tri-split, gainable,
 * console, cassette, PAC, VRV/DRV, VMC) sont éligibles aux rappels automatiques.
 * Les diagnostics, dépannages, devis et reprogrammations sont strictement exclus.
 */
export function isEligibleMaintenanceEquipment(eq: ReminderEquipmentInput): boolean {
  const combined = `${normalizeText(eq.equipment_label)} ${normalizeText(eq.equipment_type)} ${normalizeText(
    eq.recommended_service_id
  )}`;

  for (const excluded of EXCLUDED_KEYWORDS) {
    const normExcluded = normalizeText(excluded);
    if (combined.includes(normExcluded)) {
      return false;
    }
  }

  if (
    combined.includes('entretien') ||
    combined.includes('maintenance') ||
    combined.includes('preventif') ||
    combined.includes('curatif') ||
    combined.includes('gainable') ||
    combined.includes('console') ||
    combined.includes('split') ||
    combined.includes('cassette') ||
    combined.includes('ballon') ||
    combined.includes('thermodynamique') ||
    combined.includes('thermo') ||
    combined.includes('vmc') ||
    combined.includes('vrv') ||
    combined.includes('drv')
  ) {
    return true;
  }

  const serviceId = normalizeText(eq.recommended_service_id);
  return MAINTENANCE_SERVICE_IDS.has(serviceId);
}

/**
 * Détecte si la dernière prestation était un entretien curatif.
 * Règle métier : pour toute réservation en curatif, on propose l'entretien préventif
 * l'année suivante car le gros nettoyage en profondeur a déjà été effectué.
 */
export function isCurativeMaintenance(eq: ReminderEquipmentInput): boolean {
  const combined = `${normalizeText(eq.equipment_label)} ${normalizeText(eq.equipment_type)} ${normalizeText(
    eq.recommended_service_id
  )}`;
  return combined.includes('curatif') || combined.includes('curative') || combined.includes('vapeur');
}

/**
 * Extrait un prénom propre pour la salutation ("Bonjour [Prénom],").
 */
export function extractFirstName(fullName: string | null | undefined): string {
  const raw = (fullName || '').trim().replace(/\s+/g, ' ');
  if (!raw || raw.toLowerCase() === 'client' || raw.toLowerCase() === 'visiteur checkout') {
    return 'Madame, Monsieur';
  }
  const firstToken = raw.split(' ')[0];
  return firstToken.charAt(0).toUpperCase() + firstToken.slice(1).toLowerCase();
}

function addMonthsUTC(dateStr: string, monthsDelta: number): Date | null {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  const d = new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()));
  d.setUTCMonth(d.getUTCMonth() + monthsDelta);
  return d;
}

export interface ReminderScheduleInfo {
  lastServiceDateISO: string | null;
  anniversaryDateISO: string | null;
  scheduledSendDateISO: string | null;
  daysUntilSend: number | null;
  isDueNow: boolean;
}

/**
 * Calcule la date d'envoi programmée : exactement 2 mois avant la date anniversaire
 * (= 10 mois après la date de dernière intervention).
 */
export function computeScheduledSendDate(
  eq: ReminderEquipmentInput,
  now: Date = new Date()
): ReminderScheduleInfo {
  const lastDate = eq.last_service_date ? new Date(eq.last_service_date) : null;
  const hasValidLast = Boolean(lastDate && !Number.isNaN(lastDate.getTime()));

  let anniversary: Date | null = null;
  if (eq.next_recommended_date) {
    const nextD = new Date(eq.next_recommended_date);
    if (!Number.isNaN(nextD.getTime())) {
      anniversary = new Date(Date.UTC(nextD.getUTCFullYear(), nextD.getUTCMonth(), nextD.getUTCDate()));
    }
  }
  if (!anniversary && hasValidLast && eq.last_service_date) {
    anniversary = addMonthsUTC(eq.last_service_date, 12);
  }

  let scheduled: Date | null = null;
  if (anniversary) {
    scheduled = new Date(Date.UTC(anniversary.getUTCFullYear(), anniversary.getUTCMonth() - 2, anniversary.getUTCDate()));
  } else if (hasValidLast && eq.last_service_date) {
    scheduled = addMonthsUTC(eq.last_service_date, 10);
  }

  const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const daysUntilSend = scheduled ? Math.round((scheduled.getTime() - todayUTC) / 86400000) : null;
  const isDueNow = Boolean(scheduled && scheduled.getTime() <= todayUTC && eq.reminder_status !== 'sent');

  return {
    lastServiceDateISO: hasValidLast && lastDate ? lastDate.toISOString().slice(0, 10) : null,
    anniversaryDateISO: anniversary ? anniversary.toISOString().slice(0, 10) : null,
    scheduledSendDateISO: scheduled ? scheduled.toISOString().slice(0, 10) : null,
    daysUntilSend,
    isDueNow,
  };
}

export function formatFrenchDate(isoOrDate: string | null | undefined): string {
  if (!isoOrDate) return 'l’année dernière';
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return 'l’année dernière';
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export interface BuiltMaintenanceReminderEmail {
  eligible: boolean;
  isCurativeToPreventive: boolean;
  firstName: string;
  targetServiceSlug: string;
  targetServiceLabel: string;
  subject: string;
  defaultPlainMessage: string;
  bookingUrl: string;
  unsubscribeUrl: string;
  html: string;
  schedule: ReminderScheduleInfo;
}

export interface EmailCustomizationOverrides {
  subject?: string;
  customPlainMessage?: string;
  targetServiceSlug?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildMaintenanceReminderEmail(
  eq: ReminderEquipmentInput,
  cust: ReminderCustomerInput,
  baseUrl: string = 'https://www.airgenergie.fr',
  overrides?: EmailCustomizationOverrides
): BuiltMaintenanceReminderEmail {
  const eligible = isEligibleMaintenanceEquipment(eq);
  const isCurativeToPreventive = isCurativeMaintenance(eq);
  const firstName = extractFirstName(cust.full_name);
  const schedule = computeScheduledSendDate(eq);

  const lastDateLabel = formatFrenchDate(eq.last_service_date);
  const anniversaryLabel = formatFrenchDate(schedule.anniversaryDateISO);
  const originalLabel = eq.equipment_label || 'entretien de climatisation';

  // Règle métier : tout curatif bascule automatiquement vers le préventif (sauf override manuel)
  const rawSlug = normalizeText(eq.recommended_service_id);
  const normalizedSlug =
    rawSlug.includes('ballon') || rawSlug.includes('thermo')
      ? 'thermodynamique'
      : rawSlug;

  const autoServiceSlug = isCurativeToPreventive
    ? 'preventive'
    : normalizedSlug && MAINTENANCE_SERVICE_IDS.has(normalizedSlug)
      ? normalizedSlug
      : 'preventive';

  const targetServiceSlug =
    overrides?.targetServiceSlug && MAINTENANCE_SERVICE_IDS.has(normalizeText(overrides.targetServiceSlug))
      ? normalizeText(overrides.targetServiceSlug)
      : autoServiceSlug;

  const targetServiceLabel =
    SERVICE_LABELS[targetServiceSlug] ||
    (isCurativeToPreventive ? 'Entretien de climatisation préventif (dès 156 € TTC)' : originalLabel);

  const bookingUrl = `${baseUrl}/reservation-en-ligne/${encodeURIComponent(
    targetServiceSlug
  )}?utm_source=retention&utm_medium=email&utm_campaign=${
    isCurativeToPreventive ? 'rappel_curatif_vers_preventif' : 'rappel_annuel_entretien'
  }#reserve`;

  const unsubscribeUrl = cust.unsubscribe_token
    ? `${baseUrl}/api/unsubscribe?token=${encodeURIComponent(cust.unsubscribe_token)}`
    : `${baseUrl}/contact`;

  const defaultSubject = isCurativeToPreventive
    ? `${firstName}, votre rappel d'entretien clim (forfait préventif recommandé) — Air G Énergie`
    : `${firstName}, pensez à réserver votre entretien de climatisation à l'avance — Air G Énergie`;

  const subject = overrides?.subject?.trim() ? overrides.subject.trim() : defaultSubject;

  const defaultPlainMessage = isCurativeToPreventive
    ? `Bonjour ${firstName},\n\nVous avez fait appel à Air G Énergie l’année dernière, le ${lastDateLabel}, pour un ${originalLabel}.\n\nBonne nouvelle pour cette année : comme le plus gros du nettoyage en profondeur a déjà été effectué lors de votre entretien curatif l’an dernier, un simple entretien préventif (dès 156 € TTC) suffit largement cette année pour garder votre climatisation propre, performante et économique !\n\nLa date anniversaire de votre intervention approche (${anniversaryLabel}). Vous pouvez dès maintenant réserver et régler votre créneau d’entretien préventif à l’avance en 2 minutes via le bouton ci-dessous.`
    : `Bonjour ${firstName},\n\nVous avez fait appel à Air G Énergie le ${lastDateLabel} pour votre ${originalLabel}.\n\nLa date anniversaire de votre intervention approche dans 2 mois (${anniversaryLabel}). Pour préserver les performances de votre installation, éviter les pannes estivales et renouveler votre attestation officielle Cerfa (Décret n° 2020-912), vous pouvez dès aujourd’hui réserver votre intervention à l’avance en 2 minutes via le bouton ci-dessous.`;

  const hasCustomMessage = Boolean(overrides?.customPlainMessage && overrides.customPlainMessage.trim());

  const bodyContentHtml = hasCustomMessage
    ? overrides!.customPlainMessage!
        .trim()
        .split(/\n\s*\n/)
        .map((para) => `<p style="margin:0 0 14px 0;">${escapeHtml(para).replace(/\n/g, '<br/>')}</p>`)
        .join('\n')
    : isCurativeToPreventive
      ? `
        <p style="margin-top:0;">Bonjour <strong>${firstName}</strong>,</p>
        <p>Vous avez fait appel à <strong>Air G Énergie</strong> l’année dernière, le <strong>${lastDateLabel}</strong>, pour un <strong>${originalLabel}</strong>.</p>
        <div style="background:#ECFDF5;border-left:4px solid #059669;padding:14px 16px;border-radius:0 8px 8px 0;margin:18px 0;">
          <p style="margin:0;color:#065F46;font-size:14.5px;line-height:1.6;">
            <strong>Bonne nouvelle pour cette année :</strong> comme le plus gros du nettoyage en profondeur a déjà été effectué lors de votre entretien curatif l’an dernier, un simple <strong>entretien préventif (dès 156 € TTC)</strong> suffit largement cette année pour garder votre climatisation propre, performante et économique !
          </p>
        </div>
        <p>La date anniversaire de votre intervention approche (<strong>${anniversaryLabel}</strong>). Vous pouvez dès maintenant réserver votre créneau d’entretien préventif à l’avance en 2 minutes :</p>
      `
      : `
        <p style="margin-top:0;">Bonjour <strong>${firstName}</strong>,</p>
        <p>Vous avez fait appel à <strong>Air G Énergie</strong> le <strong>${lastDateLabel}</strong> pour votre <strong>${originalLabel}</strong>.</p>
        <p>La date anniversaire de votre intervention approche dans 2 mois (<strong>${anniversaryLabel}</strong>). Pour préserver les performances de votre installation, éviter les pannes estivales et renouveler votre <strong>attestation officielle Cerfa (Décret n° 2020-912)</strong>, vous pouvez dès aujourd’hui réserver votre intervention à l’avance :</p>
      `;

  const ctaLabel =
    targetServiceSlug === 'preventive'
      ? 'Réserver mon entretien préventif (156 € TTC) →'
      : `Réserver : ${targetServiceLabel} →`;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#F8FAFC;border-radius:12px;">
      <div style="background:linear-gradient(135deg,#0091DA 0%,#006BA6 100%);color:#FFF;padding:20px 24px;border-radius:10px 10px 0 0;">
        <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.06em;opacity:0.9;">Air G Énergie • Rappel d’entretien annuel</div>
        <h2 style="margin:6px 0 0 0;font-size:20px;font-weight:700;">Votre suivi climatisation &amp; PAC</h2>
      </div>
      <div style="background:#FFF;padding:24px;border:1px solid #E2E8F0;border-top:none;border-radius:0 0 10px 10px;color:#1E293B;line-height:1.65;font-size:15px;">
        ${bodyContentHtml}
        <p style="text-align:center;margin:26px 0;">
          <a href="${bookingUrl}" style="background:#FF6B00;color:#FFF;padding:13px 24px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;font-size:15px;">
            ${ctaLabel}
          </a>
        </p>
        <p style="font-size:13.5px;color:#475569;margin-bottom:6px;">
          Besoin d’un renseignement ou d’un créneau spécifique ? Répondez simplement à cet e-mail ou appelez-nous au <strong>04 13 41 49 01</strong>.
        </p>
        <p style="font-size:13px;color:#64748B;margin-top:14px;">
          À très bientôt,<br/>
          <strong>L’équipe Air G Énergie</strong> — Expert frigoriste certifié &amp; Expert Vérifié Gainable.fr<br/>
          3 rue du Pourra, 13140 Miramas • <a href="${baseUrl}" style="color:#0091DA;text-decoration:none;">www.airgenergie.fr</a>
        </p>
        <hr style="border:none;border-top:1px solid #E2E8F0;margin:20px 0;" />
        <p style="font-size:11px;color:#94A3B8;text-align:center;margin:0;">
          Conformément au RGPD, vous recevez ce rappel suite à votre précédente intervention d’entretien chez Air G Énergie.
          <a href="${unsubscribeUrl}" style="color:#64748B;text-decoration:underline;">Se désinscrire en 1 clic</a>.
        </p>
      </div>
    </div>
  `.trim();

  return {
    eligible,
    isCurativeToPreventive,
    firstName,
    targetServiceSlug,
    targetServiceLabel,
    subject,
    defaultPlainMessage,
    bookingUrl,
    unsubscribeUrl,
    html,
    schedule,
  };
}
