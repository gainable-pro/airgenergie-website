# Mémoire de Projet — AirGEnergie Acquisition Manager

**Dernière mise à jour :** 8 Décembre 2026  
**Statut :** ✅ **MVP Complet (Phases 1 à 9) développé, connecté aux données réelles Stripe Live / Supabase / Google Calendar et vérifié par tests automatisés en environnement de développement (0 modification poussée en production sans autorisation).**

---

## 1. Baseline Réelle Vérifiée
- **Entreprise** : Air G Énergie SARL (SIREN `909 266 256`, 3 rue du Pourra, 13140 Miramas).
- **Objectif Basse Saison** : **20 000 € TTC** sur 4 mois (Janvier, Février, Mars, Avril 2027 = `4 × 5 000 € TTC`), budget publicitaire initial **2 000 €** (`4 × 500 €`).
- **Historique Stripe Live réconcilié** : `43` sessions Checkout, `13` réservations payées (`30,2 %`), `30` abandons (`69,8 %`), `2 607,80 € TTC` brut, `49,41 €` de frais Stripe réels, `300,00 €` remboursés, **panier moyen réel `200,60 € TTC`**.
- **Base Clients & Leads** : `23` fiches clients enrichies, `11` équipements CVC sous suivi d'échéance (12m recommandé / 24m Décret 2020-912), `129` leads historiques `public.leads` débloqués sous accès admin sécurisé.

## 2. Architecture Déployée en Développement
- **Migrations Supabase (`gbqulqfqbgamtbhonsmw`)** :
  - `20261208042000_acquisition_manager_schema.sql` : 15 tables `am_*` sous RLS strict `app_metadata.role = 'admin'` & `email = 'gmaroann@gmail.com'` + `am_is_authorized_admin()` InitPlan + fonctions serveur `SET search_path = ''`.
  - Suppression des 4 anciennes policies admin défectueuses qui sous-requêtaient `auth.users` (`permission denied 42501`), tout en conservant 100 % des policies publiques existantes.
- **Sécurité `/admin`** :
  - Page `/admin/login`, middleware Next.js 16 `src/proxy.ts` (`X-Robots-Tag: noindex, nofollow`), cookies HTTP-only `airg_am_access` / `airg_am_refresh`, vérification cryptographique serveur `verifyAdminRequest()` et journal `am_audit_logs`.
- **Tracking & Stripe** :
  - Bandeau CNIL Consent Mode v2 (`src/components/tracking/ConsentAndTracking.tsx`), capture UTM/GCLID/GBRAID/WBRAID (`src/lib/attribution-client.ts`), conversion serveur Google Data Manager API dédupliquée (`src/lib/google-conversions-server.ts`), prix vérifié serveur (`computeServerBookingPrice`), verrou créneau 15 min (`am_slot_holds`), webhooks Stripe SQL-idempotents (`completed`, `expired`, `payment_failed`, `charge.refunded`).
- **13 Rubriques `/admin`** :
  1. `/admin` (Tableau de bord 20 KPIs réels + filtres + comparaison N-1 + prévision fin de mois)
  2. `/admin/objectifs` (Objectifs Jan–Avr 2027)
  3. `/admin/etude-marche` (Keyword Planner API + GSC réel + Simulateur budget/CA)
  4. `/admin/google-ads` (Générateur Search forcé en `PAUSED` + garde-fous 2 000 € + Kill-Switch)
  5. `/admin/reservations`
  6. `/admin/calendrier` (Journée, Semaine, Mois, Liste + jauge disponibilités J+14 Google Calendar)
  7. `/admin/clients` (CRM 360° & LTV)
  8. `/admin/paiements` (Réconciliation Stripe Live au centime)
  9. `/admin/rentabilite` (Coûts réels par prestation, CPA Max, €/heure)
  10. `/admin/sources` (Attribution multi-sources & Fiche Google Business Profile)
  11. `/admin/fidelisation` (Équipements CVC, rappels Resend, désinscription CNIL 1 clic `/api/unsubscribe`)
  12. `/admin/assistant-ia` (3 niveaux de gouvernance, Niveau 2 validation manuelle par défaut, 0 PII transmis)
  13. `/admin/parametres` (Garde-fous, OAuth chiffré AES-256-GCM, état des connecteurs, journal d'audit)
  *(+ conservation intégrale de `/admin/leads` et `/admin/blog`)*

## 3. Points en Attente d'Autorisation Utilisateur
- Activation éventuelle du RLS sur l'ancienne table vide `public.articles` (`0` ligne).
- Renseignement des identifiants OAuth Google Cloud (`GOOGLE_PROJECT_ID`, `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GOOGLE_ADS_CUSTOMER_ID`) pour activer la lecture directe Keyword Planner / Google Ads API.
- Validation explicite sur `http://localhost:3000/admin` avant tout déploiement Vercel en production (`airgenergie.fr/admin`).
