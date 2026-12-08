import { registerHooks } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && !path.extname(specifier) && context.parentURL) {
      const candidate = path.resolve(path.dirname(fileURLToPath(context.parentURL)), `${specifier}.ts`);
      if (fs.existsSync(candidate)) {
        return nextResolve(pathToFileURL(candidate).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

import test from 'node:test';
import assert from 'node:assert/strict';
const {
  classifyAcquisitionChannel,
  computeInterventionProfitability,
  computeServerBookingPrice,
  estimateDistanceFromMiramasKm,
  simulateAdBudgetForTarget,
} = await import('../src/lib/acquisition-math.ts');

test('1. Tarification serveur STRIPE_CATALOG exacte (zéro tarif fictif)', () => {
  assert.deepEqual(computeServerBookingPrice({ serviceId: 'preventive' }), {
    totalAmountTTC: 156,
    durationMins: 45,
  });
  assert.deepEqual(computeServerBookingPrice({ serviceId: 'curative' }), {
    totalAmountTTC: 192,
    durationMins: 60,
  });
  assert.deepEqual(computeServerBookingPrice({ serviceId: 'pac-air-eau' }), {
    totalAmountTTC: 270,
    durationMins: 45,
  });
  assert.deepEqual(computeServerBookingPrice({ serviceId: 'entretien-vmc' }), {
    totalAmountTTC: 230,
    durationMins: 150,
  });
  assert.deepEqual(computeServerBookingPrice({ serviceId: 'reprogrammation-thermostat' }), {
    totalAmountTTC: 200,
    durationMins: 90,
  });
  assert.deepEqual(
    computeServerBookingPrice({
      serviceId: 'tri-split',
      unitCounts: { split: 3, gainable: 0, cassette: 0, console: 0 },
    }),
    { totalAmountTTC: 380, durationMins: 120 }
  );
  // 4 splits = forfait tri-split 380 + 1 split supplémentaire 130 = 510 €
  assert.equal(
    computeServerBookingPrice({
      serviceId: 'preventive',
      unitCounts: { split: 4, gainable: 0, cassette: 0, console: 0 },
    }).totalAmountTTC,
    510
  );
  // 2 clims murales curatives = 2 x 192 = 384 € (non dégressif)
  assert.equal(
    computeServerBookingPrice({
      serviceId: 'preventive',
      unitCounts: { split: 0, curativeSplit: 2, gainable: 0, cassette: 0, console: 0 },
    }).totalAmountTTC,
    384
  );
  // Remise VRV -20% sur 2 gainables (2 x 220 = 440 -> 352 €)
  assert.equal(
    computeServerBookingPrice({
      serviceId: 'vrv',
      unitCounts: { split: 0, gainable: 2, cassette: 0, console: 0 },
      isVrv: true,
    }).totalAmountTTC,
    352
  );
  assert.throws(() => computeServerBookingPrice({ serviceId: 'prestation-inexistante' }));
});

test('2. Classification déterministe des sources d’acquisition (Ads vs GBP vs SEO vs IA vs Fidélisation)', () => {
  assert.equal(
    classifyAcquisitionChannel({ gclid: 'EAIaIQobChMI_test', utmCampaign: 'google_business_profile' }),
    'google_ads'
  );
  assert.equal(
    classifyAcquisitionChannel({
      utmSource: 'google',
      utmMedium: 'organic',
      utmCampaign: 'google_business_profile',
    }),
    'google_business_profile'
  );
  assert.equal(
    classifyAcquisitionChannel({ referrer: 'https://chatgpt.com/' }),
    'ai_search'
  );
  assert.equal(
    classifyAcquisitionChannel({ utmSource: 'retention', utmMedium: 'email', utmCampaign: 'rappel_annuel_entretien' }),
    'returning_customer'
  );
  assert.equal(
    classifyAcquisitionChannel({ referrer: 'https://www.google.fr/search?q=entretien+clim+miramas' }),
    'seo_organic'
  );
  assert.equal(classifyAcquisitionChannel({}), 'direct');
});

test('3. Calcul exact de rentabilité par intervention, CPA Max et CA/heure', () => {
  // Exemple PAC Air/Eau 270 € TTC (225 € HT), 45 min site + 30 min trajet (1.25h), Salon-de-Provence (14 km de Miramas)
  const dist = estimateDistanceFromMiramasKm('Salon-de-Provence');
  assert.equal(dist, 14);

  const res = computeInterventionProfitability({
    amountNetTTC: 270,
    tvaRatePct: 20,
    stripeFeeEur: 4.3,
    durationOnSiteMins: 45,
    travelMins: 30,
    distanceOneWayKm: dist,
    hourlyLaborCostEur: 45,
    fuelCostPerKmEur: 0.32,
    consumablesCostEur: 9,
    otherChargesEur: 0,
    adCostAllocatedEur: 20,
    targetNetMarginPct: 50,
  });

  assert.equal(res.revenueHT, 225);
  assert.equal(res.totalHoursMobilized, 1.25);
  assert.equal(res.laborCostEur, 56.25);
  assert.equal(res.fuelRoundtripCostEur, 8.96); // 14 * 2 * 0.32
  assert.ok(res.maxAcceptableCpaEur > 140);
  assert.equal(res.netMarginAfterAdsEur, Math.round((res.grossMarginBeforeAdsEur - 20) * 100) / 100);
});

test('4. Simulateur commercial Janvier-Avril 2027 sur panier moyen réel (200.60 € TTC)', () => {
  const sim = simulateAdBudgetForTarget({
    targetRevenueTTC: 5000,
    avgBasketTTC: 200.6,
    cpcEur: 2.0,
    visitToCheckoutRatePct: 20,
    checkoutToPaidRatePct: 50,
  });
  assert.equal(sim.requiredPaidBookings, 25);
  assert.equal(sim.overallConversionRatePct, 10);
  assert.equal(sim.requiredClicks, 250);
  assert.equal(sim.estimatedAdBudgetEur, 500);
  assert.ok(sim.estimatedRoas >= 10);
});

test('5. Audit Sécurité : absence de fuite de secret ou mot de passe en clair dans src/, AGENTS.md et .agents/', () => {
  const roots = ['src', 'AGENTS.md', '.agents'];
  const forbiddenPatterns = [/sk_live_[A-Za-z0-9]{15,}/, /whsec_[A-Za-z0-9]{15,}/, /Monamoure07\*/];

  const scanPath = (p) => {
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(p)) {
        scanPath(path.join(p, entry));
      }
    } else if (/\.(ts|tsx|js|mjs|md|json|yaml|yml)$/.test(p)) {
      const content = fs.readFileSync(p, 'utf8');
      for (const pat of forbiddenPatterns) {
        assert.equal(pat.test(content), false, `Secret interdit détecté dans ${p}`);
      }
    }
  };

  for (const r of roots) {
    if (fs.existsSync(r)) scanPath(r);
  }
});
