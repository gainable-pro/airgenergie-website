---
name: automated-testing
description: >-
  Use this skill when writing or running unit tests, financial calculation tests, API integration tests, webhook signature/idempotency tests, or Playwright end-to-end tests for AirGEnergie Acquisition Manager and the online booking funnel.
---

# Automated Testing & Quality Assurance — AirGEnergie

## 1. Domaine d'expertise
Stratégie de tests automatisés pyramidale (Tests unitaires financiers & attribution, Tests d'intégration API/Webhooks Stripe & Google Calendar mockés, Tests End-to-End Playwright desktop & mobile) garantissant zéro régression sur le tunnel d'encaissement en production.

## 2. Description et conditions d'activation
Activer ce skill à chaque fin de phase de développement ou lors de la modification :
- Des calculs financiers (TVA, frais Stripe, marges, CPA max, ROAS, prévisions fin de mois).
- Du parcours de réservation (`BookingWizard`), de `/api/checkout` ou de `/api/webhooks/stripe`.
- Des contrôles de sécurité `/admin` et des garde-fous Google Ads (`status: 'PAUSED'`, plafonds budgétaires).

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Garantir qu'aucune mise à jour n'interrompe jamais la prise de réservation sur `https://www.airgenergie.fr/reservation-en-ligne` pendant la campagne Janvier–Avril 2027 (un seul bug de checkout un week-end de froid coûte `500 € à 1 000 €` de CA perdu !).
- Résorber progressivement la dette technique identifiée à l'audit : `typescript: { ignoreBuildErrors: true }` dans `next.config.ts` et l'absence actuelle de suite de tests automatisés dans `package.json`.

## 4. Instructions détaillées
1. **Niveau 1 — Tests Unitaires Métier & Financiers (Node.js native test runner `node --test` ou Vitest léger, zéro lourdeur inutile)** :
   - *Tarification & Configurateur* : Vérifier tous les cas de `STRIPE_CATALOG` et `calculateUnitTotal` (1 split = `156 €`, 2 splits = `270 €`, 3 splits = `380 €`, 4 splits = `536 €`, curatif vapeur = `192 €`, PAC Air/Eau = `270 €`, VMC = `230 €`, remise VRV `-20 %`).
   - *Rentabilité* : Vérifier HT/TTC, imputation exacte `stripe_fee_eur`, soustraction des remboursements, CPA max acceptable, CA/heure avec durée terrain + trajet.
   - *Attribution* : Vérifier la classification déterministe (`gclid` → `Google Ads`, `utm_campaign=google_business_profile` → `Fiche Google`, referrer Google sans `gclid` → `SEO`, referrer `chatgpt.com` → `IA Générative`, client connu → `Ancien client`).
   - *Fuseaux horaires Agenda* : Tester `parseDateTimeParis` en janvier (`+01:00`) ET en avril après le passage à l'heure d'été du 28/03/2027 (`+02:00`).
2. **Niveau 2 — Tests de Sécurité & Garde-Fous API** :
   - Vérifier que toute route `/api/admin/*` retourne `401` sans session admin valide.
   - Vérifier que le service de création de campagne Google Ads rejette avec une erreur explicite tout payload dont `status !== 'PAUSED'` ou dont le budget dépasse le plafond restant sur les `2 000 €`.
   - Vérifier que `/api/webhooks/stripe` rejette en `400` toute signature invalide et est 100 % idempotent sur double envoi du même `event.id`.
3. **Niveau 3 — Tests End-to-End Playwright (Mobile `375×812` & Desktop `1440×900`)** :
   - Parcours visiteur avec `?utm_source=google&utm_medium=cpc&utm_campaign=test_pac_hiver&gclid=test_gclid_123` → sélection `Entretien Pompe à Chaleur Air/Eau (270 €)` → sélection d'une date et d'un créneau disponible → saisie coordonnées → vérification du payload `/api/checkout` (présence des métadonnées d'attribution et du tarif serveur exact `270 €`).
   - Parcours Admin : redirection `/admin` → `/admin/login` → connexion → affichage des 13 rubriques sans erreur console ni fuite de secret.

## 5. Contraintes
- **Zéro appel mutatif réel vers Stripe Live, Google Ads Live, Google Calendar Live ou ProGBat Live pendant les tests automatisés** : utiliser systématiquement des clés Stripe Test (`sk_test_...`) ou des mocks/stubs déterministes.
- Privilégier le runner natif `node --test` (Node 24 déjà installé) + Playwright (déjà vérifié v1.65.2) pour éviter d'alourdir `node_modules`.

## 6. Bonnes pratiques
- Tester systématiquement les cas limites ("edge cases") : `0` dépense Ads (ROAS = `N/A`, pas `Infinity` ni `NaN`), remboursement intégral de `100 %` d'une réservation, dimanche désactivé dans le calendrier, événement `Présence apprenti` non bloquant.

## 7. Procédures de validation
- Toute phase du plan de développement doit passer :
  1. `npx tsc --noEmit` (0 erreur TypeScript sur les fichiers créés/modifiés)
  2. `node --test` (100 % des tests unitaires financiers/sécurité verts)
  3. Test fumée Playwright sur l'environnement local `http://localhost:3000`.

## 8. Références aux documentations officielles
- Node.js Built-in Test Runner (v24) : https://nodejs.org/api/test.html
- Playwright Testing Documentation : https://playwright.dev/docs/intro
- Stripe Testing & Webhook Simulation : https://docs.stripe.com/testing

## 9. Erreurs à éviter
- Exécuter un test E2E de réservation gratuite (`devis`, `0 €`) contre l'environnement connecté au vrai `GOOGLE_CALENDAR_ID=airgenergie@gmail.com` et à `PROGBAT_API_TOKEN` de production (cela créerait de vrais rendez-vous dans l'agenda de Maroan et lui enverrait de vrais emails Resend ! Toujours isoler via variables `.env.test`).
