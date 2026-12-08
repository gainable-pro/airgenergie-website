---
name: customer-retention
description: >-
  Use this skill when building or managing the CRM customer database (/admin/clients), equipment maintenance history, next recommended service dates (Décret 2020-912 & annual reminders), automated email/SMS retention workflows (/admin/fidelisation), customer lifetime value (LTV), or RGPD/CNIL commercial communication compliance for AirGEnergie.
---

# Customer Retention & Fidélisation CVC — AirGEnergie

## 1. Domaine d'expertise
Base clients enrichie orientée équipements CVC (climatisation mono/multi-split, gainable Airzone, PAC Air/Eau, ballon thermodynamique, VMC, VRV/DRV), calcul de **Customer Lifetime Value (LTV)**, rappels d'entretien périodiques automatisés avec lien de réservation directe pré-rempli, et conformité CNIL/RGPD des communications commerciales.

## 2. Description et conditions d'activation
Activer ce skill lors du développement ou de l'exploitation des rubriques :
- **Clients** (`/admin/clients`) : fiche client unifiée 360°, historique des interventions, factures Stripe/ProGBat, parc d'équipements installés/entretenus.
- **Fidélisation** (`/admin/fidelisation`) : échéancier des entretiens à renouveler (M+11 annuel / M+23 obligation légale Décret 2020-912), campagnes de rappel e-mail (Resend) ou SMS, suivi du taux de réachat et du CA récurrent sans coût publicitaire (`CPA = 0 €`).

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027 & Long Terme)
- Chaque client acquis via Google Ads en Janvier–Avril 2027 doit enrichir automatiquement la table `customers` et `customer_equipments` afin que son renouvellement en 2028 génère `156 € à 380 € TTC` avec **0 € de dépense Google Ads** (doublant la rentabilité réelle du budget initial de `2 000 €`).
- Exploiter **dès Janvier–Avril 2027** le vivier des clients déjà existants d'AirGEnergie (clients Stripe 2026 + clients facturés dans ProGBat dont le dernier entretien remonte à $\ge 10\text{–}12$ mois) pour générer une part immédiate des `5 000 €/mois` à **coût d'acquisition quasi nul** !

## 4. Instructions détaillées
1. **Enrichissement automatique à chaque réservation payée** :
   - Dédoublonner le client par `email` normalisé (minuscules) ou `phone` normalisé E.164 (`+33...`), tout en conservant `progbat_third_id` et `stripe_customer_id`.
   - Créer ou mettre à jour automatiquement le parc d'équipements (`customer_equipments`) à partir de `serviceId` et `unitCounts` (ex. `2 splits muraux`, `1 PAC Air/Eau`, `1 VMC`) avec :
     - `last_service_date` = date de l'intervention réalisée.
     - `next_recommended_date` = `last_service_date + 12 mois` (recommandation annuelle performance/hygiène & PAC/VMC) + jalon légal impératif `< 24 mois` (Décret n° 2020-912 pour systèmes 4–70 kW).
2. **Lien de Réservation Directe Personnalisé & Tracké** :
   - Générer dans chaque rappel un lien direct vers la prestation exacte du client :
     `https://www.airgenergie.fr/reservation-en-ligne/{serviceId}?utm_source=retention&utm_medium=email&utm_campaign=rappel_annuel_entretien#reserve`
   - Toute réservation issue de ce lien ou d'un email/téléphone déjà présent avec $\ge 1$ intervention passée est attribuée à **`Anciens clients (Fidélisation)`** dans le rapport des sources, permettant de mesurer la baisse progressive de dépendance à Google Ads.
3. **Conformité stricte RGPD / CNIL & CPCE (Art. L.34-5 Code des postes et des communications électroniques)** :
   - **Exception « produits ou services analogues » B2C** : Un client ayant déjà acheté un entretien auprès d'Air G Énergie peut recevoir un rappel d'entretien pour son équipement, **à condition stricte** :
     1. Qu'il ait été informé au moment de la collecte de la possibilité de s'y opposer gratuitement.
     2. Que **chaque e-mail contienne un lien de désinscription en 1 clic (`unsubscribe_token`) fonctionnel immédiatement** (et `STOP` SMS si SMS activé, hors dimanches/jours fériés et uniquement sur les plages légales lun-sam 10h-20h hors 13h-14h selon décret démarchage/SMS).
   - Stocker `marketing_opt_out_at` sur la fiche client et bloquer côté serveur tout envoi vers un contact désinscrit.
4. **Indicateurs clés de Fidélisation** :
   - Taux de clients récurrents (%), LTV moyenne TTC et HT par client, nombre d'équipements arrivant à échéance à J+30 / J+60 / J+90, CA généré par la fidélisation ce mois-ci.

## 5. Contraintes
- Mode d'envoi par défaut des campagnes de relance groupées : **validation manuelle par l'administrateur** (aperçu de la liste des destinataires + contenu de l'e-mail avant envoi).
- Expéditeur Resend vérifié obligatoire : `Air G Énergie <contact@airgenergie.fr>` (SPF / DKIM / DMARC alignés + en-tête `List-Unsubscribe`).

## 6. Bonnes pratiques
- Envoyer les rappels d'entretien des clients du printemps précédent dès **février–mars** (« Anticipez les chaleurs : créneaux sous 48h disponibles avant la ruée d'été ») pour lisser la charge de travail sur la basse saison Jan–Avr !

## 7. Procédures de validation
- Vérifier qu'un clic sur le lien de désinscription met immédiatement `marketing_opt_out = true` sans authentification requise et empêche tout futur envoi.
- Vérifier que la LTV d'un client ayant 2 réservations payées (`156 €` + `192 €`) et 0 remboursement affiche exactement `348,00 € TTC` (`290,00 € HT`).

## 8. Références aux documentations officielles
- CNIL — Prospection commerciale par courrier électronique & SMS (exception produits/services analogues) : https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique
- Resend Transactional & Unsubscribe Headers Best Practices : https://resend.com/docs/dashboard/emails/add-unsubscribe-link

## 9. Erreurs à éviter
- Mélanger les listes de prospection froide B2B (présentes dans `scripts/`) avec la base fidélisation des vrais clients particuliers ayant réservé sur `airgenergie.fr` ! Ces deux bases doivent rester **strictement cloisonnées**.
