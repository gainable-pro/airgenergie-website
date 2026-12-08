---
name: profitability-analyst
description: >-
  Use this skill when modeling, calculating, or displaying service costs, intervention margins, campaign margins, max acceptable CPA, hourly revenue, break-even points, VAT (TVA), or optimal ad budget allocation in AirGEnergie Acquisition Manager.
---

# Profitability Analyst — Rentabilité par Intervention & par Euro Publicitaire

## 1. Domaine d'expertise
Contrôle de gestion opérationnel d'entreprise CVC (chauffage, ventilation, climatisation) : calcul de marge nette réelle par intervention, par prestation, par commune et par campagne publicitaire, détermination du **CPA maximal acceptable** et du **chiffre d'affaires par heure travaillée**.

## 2. Description et conditions d'activation
Activer ce skill dès qu'on travaille sur :
- Le module **Rentabilité** (`/admin/profitability`) et les indicateurs financiers du **Tableau de bord** (`/admin`).
- La table de paramétrage des coûts par prestation (`service_cost_profiles`) éditable par l'administrateur.
- Les algorithmes d'alerte de dépenses non rentables de Google Ads Manager et de l'Assistant IA.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- S'assurer que les **20 000 € TTC** générés de janvier à avril 2027 produisent une **marge nette réelle élevée**, et non du chiffre d'affaires à perte.
- Calculer tous les indicateurs **sans aucun tarif fixe codé en dur** : utiliser le montant réellement facturé sur chaque réservation (et pour les projections avant vente, lire dynamiquement `STRIPE_CATALOG`).
- Guider l'allocation des **2 000 €** de budget Ads vers les prestations offrant la meilleure contribution horaire nette.

## 4. Instructions détaillées
1. **Structure complète des coûts paramétrables par prestation (`service_cost_profiles`)** :
   Chaque prestation du catalogue possède des paramètres modifiables dans `/admin/profitability` (pré-initialisés avec les durées réelles du code et le tampon trajet `25 min` aller + retour / inter-chantier) :
   - `tva_rate` : taux de TVA réellement appliqué sur la facture (`20 %` actuellement configuré sur Stripe & ProGBat, paramétrable à `10 %` si attestation TVA réduite logement > 2 ans applicable sur entretien éligible).
   - `duration_on_site_mins` : durée terrain réelle (ex. `45 min` mono-split/PAC/gainable/diagnostic, `60 min` curatif vapeur, `90 min` reprogrammation thermostat, `120 min` bi/tri-split, `150 min` VMC) — surchargeable par la durée réelle constatée sur chaque intervention.
   - `travel_time_mins` : temps de trajet réel ou estimé selon la commune du client depuis Miramas `13140` (défaut : `25 à 35 min` par trajet inter-intervention).
   - `hourly_labor_cost_eur` : coût horaire chargé main-d'œuvre technicien/gérant (€/h).
   - `fuel_vehicle_cost_per_km_eur` × `distance_km_roundtrip` (calculé selon la commune d'intervention par rapport à Miramas `13140`).
   - `consumables_cost_eur` : biocide/fongicide certifié, eau déminéralisée vapeur, piles/scotch isolant armé VMC, attestation Cerfa, usure outillage.
   - `stripe_fee_eur` : **frais Stripe réels** issus de `balance_transaction.fee` pour les réservations payées (ou formule officielle UE $1{,}5\% + 0{,}25\,€$ *uniquement* pour les simulations prévisionnelles, clairement marquée comme estimation).
   - `ad_acquisition_cost_eur` (CPA réel imputé) : dépense Google Ads de la campagne / prestation divisée par le nombre de réservations payées attribuées sur la période.
   - `other_fixed_or_variable_charges_eur` : autres charges affectables.

2. **Formules financières canoniques (à respecter dans tout le code)** :
   - $\text{CA HT} = \frac{\text{CA TTC encaissé net de remboursements}}{1 + \text{taux TVA}}$
   - $\text{Coût Direct Intervention (hors Ads)} = \text{Main-d'œuvre} + \text{Carburant/Véhicule} + \text{Consommables} + \text{Frais Stripe réels} + \text{Autres charges}$
   - $\text{Marge Brute avant Ads (€)} = \text{CA HT} - \text{Coût Direct Intervention (hors Ads)}$
   - $\text{CPA Maximal Acceptable (Seuil 0 €)} = \text{Marge Brute avant Ads (€)}$
   - $\text{CPA Cible Recommandé} = \text{Marge Brute avant Ads (€)} \times (1 - \text{Taux de marge nette cible})$ *(ex. conserver au moins 50 % à 65 % de la marge brute après publicité)*
   - $\text{Marge Nette après Ads (€)} = \text{Marge Brute avant Ads (€)} - \text{CPA réel imputé}$
   - $\text{Heures totales mobilisées} = \frac{\text{Durée intervention} + \text{Temps déplacement}}{60}$
   - $\text{CA HT par heure travaillée} = \frac{\text{CA HT}}{\text{Heures totales mobilisées}}$ et $\text{Marge Nette par heure travaillée} = \frac{\text{Marge Nette après Ads}}{\text{Heures totales mobilisées}}$

3. **Lecture stratégique immédiate sur le catalogue réel AirGEnergie** :
   - Mettre en évidence dans l'UI l'écart de rendement horaire : par ex. **PAC Air/Eau (`270 € TTC` / ~45–60 min)**, **Gainable (`220 € TTC` / 45 min)**, **Bi-split (`270 €` / 2h)**, **Tri-split (`380 €` / 2h)** dégagent une capacité d'absorption publicitaire (CPA max) nettement supérieure au **Diagnostic seul (`100 € TTC` / 45 min + trajet)** — sauf lorsque le diagnostic à `100 €` dans un rayon maîtrisé convertit en réparation/remplacement facturé dans ProGBat (suivre la valeur aval !).

## 5. Contraintes
- Ne jamais mélanger HT et TTC dans une même soustraction de marge : les coûts et dépenses Google Ads s'analysent en **HT** face au **CA HT** (tout en affichant clairement le CA TTC et la TVA collectée).
- Toujours soustraire les remboursements Stripe avant calcul de marge.

## 6. Bonnes pratiques
- Intégrer une table de distances kilométriques réelles depuis Miramas (`13140`) pour les communes de `src/data/cities.ts` afin d'ajuster automatiquement le coût carburant/temps de trajet entre une intervention à Miramas/Saint-Chamas (5–10 km) et une intervention à Marseille Est ou La Ciotat (65–80 km).

## 7. Procédures de validation
- Écrire une suite de tests unitaires vérifiant chaque formule (TVA 20 %, frais Stripe réels, remboursement partiel/total, division par zéro quand 0 réservation ou 0 clic).
- Vérifier que si un coût unitaire (ex. coût horaire main-d'œuvre) n'a pas encore été renseigné par l'utilisateur, l'UI affiche une invite de configuration explicite plutôt qu'une fausse marge à 100 %.

## 8. Références aux documentations officielles
- Tarification officielle Stripe France/EEE : https://stripe.com/fr/pricing
- Code général des impôts — Taux de TVA travaux & entretien équipements thermiques : https://bofip.impots.gouv.fr/

## 9. Erreurs à éviter
- Calculer le ROAS sur les réservations non payées ou remboursées.
- Ignorer le temps de déplacement aller-retour sur les petites prestations éloignées (un diagnostic à `100 € TTC` = `83,33 € HT` à 80 km avec 2h de route + 45 min sur site + `25 €` de CPA devient déficitaire s'il n'est pas groupé ou converti en réparation !).
