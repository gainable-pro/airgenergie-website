---
name: conversion-tracking
description: >-
  Use this skill when implementing, auditing, or debugging Google Tag Manager, GA4, Google Ads Conversion Tracking, Google Data Manager API server-side conversions, Consent Mode v2 (RGPD), UTM/GCLID/GBRAID/WBRAID persistence, or funnel attribution across the AirGEnergie booking flow.
---

# Conversion Tracking & Attribution RGPD — AirGEnergie

## 1. Domaine d'expertise
Architecture complète de tracking e-commerce/réservation hybride (Client-side GTM/GA4 + Consent Mode v2 conforme CNIL/RGPD + Server-side Google Data Manager API / Enhanced Conversions), capture et persistance multi-étapes des identifiants publicitaires (`utm_*`, `gclid`, `gbraid`, `wbraid`, `referrer`) jusqu'au webhook Stripe et à la réalisation de l'intervention.

## 2. Description et conditions d'activation
Activer ce skill dès qu'on intervient sur :
- L'ajout du bandeau de consentement RGPD et Google Consent Mode v2 dans `src/app/layout.tsx` (uniquement sur les routes publiques, jamais dans `/admin`).
- L'instrumentation des 9 étapes du tunnel de réservation dans `ReservationClient.tsx`, `BookingWizard.tsx`, `/api/checkout`, `/api/webhooks/stripe` et `/booking/success`.
- La remontée des conversions payées vers Google Ads (avec montant réel TTC ou HT configuré de façon cohérente et déduplication `transaction_id`).
- L'onglet **Sources d'acquisition** (`/admin/attribution`).

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Combler le vide constaté lors de l'audit initial (**aucun GTM, aucun GA4, aucune capture UTM/GCLID actuellement installés**).
- Garantir que **100 % des réservations payées** de janvier à avril 2027 soient rattachées à leur canal réel :
  - `google_ads` (avec campagne, groupe d'annonces, mot-clé/terme si ValueTrack présent, `gclid`/`gbraid`/`wbraid`)
  - `google_business_profile` (`utm_source=google&utm_medium=organic&utm_campaign=google_business_profile`)
  - `seo_organic` (Google, Bing, moteurs IA : ChatGPT, Perplexity, Gemini via `document.referrer`)
  - `social`, `returning_customer` (client existant reconnu en base), `direct`, `other`.
- Optimiser l'algorithme Google Ads **exclusivement sur la réservation effectivement payée (`purchase`)** avec son montant réel, en éliminant tout risque de double comptabilisation.

## 4. Instructions détaillées
1. **Capture & Persistance First-Party de l'Attribution (`src/lib/attribution.ts`)** :
   - Dès l'atterrissage sur n'importe quelle page publique, capturer : `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `gbraid`, `wbraid`, `landing_page`, `initial_referrer`, `timestamp`.
   - Stocker en `first_touch` et `last_touch` (cookie first-party `airg_attr` 90 jours + `sessionStorage` de secours, dans le strict respect du consentement CNIL : les paramètres d'URL techniques nécessaires à la session sont transmis au checkout ; les cookies/identifiants publicitaires tiers et tags Google sont pilotés par Consent Mode v2 `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`).
2. **Passage à travers Stripe Checkout** :
   - Dans `BookingWizard.tsx` → `POST /api/checkout`, transmettre l'objet `attribution` et créer un enregistrement `bookings` en statut `checkout_started` en base Supabase AVANT la redirection vers Stripe, ET injecter `attribution_id`, `gclid`, `utm_source`, `utm_medium`, `utm_campaign` dans `session.metadata` Stripe (respecter la limite Stripe de 50 clés / 500 caractères par valeur).
3. **Les 9 Étapes standardisées du parcours AirGEnergie** :
   1. `page_view` (Visite du site)
   2. `view_item` (Consultation d'une prestation ou fiche `/reservation-en-ligne/[service]`)
   3. `begin_booking` (Sélection d'une prestation dans le catalogue / ouverture du configurateur d'unités)
   4. `select_slot` (Sélection date + créneau Google Calendar disponible)
   5. `begin_checkout` (Validation coordonnées + clic paiement → création session Stripe Checkout)
   6. `payment_confirmed` (**Vérité serveur** : webhook Stripe `checkout.session.completed` avec `payment_status === 'paid'`)
   7. `booking_validated` (Créneau Google Calendar + Facture ProGBat + Email confirmés)
   8. `intervention_completed` (Statut mis à jour dans `/admin` après passage du technicien)
   9. `booking_cancelled_or_refunded` (Webhook `charge.refunded` / `checkout.session.expired` / annulation admin)
4. **Anti-doublon Client + Serveur (Règle d'Or Google Ads)** :
   - Utiliser `session.id` (ou l'ID canonique `booking_id`) comme **`transaction_id` identique** côté `dataLayer` (`/booking/success`, déclenché uniquement après confirmation par `/api/checkout/session` que `paymentStatus === 'paid'` et une seule fois via verrou local/serveur) ET côté serveur via **Google Data Manager API** (`.agents/skills/data-manager-api-event-ingestion/SKILL.md`).

## 5. Contraintes
- **Conformité RGPD / CNIL obligatoire** : Mode par défaut `denied` pour `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` en France/EEE tant que l'utilisateur n'a pas accepté, avec bouton « Tout refuser » aussi visible que « Tout accepter ».
- **Hachage SHA-256 normalisé** (minuscules, trim, format E.164 `+33...` pour le téléphone) avant tout envoi Enhanced Conversions / Data Manager API, uniquement si le consentement `ad_user_data` est accordé.
- Ne jamais charger GTM/GA4 sur les routes `/admin/*` pour ne pas polluer les statistiques clients.

## 6. Bonnes pratiques
- Standardiser les modèles ValueTrack Google Ads : `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}&utm_term={keyword}&device={device}`.
- Mesurer précisément les abandons entre l'étape 4 (`select_slot`), l'étape 5 (`begin_checkout`) et l'étape 6 (`payment_confirmed`) pour réduire le taux d'abandon Stripe actuel (`69,8 %`).

## 7. Procédures de validation
- Vérifier avec Tag Assistant / Playwright en dev que `consent default` s'exécute **avant** tout chargement de conteneur GTM.
- Simuler un paiement Stripe Test + Webhook signé et vérifier qu'un seul `transaction_id` unique est émis, jamais doublé au rafraîchissement (F5) de `/booking/success`.

## 8. Références aux documentations officielles
- Google Consent Mode v2 : https://developers.google.com/tag-platform/security/guides/consent
- Google Ads Data Manager API Event Ingestion : `.agents/skills/data-manager-api-event-ingestion/SKILL.md` et `.agents/skills/data-manager-api-setup/references/node.md`
- Recommandations CNIL traceurs & cookies : https://www.cnil.fr/fr/cookies-et-autres-traceurs

## 9. Erreurs à éviter
- Déclencher une conversion Google Ads sur simple affichage de `/booking/success` sans vérifier `paymentStatus === 'paid'` côté serveur ou sans `transaction_id` (provoque des fausses conversions et fausse le Smart Bidding).
- Écraser `first_touch` / `gclid` lors du retour depuis `checkout.stripe.com` (exclure `stripe.com` des referrers externes !).
