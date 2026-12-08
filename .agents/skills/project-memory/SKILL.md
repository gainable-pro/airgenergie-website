---
name: project-memory
description: >-
  Use this skill at the start and end of major development phases, architectural decisions, schema migrations, or AI marketing assistant design to maintain persistent project state, decision logs, AI assistant guardrails, and verified metrics for AirGEnergie Acquisition Manager.
---

# Project Memory & Gouvernance Assistant IA — AirGEnergie Acquisition Manager

## 1. Domaine d'expertise
Continuité architecturale inter-sessions du projet **AirGEnergie Acquisition Manager** (suivi des 10 phases de développement, registre des décisions ADR, état des intégrations API, mémoire des baselines réelles vérifiées) ET cadrage opérationnel de l'**Assistant Marketing IA** (`/admin/assistant-ia`).

## 2. Description et conditions d'activation
Activer ce skill :
- Au démarrage d'une nouvelle phase de développement (Phases 1 à 10) pour charger l'état exact de l'existant et éviter toute régression ou reconstruction.
- Lors de la conception et de la mise à jour du module **Assistant IA** (`/admin/assistant-ia`, § 12 du cahier des charges) afin qu'il raisonne exclusivement sur les données réelles du projet.
- À la clôture d'une étape validée pour consigner dans `docs/acquisition-manager-memory.md` les migrations appliquées, variables d'environnement requises et résultats de tests.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Maintenir le cap sur l'objectif commercial unique : **5 000 € TTC / mois** en Janvier, Février, Mars et Avril 2027 (**20 000 € TTC** au total) en réservations directes payées via Stripe, avec une enveloppe publicitaire initiale maîtrisée de **2 000 €**.
- Garantir que l'Assistant Marketing IA embarqué dans `/admin/assistant-ia` fonctionne selon les **3 niveaux de gouvernance stricts** exigés par Maroan :
  1. **Niveau 1 — Analyse uniquement** (lecture seule des KPIs Stripe, Supabase, Google Calendar, Search Console, Google Ads).
  2. **Niveau 2 — Recommandations avec validation manuelle (MODE PAR DÉFAUT OBLIGATOIRE)** : l'IA génère des propositions chiffrées (campagnes en pause, annonces RSA, mots-clés négatifs, ajustements de budget selon créneaux libres de l'agenda) que Maroan approuve ou rejette en 1 clic.
  3. **Niveau 3 — Automatisation encadrée** (désactivée par défaut, bornée par des règles strictes, un plafond journalier/mensuel infranchissable et un bouton Kill-Switch immédiat).

## 4. Instructions détaillées
1. **Registre de Vérité Initiale (Baseline Audit du 08/12/2026 à ne jamais altérer)** :
   - **Domaine** : `https://www.airgenergie.fr` (Next.js `16.1.4`, React `19.2.3`, Supabase, Stripe SDK `22.3.0`, Google Calendar `googleapis`, ProGBat v2, Resend).
   - **Baseline Stripe Live réelle** : `43` sessions Checkout créées, `13` payées (`30,2 %`), `30` abandonnées (`69,8 %`), `2 607,80 € TTC` brut (`2 173,17 € HT`), `49,41 €` frais Stripe réels (`1,89 %`), `300,00 €` remboursés, **panier moyen réel `200,60 € TTC`**.
   - **Baseline SEO Google Search Console** : `5 356` impressions et `50` clics sur la 1re quinzaine de nov. 2026 (`69,6 %` des clics sur mobile, pos. mobile `8,46`).
   - **Dettes techniques initiales documentées** : `/admin` sans authentification, `leads` bloqué en lecture `ANON` par RLS, pas de GTM/GA4/Consent Mode/UTM/GCLID, webhook Stripe ne gérant pas encore `charge.refunded` ni `checkout.session.expired`, déduplication webhook uniquement en mémoire `Set`, `ignoreBuildErrors: true` dans `next.config.ts`.
2. **Architecture du Contexte de l'Assistant IA (`/admin/assistant-ia`)** :
   - L'Assistant IA côté serveur (`OPENAI_API_KEY` déjà présente dans `.env.local`, ou Gemini API serveur) reçoit un **snapshot JSON structuré et déterministe** calculé par le backend :
     - Tarifs et marges unitaires réels (`STRIPE_CATALOG` + `service_cost_profiles`).
     - Réservations payées, abandons Checkout et remboursements réels sur 7j / 30j / mois en cours vs objectif `5 000 €`.
     - Créneaux disponibles Google Calendar sur les 14 prochains jours ouvrés.
     - Termes de recherche Google Ads dépensant sans convertir (`cost > seuil` et `conversions === 0`).
   - Interdire par prompt système et validation de schéma JSON toute hallucination de tarif ou exécution directe d'appel API mutatif par le LLM : le LLM produit uniquement des objets `RecommendationProposal` validés par Zod/TypeScript et stockés en statut `pending_approval`.
3. **Tenue du journal d'architecture (`docs/acquisition-manager-memory.md`)** :
   - Mettre à jour à chaque phase livrée : Phase courante (1 à 10), tables SQL ajoutées, endpoints créés, tests passés, points en attente de validation utilisateur.

## 5. Contraintes
- Ne jamais stocker de données personnelles brutes des clients (noms, téléphones, adresses exactes, emails) dans les prompts envoyés à un LLM externe : envoyer uniquement des agrégats anonymisés par prestation, commune, créneau et campagne (minimisation RGPD !).
- Le niveau par défaut de l'Assistant IA en base de données DOIT être `'manual_approval'` (Niveau 2) et ne peut passer au Niveau 3 sans action explicite de l'administrateur authentifié + plafond budgétaire défini.

## 6. Bonnes pratiques
- Versionner chaque migration SQL numérotée dans `supabase/migrations/` (ex. `20261208_01_acquisition_manager_core.sql`) avec commentaires et rollback documenté.

## 7. Procédures de validation
- Vérifier avant le passage d'une Phase $N$ à la Phase $N+1$ que tous les critères d'acceptation de la Phase $N$ sont testés et approuvés par l'utilisateur.
- Vérifier que les prompts de l'Assistant IA ne contiennent aucun champ PII (`full_name`, `email`, `phone`, `street_address`).

## 8. Références aux documentations officielles
- `AGENTS.md` (racine du dépôt AirGEnergie)
- `docs/suivi-seo-airgenergie.md` (journal historique SEO/GEO)
- CNIL — IA et minimisation des données personnelles : https://www.cnil.fr/fr/intelligence-artificielle

## 9. Erreurs à éviter
- Permettre à un LLM d'appeler directement un outil d'écriture Google Ads ou Stripe sans couche de validation déterministe et approbation humaine.
- Perdre le fil entre les 10 phases en mélangeant des fonctionnalités non prioritaires de Phase 10 (landing pages, multi-techniciens, Meta Ads) dans le MVP des Phases 1 à 6.
