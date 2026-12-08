---
name: google-business-profile
description: >-
  Use this skill when auditing, configuring, tracking, or integrating Google Business Profile (Fiche d'établissement Google) for AirGEnergie, including booking links, UTM tracking, service/price catalog alignment, review strategy, and GBP Performance API statistics.
---

# Google Business Profile (Fiche Google) — AirGEnergie Miramas & Bouches-du-Rhône

## 1. Domaine d'expertise
Optimisation conversion et intégration API officielle **Google Business Profile APIs** (`Business Information API`, `Business Profile Performance API`) pour un artisan CVC local certifié RGE, avec suivi analytique granulaire vers `/reservation-en-ligne`.

## 2. Description et conditions d'activation
Activer ce skill dès qu'une tâche touche :
- L'intégration des statistiques officielles de la fiche Google (appels, clics site web, clics rendez-vous, demandes d'itinéraire, impressions Maps/Search) dans `/admin/sources` ou `/admin/gbp`.
- La configuration du lien de prise de rendez-vous tracké, du catalogue des services & tarifs GBP, et de la documentation des étapes manuelles Google Business Profile.
- La distinction stricte entre réservations issues de **Google Ads**, **Fiche Google (GBP)** et **SEO naturel**.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Transformer gratuitement le trafic à très haute confiance de la fiche Google Air G Énergie (avis clients 5★, proximité Miramas / Pays Salonais / 13) en **réservations payées en direct**, réduisant ainsi le coût d'acquisition moyen global et ménageant l'enveloppe de `2 000 €` Google Ads.
- Capitaliser sur la migration déjà réalisée le 18/11/2026 (suppression de l'ancien lien Wix `/book-online?rwg_token=`) en déployant l'URL officielle de tracking exigée :
  `https://www.airgenergie.fr/reservation-en-ligne?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile`

## 4. Instructions détaillées
1. **Capacités réelles de la catégorie GBP CVC (`Chauffagiste` / `Fournisseur de systèmes de climatisation` / `Service de réparation de systèmes de climatisation`)** :
   - **Lien de prise de rendez-vous (`Appointment links` / `URL de réservation`)** : **OUI, 100 % disponible** gratuitement pour les catégories CVC en France. Il pointe directement vers `https://www.airgenergie.fr/reservation-en-ligne?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile` sans frais de partenaire tiers.
   - **Bouton « Réserver » natif Reserve with Google (RwG)** : Nécessite un agrégateur partenaire agréé par Google (souvent payant ou à commission, comme l'ancien connecteur Wix Bookings qui générait les 93 URLs `/book-online?rwg_token=`). **À NE PAS activer via un tiers payant** : le lien de prise de rendez-vous direct gratuit + lien site principal tracké redirige le client sans commission directement vers le tunnel Stripe d'AirGEnergie.
   - **Affichage des Prestations & Tarifs (`ServiceList`)** : **OUI, supporté** par catégorie principale et sous-catégories, avec nom du service, **tarif fixe TTC réel** (issu de `STRIPE_CATALOG`) et description de 300 caractères.
   - **Google Posts (Actualités / Offres saisonnières)** : Permet de publier chaque mois (Jan, Fév, Mar, Avr 2027) une carte « Offre / Actualité » avec bouton *Réserver en ligne* muni d'un `utm_content=gbp_post_jan2027` spécifique.
2. **Intégration API Officielle (`Business Profile Performance API`)** :
   - Endpoint : `https://businessprofileperformance.googleapis.com/v1/locations/{locationId}:fetchMultiDailyMetricsTimeSeries`
   - Métriques récupérables : `WEBSITE_CLICKS`, `CALL_CLICKS`, `BUSINESS_DIRECTION_REQUESTS`, `BUSINESS_BOOKINGS`, `BUSINESS_IMPRESSIONS_DESKTOP_MAPS`, `BUSINESS_IMPRESSIONS_MOBILE_MAPS`, `BUSINESS_IMPRESSIONS_DESKTOP_SEARCH`, `BUSINESS_IMPRESSIONS_MOBILE_SEARCH`.
   - Prérequis important à documenter et gérer dans `/admin/settings` : l'accès aux APIs GBP nécessite l'approbation du formulaire officiel Google *GBP API Access Request* sur le `GOOGLE_PROJECT_ID` (délai Google habituel : 2 à 14 jours ouvrés) + authentification OAuth2 du compte propriétaire de la fiche. Tant que l'approbation OAuth GBP n'est pas active, les réservations et visites GBP sont **déjà mesurées à 100 %** grâce aux paramètres UTM `utm_campaign=google_business_profile` !
3. **Alignement 1:1 Catalogue GBP ↔ `STRIPE_CATALOG`** :
   Générer dans `/admin` une fiche prête à copier-coller (ou synchroniser via `locations.updateServiceList` dès accès API approuvé) contenant exactement les tarifs réels :
   - Entretien climatisation préventif Mono-split : **156 €**
   - Entretien climatisation Curatif vapeur 100°C : **192 €**
   - Forfait entretien Bi-split : **270 €** | Tri-split : **380 €**
   - Entretien climatisation gainable & Airzone : **220 €**
   - Entretien Pompe à Chaleur Air/Eau : **270 €**
   - Entretien ballon thermodynamique : **174 €**
   - Entretien annuel VMC : **230 €**
   - Re-programmation thermostat Airzone : **200 €**
   - Diagnostic & Rapport de panne officiel assurance : **100 €**

## 5. Contraintes
- Distinguer sans ambiguïté dans la logique d'attribution :
  - Si `gclid` / `gbraid` / `wbraid` ou `utm_medium=cpc` est présent (y compris une extension de lieu Google Ads issue de GBP !) → classer en **`Google Ads`** (car c'est un clic payant).
  - Si `utm_campaign=google_business_profile` sans `gclid` → classer en **`Fiche Google (Organique)`**.
  - Si `referrer` Google sans UTM ni `gclid` → classer en **`Référencement naturel (SEO)`**.
- Respecter strictement la charte NAP d'Air G Énergie SARL (`3 rue du Pourra, 13140 Miramas`, `04 13 41 49 01`).

## 6. Bonnes pratiques
- Distinguer l'UTM du lien « Site Web » de la fiche (`utm_content=website_button`) et celui du lien « Rendez-vous » (`utm_content=appointment_link`) tout en gardant `utm_source=google&utm_medium=organic&utm_campaign=google_business_profile` pour mesurer quel bouton convertit le mieux.

## 7. Procédures de validation
- Tester l'URL `https://www.airgenergie.fr/reservation-en-ligne?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile` de bout en bout en dev : vérifier qu'aucune redirection ne supprime la query string et que la réservation enregistrée porte bien `acquisition_channel = 'google_business_profile'`.

## 8. Références aux documentations officielles
- Business Profile Performance API : https://developers.google.com/my-business/reference/performance/rest
- Demande d'accès API GBP (Prerequisites) : https://developers.google.com/my-business/content/prereqs

## 9. Erreurs à éviter
- Souscrire à un prestataire tiers payant « Reserve with Google » qui prélève une commission ou un abonnement mensuel alors que le lien de rendez-vous natif GBP vers `/reservation-en-ligne` est gratuit et encaisse directement sur le Stripe d'AirGEnergie.
- Mettre le même lien sans UTM sur la fiche Google (ce qui ferait tomber les réservations Maps dans le trafic SEO générique ou Direct).
