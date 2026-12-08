import { STRIPE_CATALOG } from './stripe-catalog';

export type AcquisitionChannel =
  | 'google_ads'
  | 'google_business_profile'
  | 'returning_customer'
  | 'seo_organic'
  | 'ai_search'
  | 'social'
  | 'direct'
  | 'other'
  | 'organic_or_direct_historical';

export interface AttributionInput {
  gclid?: string | null;
  gbraid?: string | null;
  wbraid?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmTerm?: string | null;
  utmContent?: string | null;
  referrer?: string | null;
  landingPage?: string | null;
  isReturningCustomer?: boolean;
}

export function classifyAcquisitionChannel(input: AttributionInput): AcquisitionChannel {
  const src = (input.utmSource || '').trim().toLowerCase();
  const med = (input.utmMedium || '').trim().toLowerCase();
  const cmp = (input.utmCampaign || '').trim().toLowerCase();
  const ref = (input.referrer || '').trim().toLowerCase();

  // 1. Paid Google Ads always takes precedence if click IDs or CPC medium exist
  if (
    Boolean(input.gclid?.trim()) ||
    Boolean(input.gbraid?.trim()) ||
    Boolean(input.wbraid?.trim()) ||
    ((src === 'google' || src === 'adwords' || !src) && (med === 'cpc' || med === 'ppc' || med === 'paidsearch'))
  ) {
    return 'google_ads';
  }

  // 2. Retention / Existing Customer campaign or recognized returning customer without paid ad click
  if (
    src === 'retention' ||
    src === 'fidelisation' ||
    cmp.includes('rappel_annuel') ||
    input.isReturningCustomer
  ) {
    return 'returning_customer';
  }

  // 3. Google Business Profile (Fiche d'établissement Google)
  if (
    cmp === 'google_business_profile' ||
    cmp.includes('gbp') ||
    src === 'google_business_profile' ||
    ref.includes('business.google.com')
  ) {
    return 'google_business_profile';
  }

  // 4. Generative AI Answer Engines (GEO citability)
  if (
    src.includes('chatgpt') ||
    src.includes('perplexity') ||
    ref.includes('chatgpt.com') ||
    ref.includes('openai.com') ||
    ref.includes('perplexity.ai') ||
    ref.includes('gemini.google.com') ||
    ref.includes('claude.ai') ||
    ref.includes('copilot.microsoft.com')
  ) {
    return 'ai_search';
  }

  // 5. Social Networks
  if (
    med === 'social' ||
    ['facebook', 'instagram', 'linkedin', 'youtube', 'tiktok'].some((n) => src.includes(n) || ref.includes(n))
  ) {
    return 'social';
  }

  // 6. Organic Search (SEO)
  if (
    med === 'organic' ||
    ['google.', 'bing.com', 'duckduckgo.com', 'qwant.com', 'ecosia.org', 'yahoo.com'].some((se) => ref.includes(se))
  ) {
    return 'seo_organic';
  }

  // 7. Explicit other UTM or external referral
  if (src || med || cmp || (ref && !ref.includes('airgenergie.') && !ref.includes('stripe.com') && !ref.includes('localhost'))) {
    return 'other';
  }

  return 'direct';
}

export const CITY_DISTANCES_FROM_MIRAMAS_KM: Record<string, number> = {
  miramas: 4,
  'saint-chamas': 7,
  grans: 9,
  'cornillon-confoux': 8,
  istres: 11,
  'salon-de-provence': 14,
  pelissanne: 19,
  'lancon-provence': 20,
  'lancon-de-provence': 20,
  eyguieres: 18,
  alleins: 25,
  mallemort: 27,
  senas: 24,
  'fos-sur-mer': 22,
  'port-de-bouc': 23,
  martigues: 26,
  mouries: 28,
  lambesc: 31,
  'maussane-les-alpilles': 32,
  vitrolles: 33,
  rognac: 29,
  velaux: 31,
  'berre-l-etang': 24,
  marignane: 36,
  'sausset-les-pins': 36,
  'carry-le-rouet': 38,
  'saint-remy-de-provence': 41,
  arles: 42,
  'aix-en-provence': 48,
  gardanne: 54,
  marseille: 58,
  aubagne: 72,
  'la-ciotat': 85,
};

export function estimateDistanceFromMiramasKm(city?: string | null): number {
  if (!city) return 15;
  const normalized = city
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  for (const [slug, km] of Object.entries(CITY_DISTANCES_FROM_MIRAMAS_KM)) {
    if (normalized === slug || normalized.includes(slug)) {
      return km;
    }
  }
  return 22;
}

export interface UnitCountsInput {
  split: number;
  curativeSplit?: number;
  gainable: number;
  cassette: number;
  console: number;
}

const MULTI_UNIT_SERVICES = new Set([
  'preventive',
  'curative',
  'gainable',
  'console',
  'cassette',
  'double-split',
  'tri-split',
  'vrv',
]);

/**
 * Calcul serveur officiel du montant TTC et de la durée réelle
 * à partir exclusivement de STRIPE_CATALOG (interdit toute manipulation client du prix).
 */
export function computeServerBookingPrice(params: {
  serviceId: string;
  unitCounts?: UnitCountsInput | null;
  isVrv?: boolean;
}): { totalAmountTTC: number; durationMins: number } {
  const { serviceId, unitCounts, isVrv = false } = params;
  const isCurative = serviceId === 'curative';

  if (MULTI_UNIT_SERVICES.has(serviceId) && unitCounts) {
    const splitQty = Math.max(0, Math.floor(unitCounts.split || 0));
    const curativeSplitQty = Math.max(0, Math.floor(unitCounts.curativeSplit || 0));
    const gainableQty = Math.max(0, Math.floor(unitCounts.gainable || 0));
    const cassetteQty = Math.max(0, Math.floor(unitCounts.cassette || 0));
    const consoleQty = Math.max(0, Math.floor(unitCounts.console || 0));

    let splitsPrice = 0;
    if (isCurative) {
      splitsPrice = splitQty * STRIPE_CATALOG['curative-split'].price;
    } else if (splitQty >= 3) {
      // 3 unités = 380 €, puis 130 € TTC par unité supplémentaire dès la 4e
      splitsPrice = STRIPE_CATALOG['tri-split'].price + (splitQty - 3) * 130;
    } else if (splitQty === 2) {
      splitsPrice = STRIPE_CATALOG['double-split'].price;
    } else if (splitQty === 1) {
      splitsPrice = STRIPE_CATALOG['preventive-split'].price;
    }

    // Climatisation murale curative : 192 € / unité, PAS de tarif dégressif (nettoyage en profondeur plus long)
    const curativeSplitsPrice = curativeSplitQty * STRIPE_CATALOG['curative-split'].price;

    const gainableUnitPrice = isCurative
      ? STRIPE_CATALOG['curative-gainable'].price
      : STRIPE_CATALOG['preventive-gainable'].price;
    const cassetteUnitPrice = isCurative
      ? STRIPE_CATALOG['curative-cassette'].price
      : STRIPE_CATALOG['preventive-cassette'].price;
    const consoleUnitPrice = isCurative
      ? STRIPE_CATALOG['curative-console'].price
      : STRIPE_CATALOG['preventive-console'].price;

    const rawTotal =
      splitsPrice +
      curativeSplitsPrice +
      gainableQty * gainableUnitPrice +
      cassetteQty * cassetteUnitPrice +
      consoleQty * consoleUnitPrice;

    const unitDuration = isCurative ? 60 : 45;
    let durationMins = (splitQty + gainableQty + cassetteQty + consoleQty) * unitDuration + curativeSplitQty * 60;
    if (!isCurative && curativeSplitQty === 0 && (splitQty === 2 || splitQty === 3) && gainableQty === 0 && cassetteQty === 0 && consoleQty === 0) {
      durationMins = 120;
    }

    return {
      totalAmountTTC: isVrv ? Math.round(rawTotal * 0.8 * 100) / 100 : rawTotal,
      durationMins: Math.max(45, durationMins),
    };
  }

  const catalogMap: Record<string, { price: number; duration: number }> = {
    devis: { price: STRIPE_CATALOG.devis.price, duration: 45 },
    diagnostic: { price: STRIPE_CATALOG.diagnostic.price, duration: 45 },
    preventive: { price: STRIPE_CATALOG['preventive-split'].price, duration: 45 },
    curative: { price: STRIPE_CATALOG['curative-split'].price, duration: 60 },
    'double-split': { price: STRIPE_CATALOG['double-split'].price, duration: 120 },
    'tri-split': { price: STRIPE_CATALOG['tri-split'].price, duration: 120 },
    gainable: { price: STRIPE_CATALOG['preventive-gainable'].price, duration: 45 },
    'curative-gainable': { price: STRIPE_CATALOG['curative-gainable'].price, duration: 60 },
    console: { price: STRIPE_CATALOG['preventive-console'].price, duration: 45 },
    'curative-console': { price: STRIPE_CATALOG['curative-console'].price, duration: 60 },
    cassette: { price: STRIPE_CATALOG['preventive-cassette'].price, duration: 45 },
    'curative-cassette': { price: STRIPE_CATALOG['curative-cassette'].price, duration: 60 },
    thermodynamique: { price: STRIPE_CATALOG.thermodynamique.price, duration: 45 },
    'pac-air-eau': { price: STRIPE_CATALOG['pac-air-eau'].price, duration: 45 },
    'entretien-vmc': { price: STRIPE_CATALOG['entretien-vmc'].price, duration: 150 },
    'reprogrammation-thermostat': { price: STRIPE_CATALOG['reprogrammation-thermostat'].price, duration: 90 },
    vrv: { price: 0, duration: 90 },
  };

  const entry = catalogMap[serviceId];
  if (!entry) {
    throw new Error(`Prestation inconnue du catalogue: ${serviceId}`);
  }
  return { totalAmountTTC: entry.price, durationMins: entry.duration };
}

export interface ProfitabilityInput {
  amountNetTTC: number; // Montant TTC réellement encaissé net de remboursements
  tvaRatePct: number; // ex: 20
  stripeFeeEur: number; // Frais Stripe réels (balance_transaction.fee)
  durationOnSiteMins: number;
  travelMins: number;
  distanceOneWayKm: number;
  hourlyLaborCostEur: number;
  fuelCostPerKmEur: number;
  consumablesCostEur: number;
  otherChargesEur: number;
  adCostAllocatedEur: number;
  targetNetMarginPct?: number; // ex: 50%
}

export interface ProfitabilityResult {
  revenueNetTTC: number;
  revenueHT: number;
  tvaAmountEur: number;
  totalHoursMobilized: number;
  laborCostEur: number;
  fuelRoundtripCostEur: number;
  consumablesCostEur: number;
  stripeFeeEur: number;
  otherChargesEur: number;
  directCostBeforeAdsEur: number;
  grossMarginBeforeAdsEur: number;
  maxAcceptableCpaEur: number;
  recommendedTargetCpaEur: number;
  netMarginAfterAdsEur: number;
  netMarginPctOfHT: number;
  revenueHTPerHour: number;
  revenueTTCPerHour: number;
  netMarginPerHour: number;
}

export function computeInterventionProfitability(input: ProfitabilityInput): ProfitabilityResult {
  const round2 = (n: number) => Math.round(n * 100) / 100;

  const revenueNetTTC = Math.max(0, input.amountNetTTC);
  const tvaDivisor = 1 + Math.max(0, input.tvaRatePct) / 100;
  const revenueHT = round2(revenueNetTTC / tvaDivisor);
  const tvaAmountEur = round2(revenueNetTTC - revenueHT);

  const totalMins = Math.max(15, (input.durationOnSiteMins || 45) + (input.travelMins || 0));
  const totalHoursMobilized = round2(totalMins / 60);

  const laborCostEur = round2((totalMins / 60) * Math.max(0, input.hourlyLaborCostEur));
  const fuelRoundtripCostEur = round2(Math.max(0, input.distanceOneWayKm) * 2 * Math.max(0, input.fuelCostPerKmEur));
  const consumablesCostEur = round2(Math.max(0, input.consumablesCostEur));
  const stripeFeeEur = round2(Math.max(0, input.stripeFeeEur));
  const otherChargesEur = round2(Math.max(0, input.otherChargesEur));

  const directCostBeforeAdsEur = round2(
    laborCostEur + fuelRoundtripCostEur + consumablesCostEur + stripeFeeEur + otherChargesEur
  );
  const grossMarginBeforeAdsEur = round2(revenueHT - directCostBeforeAdsEur);
  const maxAcceptableCpaEur = Math.max(0, grossMarginBeforeAdsEur);

  const keepRatio = Math.min(0.95, Math.max(0, (input.targetNetMarginPct ?? 50) / 100));
  const recommendedTargetCpaEur = round2(Math.max(0, grossMarginBeforeAdsEur * (1 - keepRatio)));

  const netMarginAfterAdsEur = round2(grossMarginBeforeAdsEur - Math.max(0, input.adCostAllocatedEur));
  const netMarginPctOfHT = revenueHT > 0 ? round2((netMarginAfterAdsEur / revenueHT) * 100) : 0;

  const hours = totalMins / 60;
  const revenueHTPerHour = hours > 0 ? round2(revenueHT / hours) : 0;
  const revenueTTCPerHour = hours > 0 ? round2(revenueNetTTC / hours) : 0;
  const netMarginPerHour = hours > 0 ? round2(netMarginAfterAdsEur / hours) : 0;

  return {
    revenueNetTTC: round2(revenueNetTTC),
    revenueHT,
    tvaAmountEur,
    totalHoursMobilized,
    laborCostEur,
    fuelRoundtripCostEur,
    consumablesCostEur,
    stripeFeeEur,
    otherChargesEur,
    directCostBeforeAdsEur,
    grossMarginBeforeAdsEur,
    maxAcceptableCpaEur,
    recommendedTargetCpaEur,
    netMarginAfterAdsEur,
    netMarginPctOfHT,
    revenueHTPerHour,
    revenueTTCPerHour,
    netMarginPerHour,
  };
}

export function simulateAdBudgetForTarget(params: {
  targetRevenueTTC: number;
  avgBasketTTC: number;
  cpcEur: number;
  visitToCheckoutRatePct: number;
  checkoutToPaidRatePct: number;
}) {
  const round2 = (n: number) => Math.round(n * 100) / 100;
  const basket = Math.max(1, params.avgBasketTTC);
  const requiredPaidBookings = Math.ceil(Math.max(0, params.targetRevenueTTC) / basket);
  const projectedRevenueTTC = round2(requiredPaidBookings * basket);

  const checkoutCompletionRatio = Math.max(0.01, Math.min(1, params.checkoutToPaidRatePct / 100));
  const visitToCheckoutRatio = Math.max(0.005, Math.min(1, params.visitToCheckoutRatePct / 100));
  const overallConversionRatePct = round2(visitToCheckoutRatio * checkoutCompletionRatio * 100);

  const requiredCheckouts = Math.ceil(requiredPaidBookings / checkoutCompletionRatio);
  const requiredClicks = Math.ceil(requiredCheckouts / visitToCheckoutRatio);
  const estimatedAdBudgetEur = round2(requiredClicks * Math.max(0.1, params.cpcEur));
  const estimatedCpaEur = requiredPaidBookings > 0 ? round2(estimatedAdBudgetEur / requiredPaidBookings) : 0;
  const estimatedRoas = estimatedAdBudgetEur > 0 ? round2(projectedRevenueTTC / estimatedAdBudgetEur) : 0;

  return {
    requiredPaidBookings,
    projectedRevenueTTC,
    requiredCheckouts,
    requiredClicks,
    overallConversionRatePct,
    estimatedAdBudgetEur,
    estimatedCpaEur,
    estimatedRoas,
  };
}
