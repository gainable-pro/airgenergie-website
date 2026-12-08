---
name: landing-page-expert
description: >-
  Use this skill when evaluating existing AirGEnergie service/booking pages for Google Ads Quality Score (landing page experience, message match, mobile load speed), or in future Phase 10 if a dedicated campaign landing page or quote-generation page becomes strictly necessary.
---

# Landing Page Expert & Ad Message-Match — AirGEnergie

## 1. Domaine d'expertise
Audit de pertinence publicitaire (**Google Ads Quality Score** : cohérence mot-clé ↔ annonce RSA ↔ H1/prix/CTA de la page d'atterrissage, vitesse mobile TTFB/LCP) et architecture de pages de destination haute conversion réutilisant les composants existants d'AirGEnergie.

## 2. Description et conditions d'activation
Activer ce skill pour :
- Évaluer quelle page existante d'AirGEnergie associer à chaque groupe d'annonces Google Ads.
- Optimiser le Quality Score (viser `8/10 à 10/10` pour payer chaque clic **20 % à 35 % moins cher** que les concurrents sur l'enveloppe de `2 000 €` !).
- Uniquement en **Phase 10 future** (et seulement si les statistiques prouvent qu'une page existante ne convertit pas assez ou pour lancer des campagnes d'installation Clim/PAC à devis), concevoir un gabarit de landing page modulaire.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- **RÈGLE STRICTE DU CAHIER DES CHARGES (§ 14)** : *« Ne pas créer de landing pages supplémentaires si les pages existantes répondent correctement aux besoins publicitaires. »*
- Bonne nouvelle confirmée par l'audit du code : **AirGEnergie dispose déjà de 15 pages de réservation ultra-ciblées et pré-rendues (SSG, TTFB ~50–75 ms)** qui correspondent 1:1 aux groupes d'annonces Google Ads !
  - Catalogue complet : `/reservation-en-ligne`
  - Mono-split 156 € : `/reservation-en-ligne/preventive`
  - Curatif vapeur 100°C 192 € : `/reservation-en-ligne/curative`
  - Bi-split 270 € : `/reservation-en-ligne/double-split`
  - Tri-split 380 € : `/reservation-en-ligne/tri-split`
  - Gainable 220 € : `/reservation-en-ligne/gainable`
  - Thermostat / Airzone 200 € : `/reservation-en-ligne/reprogrammation-thermostat`
  - PAC Air/Eau 270 € : `/reservation-en-ligne/pac-air-eau`
  - Ballon thermodynamique 174 € : `/reservation-en-ligne/thermodynamique`
  - VMC 230 € : `/reservation-en-ligne/entretien-vmc`
  - Console 165 € / Cassette 180 € / VRV -20 % : `/reservation-en-ligne/console`, `/cassette`, `/vrv`
  - Diagnostic panne 100 € : `/reservation-en-ligne/diagnostic`

## 4. Instructions détaillées
1. **Matrice d'appariement Google Ads → Pages Existantes (Zéro page superflue à créer en MVP)** :
   - Sur chaque fiche `/reservation-en-ligne/[service]`, le composant `BookingWizard` reçoit déjà `initialServiceId={service.id}` ! Cela signifie que le client arrivant depuis une annonce « Entretien PAC Air/Eau 270 € TTC » atterrit directement sur la fiche dédiée avec le **calendrier Google Calendar déjà déverrouillé sur PAC Air/Eau à 270 €**, sans avoir à chercher dans le catalogue de 14 cartes !
   - C'est un avantage concurrentiel majeur par rapport aux pages vitrines classiques : utiliser systématiquement `/reservation-en-ligne/[service]` pour les mots-clés spécifiques, et `/reservation-en-ligne` uniquement pour les mots-clés génériques multi-équipements.
2. **Critères d'audit Quality Score par page existante** :
   - Le **prix réel TTC** et le **nom exact de la prestation** sont visibles *Above the Fold* (au-dessus de la ligne de flottaison mobile `375×812`) avec un CTA direct vers `#wizard` / `#reserve`.
   - Temps de réponse serveur `< 150 ms` (préserver le rendu statique/ISR, ne jamais forcer `dynamic = 'force-dynamic'` sur `/reservation-en-ligne*`).
   - Présence des mentions légales, SIRET `90926625600017`, RGE QualiPAC et conditions tarifaires TTC claires (exigées par Google Ads Policy pour éviter toute suspension pour « Pratiques commerciales trompeuses / Services locaux »).
3. **Architecture préparée pour la Phase 10 future (évolutivité sans sur-ingénierie immédiate)** :
   - Prévoir dans le modèle de données `bookings` / `leads` un champ `landing_page_path` permettant de comparer le taux de conversion réel de chaque URL d'atterrissage dans `/admin` et dans l'Assistant IA avant toute décision de création d'une nouvelle page.

## 5. Contraintes
- Interdiction formelle de multiplier des pages satellites dupliquées qui cannibaliseraient le SEO local récemment nettoyé (`ea371ae`).
- Si une future landing page dédiée Google Ads est créée en Phase 10 (hors maillage SEO), lui appliquer `robots: { index: false, follow: false }` si elle duplique une page canonique existante.

## 6. Bonnes pratiques
- Vérifier que sur `/reservation-en-ligne/[service]`, un bouton d'ancre visible dès le Hero scrolle directement vers le calendrier `BookingWizard` sur mobile afin que l'utilisateur n'ait pas à scroller tout le texte explicatif s'il est prêt à réserver immédiatement.

## 7. Procédures de validation
- Vérifier que chacune des 14 URLs `/reservation-en-ligne/[service]` retourne `HTTP 200` direct sans redirection intermédiaire et pré-sélectionne bien le bon tarif `STRIPE_CATALOG`.

## 8. Références aux documentations officielles
- Google Ads Quality Score & Landing Page Experience : https://support.google.com/google-ads/answer/6167118
- Google Ads Destination Requirements Policy : https://support.google.com/adspolicy/answer/6368661

## 9. Erreurs à éviter
- Construire un générateur complexe de landing pages dès la Phase 1–4 alors que `/reservation-en-ligne/[service]` est déjà en production, ultra-rapide et pré-connecté à `BookingWizard` + Stripe + Google Calendar.
- Utiliser une URL finale avec redirection (`http://`, sans `www.`, ou `/book-online`) dans Google Ads.
