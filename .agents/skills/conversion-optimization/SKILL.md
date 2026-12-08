---
name: conversion-optimization
description: >-
  Use this skill when auditing or improving user conversion rate (CRO), mobile booking UX, checkout abandonment (currently 69.8% on Stripe Checkout), trust signals, or booking friction on AirGEnergie's reservation pages without breaking production SEO/GEO.
---

# Conversion Optimization (CRO) — Parcours Réservation Directe AirGEnergie

## 1. Domaine d'expertise
Optimisation du taux de conversion e-commerce de services à domicile sur mobile et desktop : réduction des frictions entre l'arrivée publicitaire (`/reservation-en-ligne` et `/reservation-en-ligne/[service]`), le `BookingWizard` et la validation finale du paiement Stripe Checkout.

## 2. Description et conditions d'activation
Activer ce skill pour :
- Analyser les abandons aux étapes 1 à 6 du parcours de réservation.
- Améliorer l'ergonomie mobile (69,6 % des clics actuels d'AirGEnergie proviennent du mobile !) et la réassurance tarifaire/réglementaire.
- Alimenter les recommandations CRO de l'Assistant IA à partir des données réelles d'abandon enregistrées en base.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- **Constat réel chiffré issu de l'audit Stripe Live** : Sur **43 sessions Stripe Checkout créées**, **13 ont été payées (30,2 %)** et **30 ont été abandonnées (69,8 %)**.
- **Impact financier direct sur l'objectif de 20 000 €** : Passer le taux de finalisation Checkout de **30,2 % à 50 %** réduit de **40 % le budget Google Ads nécessaire** pour atteindre `5 000 € TTC/mois` (soit une économie de plusieurs centaines d'euros par mois sur l'enveloppe de `2 000 €` !).

## 4. Instructions détaillées
1. **Diagnostic des freins réels identifiés dans le code actuel (`ReservationClient.tsx` & `BookingWizard.tsx`)** :
   - *Frein #1 — Double sélection sur `/reservation-en-ligne`* : L'utilisateur parcourt 14 cartes longues (avec 6–8 puces chacune), puis arrive sur `BookingWizard` qui affiche « Aucune prestation sélectionnée » tant qu'il n'a pas cliqué sur une carte au-dessus, sans sélecteur rapide intégré directement dans l'état vide du Wizard !
   - *Frein #2 — Paramètre URL de présélection absent* : Permettre aux annonces Google Ads d'ouvrir directement `/reservation-en-ligne?service=pac-air-eau#reserve` (ou `/reservation-en-ligne/pac-air-eau#reserve`) avec la prestation **déjà pré-sélectionnée** dans `BookingWizard` et le scroll positionné sur le calendrier !
   - *Frein #3 — Moyens de paiement mobiles rapides sur Stripe Checkout* : Actuellement `POST /api/checkout` force `payment_method_types: ['card']`. Remplacer ou enrichir pour activer les wallets mobiles instantanés (**Apple Pay** et **Google Pay** inclus via carte/payment method configuration Stripe) afin d'éviter la saisie manuelle des 16 chiffres CB sur smartphone.
   - *Frein #4 — Avertissement anxiogène à l'étape 2* : L'encadré jaune « Air G Énergie se réserve le droit d'annuler l'entretien ou de le convertir en diagnostic facturable à 100 € » juste avant le paiement est juridiquement utile mais doit être formulé de manière rassurante (*« Contrôle de bon fonctionnement offert avant nettoyage : si votre appareil est en panne, votre règlement est ajusté/déduit sur le diagnostic officiel à 100 € TTC — aucune mauvaise surprise »*).
   - *Frein #5 — Page `/booking/cancelled` sans récupération de panier* : Quand un client annule ou échoue sur Stripe, lui permettre de reprendre en 1 clic sa réservation pré-remplie (ou proposer un rappel/lien de paiement Stripe) au lieu de lui faire ressaisir date, créneau et adresse.
2. **Instrumentation CRO** :
   - Mesurer le taux de passage étape par étape (`Vue page` → `Prestation choisie` → `Jour cliqué` → `Créneau choisi` → `Formulaire soumis` → `Stripe payé`) segmenté par **Mobile vs Desktop** et par **Prestation**.

## 5. Contraintes
- **Ne jamais dégrader le SEO/GEO acquis** lors de la Release `ea371ae` du 18/11/2026 : conserver le rendu SSR des 2 833 mots, le H1, le JSON-LD `Service`/`OfferCatalog`/`FAQPage` et le TTFB statique/ISR rapide (`50–75 ms`).
- Ne jamais utiliser de faux compteurs d'urgence (« Plus qu'1 place ! » fictif) : n'afficher que les vraies disponibilités issues de Google Calendar.

## 6. Bonnes pratiques
- Sur mobile, afficher une barre sticky discrète en bas d'écran dès qu'une prestation est sélectionnée (*« Forfait sélectionné : 156 € TTC — Choisir mon créneau → »*).
- Mettre en avant sous le bouton « Payer & Confirmer mon créneau » les 3 preuves de confiance décisives : **Facture TVA & Attestation Cerfa incluses • Artisan RGE Miramas (13) • Paiement Stripe 100 % sécurisé (Apple Pay / CB)**.

## 7. Procédures de validation
- Tester sur viewport mobile (`375×812` iPhone et `360×800` Android via Playwright) que le parcours complet jusqu'à Stripe Checkout nécessite moins de 45 secondes et qu'aucun élément ne déborde horizontalement.
- Comparer le taux de complétion Checkout avant/après chaque ajustement sur une base statistique réelle.

## 8. Références aux documentations officielles
- Stripe Checkout Conversion Best Practices (Wallets, Mobile UX) : https://docs.stripe.com/payments/checkout/Conversion
- Web.dev Core Web Vitals & Mobile Form Best Practices : https://web.dev/articles/payment-and-address-form-best-practices

## 9. Erreurs à éviter
- Demander la création d'un compte client avec mot de passe avant de payer une réservation (tue la conversion mobile ; le compte/fiche client doit être créé automatiquement en arrière-plan à partir de l'email et du téléphone Stripe !).
- Multiplier les champs facultatifs obligatoires sur mobile.
