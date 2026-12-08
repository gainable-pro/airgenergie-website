---
name: local-market-research
description: >-
  Use this skill when analyzing search volumes, seasonality (especially January-April), CPC estimates, competition levels, geographic opportunities in Bouches-du-Rhône (13), or building the Google Ads Keyword Planner integration and budget/revenue simulator for AirGEnergie.
---

# Local Market Research & Simulateur Commercial — AirGEnergie (Département 13)

## 1. Domaine d'expertise
Étude de marché CVC locale dans les Bouches-du-Rhône (13) via `KeywordPlanIdeaService` et `KeywordPlanService` (Google Ads API officielle), croisée avec les données Google Search Console réelles d'AirGEnergie et l'historique réel d'encaissement Stripe Live.

## 2. Description et conditions d'activation
Activer ce skill pour :
- Concevoir ou alimenter l'onglet **Étude de marché** (`/admin/market-research`) et **Objectifs commerciaux** (`/admin/goals`).
- Interroger Keyword Planner (`GenerateKeywordIdeas`, `GenerateKeywordHistoricalMetrics`, `GenerateKeywordForecastMetrics`) sur la zone géographique Bouches-du-Rhône / communes à 50–70 km de Miramas.
- Construire et calibrer le simulateur budgétaire reliant Objectif CA (`5 000 €/mois`), Panier moyen réel, CPC, Taux de conversion visite→checkout et Taux de complétion Stripe Checkout.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Évaluer précisément le potentiel mensuel sur **Janvier, Février, Mars et Avril 2027** pour les 9 familles prioritaires :
  1. Entretien climatisation mono-split (`156 € TTC`)
  2. Entretien bi-split (`270 € TTC`) & tri-split (`380 € TTC`)
  3. Nettoyage curatif vapeur 100°C (`192 €` à `260 € TTC`)
  4. Entretien climatisation gainable (`220 € TTC`)
  5. Entretien & re-programmation Airzone / thermostat (`200 € TTC`)
  6. Entretien pompe à chaleur Air/Eau (`270 € TTC`)
  7. Entretien ballon thermodynamique (`174 € TTC`)
  8. Entretien annuel VMC (`230 € TTC`)
  9. Diagnostic & rapport de panne (`100 € TTC`)
- Identifier comment répartir les **2 000 €** initiaux sur les créneaux géographiques et saisonniers au meilleur ratio `(Panier TTC - Coûts directs) / CPA estimé`.

## 4. Instructions détaillées
1. **Paramétrage exact de `KeywordPlanIdeaService`** :
   - Langue : Français (`languageConstants/1002`).
   - Réseau : `GOOGLE_SEARCH` uniquement.
   - Ciblage géo : Bouches-du-Rhône (`geoTargetConstants/2250` France filtré au département 13 et critères géo des pôles : Aix-en-Provence, Marseille, Salon-de-Provence, Miramas, Istres, Martigues, Arles, Vitrolles, Aubagne, La Ciotat).
   - Récupérer obligatoirement `monthly_search_volumes` sur 12 à 24 mois afin d'isoler spécifiquement les volumes historiques de **Janvier, Février, Mars et Avril** (ne jamais se fier à la seule moyenne annuelle gonflée par juin-juillet !).
2. **Modélisation de la saisonnalité CVC dans le 13 (Janvier – Avril)** :
   - *Janvier – Février* : Forte demande sur **PAC Air/Eau (270 €)**, **Diagnostic panne chauffage clim/PAC (100 €)**, **Re-programmation Airzone/gainable (200 €)**, **Entretien VMC humidité (230 €)** et **Curatif odeurs chauffage (192 €)**.
   - *Mars – Avril* : Redémarrage pré-saison estivale sur **Entretien préventif mono/bi/tri-split (156 € / 270 € / 380 €)**, **Gainable (220 €)** et **Contrats VRV/DRV tertiaires (-20 %)**.
3. **Formules du Simulateur Commercial (distinction stricte Réel vs Estimé)** :
   - $\text{Réservations payées requises} = \lceil \text{Objectif CA TTC} / \text{Panier Moyen TTC} \rceil$ (Baseline réelle observée : $5\,000 / 200{,}60 \approx 25$ réservations/mois).
   - $\text{Clics requis} = \text{Réservations payées requises} / (\text{Taux initiation Checkout} \times \text{Taux paiement Stripe})$.
   - $\text{Budget Ads requis} = \text{Clics requis} \times \text{CPC moyen}$.
   - Afficher 3 scénarios (Prudent / Réaliste basé sur données observées / Optimisé après réduction de l'abandon Checkout actuel de 69,8 %).

## 5. Contraintes
- **Séparation visuelle obligatoire** dans l'UI et la base de données entre :
  - Badge `DONNÉE RÉELLE OBSERVÉE` (Stripe Live, Google Search Console, campagnes Google Ads actives).
  - Badge `ESTIMATION KEYWORD PLANNER / SIMULATION` (fourchettes `low_top_of_page_bid_micros` / `high_top_of_page_bid_micros`).
- Mettre en cache les résultats Keyword Planner dans Supabase (`market_keyword_snapshots`, TTL 7 à 30 jours) pour respecter les quotas stricts de `KeywordPlanIdeaService` (éviter les appels répétitifs à chaque rechargement de page).

## 6. Bonnes pratiques
- Croiser systématiquement les requêtes Keyword Planner avec les requêtes déjà visibles gratuitement dans Google Search Console (`sc-domain:airgenergie.fr`, ex. `/reservation-en-ligne/preventive` CTR 10 % et `/reprogrammation-thermostat` CTR 8,33 %).
- Calculer un **Score d'Opportunité Locale** par couple `(Prestation × Pôle urbain 13)` prenant en compte la distance routière depuis Miramas (`13140`).

## 7. Procédures de validation
- Vérifier que si le compte Google Ads est en niveau d'accès *Explorer/Basic* sans historique de dépense actif (auquel cas Google peut renvoyer des tranches de volumes au lieu de valeurs exactes), l'interface gère élégamment les fourchettes sans planter ni inventer de chiffres précis.
- Vérifier l'exactitude mathématique du simulateur avec des tests unitaires sur les tarifs réels `STRIPE_CATALOG`.

## 8. Références aux documentations officielles
- Google Ads API Keyword Planning Guide : https://developers.google.com/google-ads/api/docs/keyword-planning/overview
- Geo Target Constants Google Ads : https://developers.google.com/google-ads/api/data/geotargets

## 9. Erreurs à éviter
- Utiliser le volume annuel moyen d'« entretien climatisation » pour prévoir janvier sans appliquer le coefficient mensuel réel `monthly_search_volumes` de janvier.
- Confondre les recherches d'installation neuve (intention devis gratuit) avec les recherches de maintenance/entretien/panne (intention réservation payée immédiate).
