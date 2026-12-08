---
name: google-ads-specialist
description: >-
  Use this skill whenever designing, auditing, configuring, querying, or managing Google Ads Search campaigns, ad groups, RSA ads, keywords, negative keywords, budgets, geo-targeting, or Google Ads API endpoints for AirGEnergie Acquisition Manager.
---

# Google Ads Specialist — AirGEnergie (Bouches-du-Rhône, Basse Saison Jan–Avr 2027)

## 1. Domaine d'expertise
Architecture et pilotage technique/marketing des campagnes **Google Ads Search** à haute intention transactionnelle, intégration serveur de l'**API officielle Google Ads** (`googleads.googleapis.com`, authentification OAuth2 + `GOOGLE_PROJECT_ID` sans developer token obsolète depuis le 09/09/2026) et usage en lecture seule de `google-ads-mcp`.

## 2. Description et conditions d'activation
Activer ce skill dès qu'une tâche concerne :
- La création ou l'architecture du module `/admin/google-ads` d'AirGEnergie Acquisition Manager.
- La génération d'une structure de campagne Search orientée réservation directe payée (`/reservation-en-ligne/[service]`).
- L'écriture de requêtes GAQL (termes de recherche, performances par appareil, commune, prestation, CPA, ROAS).
- La gestion des mots-clés négatifs, des enchères, de la planification horaire liée aux créneaux libres Google Calendar et des plafonds budgétaires.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Générer **5 000 € TTC / mois** de réservations payées en ligne de janvier à avril 2027 (**20 000 € TTC** cumulés).
- Respecter strictement l'enveloppe initiale de **2 000 €** (soit un budget d'amorçage maîtrisé de **15 € à 25 €/jour** réalloué dynamiquement vers les prestations à forte marge et forte saisonnalité hivernale).
- Maximiser la part des prestations hivernales et à panier élevé issues de `STRIPE_CATALOG` :
  - **PAC Air/Eau (`270 € TTC`, 45 min)** — obligatoire Décret 2020-912, pic d'usage chauffage hiver.
  - **Entretien annuel VMC (`230 € TTC`, 2h–3h)** — condensation/humidité hivernale + upsell remplacement VMC (`~693 € TTC`).
  - **Climatisation Gainable & Re-programmation Airzone (`220 €` / `200 €` / curatif `260 € TTC`)** — chauffage réversible principal en maison individuelle dans le 13.
  - **Bi-split (`270 € TTC`) & Tri-split (`380 € TTC`)** et **Curatif Vapeur 100°C (`192 € TTC`)** (odeurs/encrassement en mode chauffage).
  - **Diagnostic & Rapport de panne assurance (`100 € TTC`, 45 min)** — urgence panne chauffage hiver + levier de devis réparation/remplacement.
- **Exclure toute dépense publicitaire** vers `devis` (`0 €`) tant que l'objectif prioritaire est l'encaissement direct immédiat.

## 4. Instructions détaillées
1. **Structure de campagnes Search (SKAG/STAG thématiques par prestation payante)** :
   - Séparer les campagnes ou groupes d'annonces par intention tarifaire claire afin d'afficher le **prix réel TTC dès le titre RSA** (pré-qualification des clics, élimination des chasseurs de gratuit) :
     - *Groupe 1 — Entretien PAC Air/Eau 13* → URL finale : `/reservation-en-ligne/pac-air-eau` (Prix affiché : `270 € TTC`, Cerfa inclus).
     - *Groupe 2 — Entretien Clim & Curatif Vapeur 13* → URL finale : `/reservation-en-ligne` ou `/reservation-en-ligne/curative` (`dès 156 € TTC` / `Vapeur 192 €`).
     - *Groupe 3 — Entretien Gainable & Airzone 13* → URL finale : `/reservation-en-ligne/gainable` (`220 € TTC`) et `/reservation-en-ligne/reprogrammation-thermostat` (`200 € TTC`).
     - *Groupe 4 — Entretien VMC 13* → URL finale : `/reservation-en-ligne/entretien-vmc` (`230 € TTC`).
     - *Groupe 5 — Diagnostic Panne Clim/PAC Chauffage 13* → URL finale : `/reservation-en-ligne/diagnostic` (`100 € TTC`).
2. **Ciblage géographique chirurgical** :
   - Cibler uniquement **"Présence : personnes situées dans vos zones ciblées"** (`PRESENCE`, jamais `PRESENCE_OR_INTEREST`) dans un rayon rentable autour de **Miramas (13140)** : Pays Salonais, Étang de Berre (Istres, Martigues, Saint-Chamas, Vitrolles), Pays d'Aix, Alpilles, Arles, Côte Bleue (Carry-le-Rouet, Sausset-les-Pins).
3. **Correspondance & Mots-clés négatifs dès J0** :
   - Utiliser **Exact Match `[mot clé]`** et **Phrase Match `"mot clé"`** uniquement (interdire le Broad Match pur sur un budget de 2 000 €).
   - Injecter dès la création une liste d'exclusions obligatoire : `gratuit`, `soi même`, `tutoriel`, `youtube`, `produit nettoyant`, `bombe désinfectante`, `leroy merlin`, `castorama`, `bricoman`, `emploi`, `salaire`, `formation`, `stage`, `alternance`, `voiture`, `auto`, `norauto`, `feu vert`, `recharge gaz auto`, `location`, `occasion`, `mode d'emploi`, `pdf`.
4. **Création API en mode Brouillon / Pause obligatoire** :
   - Toute mutation `CampaignService` côté serveur Next.js DOIT imposer `status: 'PAUSED'`, `advertising_channel_type: 'SEARCH'`, désactiver le Réseau Display (`target_content_network: false`) et les partenaires de recherche initialement (`target_search_network: false`).
   - Enregistrer la proposition dans la table `ads_campaign_proposals` avec statut `pending_approval` avant tout appel d'activation.

## 5. Contraintes
- **Zéro activation automatique** : Seule une action authentifiée de `gmaroann@gmail.com` après revue du budget journalier peut passer une campagne de `PAUSED` à `ENABLED`.
- **Plafond budgétaire dur (Hard Cap)** : Vérifier en base le cumul `SUM(cost_micros)/1e6` avant toute proposition ; bloquer toute hausse si le plafond mensuel configuré ou l'enveloppe de `2 000 €` est atteint.
- **Conversion d'optimisation unique** : Optimiser uniquement sur l'action de conversion primaire `Réservation Payée Stripe` avec sa valeur dynamique réelle (jamais sur une vue de page ou un clic bouton).

## 6. Bonnes pratiques
- Démarrer en **Maximiser les clics (avec plafond CPC max strict)** ou **CPC manuel amélioré** jusqu'à obtenir 15–20 conversions payées vérifiées, puis basculer vers **Maximiser la valeur de conversion (ROAS cible)**.
- Afficher systématiquement dans les extensions d'annonces (Assets) : Prix réels `STRIPE_CATALOG`, Lieu (Miramas / Bouches-du-Rhône), Accroches (`Artisan RGE QualiPAC`, `Attestation Cerfa incluse`, `Créneau en direct 48h`, `Paiement sécurisé en ligne`).
- Coupler l'intensité budgétaire au taux de remplissage Google Calendar des 7 prochains jours ouvrés.

## 7. Procédures de validation
- Vérifier que chaque URL finale répond en `HTTP 200` (jamais de `301`/`308` qui ferait perdre ou altérer les paramètres `gclid` ou ralentirait le Quality Score).
- Utiliser `validate_only: true` sur l'API Google Ads avant toute écriture réelle pour vérifier l'absence d'erreur de politique ou de format RSA (15 titres $\le 30$ car., 4 descriptions $\le 90$ car.).
- Vérifier dans `admin_audit_logs` que chaque appel API Google Ads est horodaté avec le payload et le statut.

## 8. Références aux documentations officielles
- Google Ads API Reference (v18+/2026, OAuth & Cloud Project Access) : https://developers.google.com/google-ads/api/docs/start
- Skills officiels installés dans le projet : `.agents/skills/google-ads-api-quickstart/SKILL.md`, `.agents/skills/google-ads-api-mcp-setup/SKILL.md`, `.agents/skills/google-ads-api-account-diagnostics/SKILL.md`.

## 9. Erreurs à éviter
- Utiliser un ancien `developer-token` déprécié (sunset le 9 septembre 2026) au lieu de la configuration `GOOGLE_PROJECT_ID` + OAuth2 actuelle.
- Laisser `PRESENCE_OR_INTEREST` activé (gaspille 20 à 35 % du budget hors Bouches-du-Rhône).
- Activer le Réseau Display sur une campagne Search ou laisser Google appliquer les "Recommandations automatiques" (auto-apply) sur le compte.
- Envoyer du trafic payant sur la page d'accueil `/` au lieu de `/reservation-en-ligne` ou `/reservation-en-ligne/[service]`.
