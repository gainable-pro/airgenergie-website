# AGENTS.md — Règles Centrales du Projet AirGEnergie & Acquisition Manager

## 1. Identité de l'Entreprise & Contexte Métier

- **Raison sociale** : **Air G Énergie SARL** (SIREN `909 266 256` / SIRET `90926625600017` / TVA `FR88909266256`)
- **Gérant** : Maroan Gharib — Expert frigoriste certifié, Expert Vérifié Gainable.fr (`https://www.gainable.fr/pro/climatisation-pompe-a-chaleur-miramas-air-g-energie-8907`), Attestation de capacité manipulation des fluides frigorigènes, Garantie Décennale *(non RGE — ne jamais mentionner RGE / QualiPAC)*
- **Siège & Point central d'intervention** : Lotissement Les Bastides de Bauquières, 3 rue du Pourra, **13140 Miramas** (Bouches-du-Rhône — 13)
- **Rayon d'intervention réel** :
  - **50 à 70 km** autour de Miramas pour l'entretien et la maintenance (Miramas, Salon-de-Provence, Saint-Chamas, Istres, Martigues, Aix-en-Provence, Marseille, Arles, Vitrolles, Marignane, Fos-sur-Mer, Carry-le-Rouet, Sausset-les-Pins, Aubagne, Gardanne, Pélissanne, Lambesc, Saint-Rémy-de-Provence, Alpilles).
  - **Jusqu'à 100 km** pour les diagnostics officiels de panne (`100 € TTC`) et études d'installation.
- **Domaine canonique de production** : `https://www.airgenergie.fr` (page de réservation directe : `https://www.airgenergie.fr/reservation-en-ligne`)
- **Interface d'administration cible** : `https://www.airgenergie.fr/admin` — **AirGEnergie Acquisition Manager**

---

## 2. Objectifs Commerciaux Prioritaires (Basse Saison Janvier – Avril 2027)

- **Objectif de chiffre d'affaires additionnel minimum** : **20 000 € TTC** sur 4 mois :
  - **Janvier 2027** : `5 000 €`
  - **Février 2027** : `5 000 €`
  - **Mars 2027** : `5 000 €`
  - **Avril 2027** : `5 000 €`
- **Modèle d'acquisition privilégié** : **Réservations directes en ligne avec paiement Stripe immédiat** (`/reservation-en-ligne` et `/reservation-en-ligne/[service]`), sans appels commerciaux non qualifiés, déplacements gratuits inutiles ni relances de devis chronophages.
- **Enveloppe publicitaire initiale** : **2 000 €** dédiée quasi exclusivement au budget média Google Ads Search haute intention (ROAS cible global $\ge 10\times$ sur l'amorçage + réinvestissement autofinancé par les encaissements Stripe).
- **Métrique de référence observée (Stripe Live réel au 08/12/2026)** :
  - Panier moyen réel encaissé : **200,60 € TTC** (**167,17 € HT**, TVA 20 %) sur 13 réservations payées (`2 607,80 € TTC` brut, `49,41 €` de frais Stripe réels soit `1,89 %`, `300,00 €` remboursés).
  - Taux de finalisation Stripe Checkout actuel : **30,2 %** (13 payées sur 43 sessions initiées, soit 30 abandons Checkout à analyser et réduire).
  - Volume mensuel requis au panier moyen réel (`200,60 € TTC`) : **25 réservations payées / mois** (~6 réservations payées / semaine).

---

## 3. Source Unique de Vérité Tarifaire & Durées (Zéro Tarif Fictif)

**RÈGLE ABSOLUE** : Il est strictement interdit d'utiliser des tarifs fixes inventés ou codés en dur dans les calculs financiers du tableau de bord.
1. **Pour toute réservation passée ou future** : toujours lire le montant réellement facturé et encaissé depuis Stripe (`amount_total`, `amount_refunded`, `balance_transaction.fee`, `balance_transaction.net`) synchronisé en base Supabase.
2. **Pour le catalogue et les simulations** : lire dynamiquement `STRIPE_CATALOG` dans `src/lib/stripe-catalog.ts` et les durées réelles de `src/app/api/checkout/route.ts` / `BookingWizard.tsx` :

| ID Prestation (`serviceId`) | Libellé Catalogue Officiel (`STRIPE_CATALOG`) | Tarif TTC Réel | Tarif HT (TVA 20%) | Durée Terrain | Catégorie |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `preventive` (`preventive-split`) | Entretien climatisation préventif (Mono-split) | **156 €** | 130,00 € | 45 min | `clim` |
| `curative` (`curative-split`) | Entretien climatisation Curatif +++ (Vapeur 100°C) | **192 €** | 160,00 € | 60 min | `clim` / `curative` |
| `double-split` | Forfait Double-split Entretien de climatisation | **270 €** | 225,00 € | 120 min | `clim` |
| `tri-split` | Forfait Tri-split Entretien de climatisation | **380 €** | 316,67 € | 120 min | `clim` |
| `gainable` (`preventive-gainable`) | Entretien de climatisation gainable (& Airzone) | **220 €** | 183,33 € | 45 min | `clim` |
| `curative-gainable` | Gainable / Plénum — Entretien curatif +++ | **260 €** | 216,67 € | 60 min | `curative` |
| `console` (`preventive-console`) | Entretien de climatisation console basse | **165 €** | 137,50 € | 45 min | `clim` |
| `curative-console` | Console basse — Entretien curatif +++ | **192 €** | 160,00 € | 60 min | `curative` |
| `cassette` (`preventive-cassette`) | Entretien de climatisation cassette 4 voies | **180 €** | 150,00 € | 45 min | `clim` |
| `curative-cassette` | Cassette 4 voies — Entretien curatif +++ | **220 €** | 183,33 € | 60 min | `curative` |
| `pac-air-eau` | Entretien Pompe à Chaleur Air/Eau | **270 €** | 225,00 € | 45 min | `pac` |
| `thermodynamique` | Entretien ballon thermodynamique | **174 €** | 145,00 € | 45 min | `pac` |
| `entretien-vmc` | Entretien annuel VMC (simple & double flux) | **230 €** | 191,67 € | 150 min (2h–3h) | `vmc` |
| `reprogrammation-thermostat` | Re-programmation thermostat (Gainable / Airzone) | **200 €** | 166,67 € | 90 min (1h–1h30) | `clim` |
| `diagnostic` | Diagnostic & Rapport de panne officiel assurance | **100 €** | 83,33 € | 45 min | `depannage` |
| `vrv` | Entretien Système VRV / DRV (Tertiaire) | **Composition -20 %** (`VRV-20PCT`) | Variable | Sur mesure (90+ min) | `clim` |
| `devis` | Étude & Devis d'installation | **0 €** *(hors cible Ads hiver)* | 0,00 € | 45 min | `depannage` |

---

## 4. Stack Technique & Conventions d'Architecture

- **Framework** : Next.js `16.1.4` (App Router, React `19.2.3`, TypeScript `5`).
  - *Note critique Next.js 16* : Le middleware réseau s'appelle `src/proxy.ts` (export `proxy`), et non `middleware.ts`. Toute protection de route `/admin` et `/api/admin/*` doit s'intégrer proprement à `src/proxy.ts` + vérification serveur systématique dans chaque Server Component / Route Handler.
- **Base de données & Auth** : Supabase (`@supabase/supabase-js` + PostgreSQL).
  - Séparer strictement le client public (`src/lib/supabaseClient.ts`, clé `ANON` soumise au RLS) et le client administrateur serveur (`src/lib/supabaseAdmin.ts`, `SUPABASE_SERVICE_ROLE_KEY`, `server-only`, jamais importé dans un composant `'use client'`).
- **Paiements** : Stripe SDK `^22.3.0` (Checkout Sessions + Webhooks signés `stripe.webhooks.constructEvent` + `invoice_creation` + réconciliation `balance_transaction`).
- **Agenda (Source de vérité des disponibilités)** : **Google Calendar** (`airgenergie@gmail.com`) via `googleapis` Service Account (`src/lib/calendar.ts`). Plages de 2h (`08:00-10:00`, `10:00-12:00`, `14:00-16:00`, `16:00-18:00`), fermé le dimanche, tampon trajet `TRAVEL_BUFFER_MINUTES = 25`, événements apprentis/alternants/BTS ignorés.
- **Facturation métier** : ProGBat API v2 (`src/lib/progbat.ts`) — création automatique du Tiers et de la Facture brouillon à la confirmation du paiement Stripe.
- **Emails transactionnels** : Resend (`src/lib/email.ts`) — unifier l'expéditeur sur le domaine vérifié `contact@airgenergie.fr`.
- **Identité visuelle** : Police `Outfit`, Bleu primaire `#0091DA`, Bleu foncé `#006BA6`, Vert validation `#48BB78`, Orange accent PAC `#FF6B00`, Ardoise `#0F172A` / `#2D3748`, Fond `#F8FAFC`.
- **Principe de non-régression** : Ne jamais reconstruire ce qui fonctionne déjà (`BookingWizard`, `STRIPE_CATALOG`, `calendar.ts`, `progbat.ts`, pages SEO/GEO validées par la Release `ea371ae`). Étendre de manière modulaire et rétrocompatible.

---

## 5. Règles Strictes de Sécurité, Garde-Fous Publicitaires & Gouvernance

1. **ZÉRO DÉPENSE / ZÉRO ACTIVATION SANS AUTORISATION EXPLICITE** :
   - Aucune campagne Google Ads ne doit être activée, aucun budget ne doit être augmenté ou dépensé sans validation manuelle explicite de Maroan.
   - Toute création de campagne via l'API Google Ads DOIT forcer `status = 'PAUSED'` côté serveur et exiger une double validation humaine dans `/admin` avec plafond budgétaire journalier et mensuel verrouillé (plafond global initial strict : `2 000 €`).
   - Un bouton d'arrêt d'urgence (**Kill-Switch Ads & Automatisations**) doit rester disponible à tout moment.
2. **ZÉRO MISE EN PRODUCTION SANS VALIDATION** :
   - Travailler en environnement de développement local / branche dédiée. Aucun `git push origin main` ni déploiement Vercel Production sans accord explicite de l'utilisateur.
   - Retirer `typescript: { ignoreBuildErrors: true }` dès que les types Supabase générés sont alignés afin de garantir la sûreté du build.
3. **AUTHENTIFICATION ADMIN & PROTECTION DES SECRETS** :
   - L'accès à `/admin` et `/api/admin/*` est strictement réservé au compte administrateur autorisé (`gmaroann@gmail.com`) via **Supabase Auth** (session HTTP-only cookie + vérification `email === ADMIN_ALLOWED_EMAIL` et rôle `admin` côté serveur + RLS Supabase).
   - **INTERDICTION ABSOLUE** d'écrire un mot de passe en clair, un token OAuth, une clé Stripe (`sk_live_...`, `whsec_...`) ou une clé privée Google dans le code source, dans `AGENTS.md`, dans `.agents/` ou dans l'historique Git. Le mot de passe admin est exclusivement stocké haché (bcrypt/Argon2) dans `auth.users` de Supabase.
4. **PREUVE DE PAIEMENT SERVEUR UNIQUEMENT** :
   - Une visite sur `/booking/success` ne constitue **JAMAIS** une preuve de paiement ni une conversion Google Ads valide sans vérification serveur `session.payment_status === 'paid'` et déduplication par `transaction_id = stripe_session_id`.
5. **PERMISSIONS MCP & DÉPENDANCES** :
   - Tous les serveurs MCP sont configurés en **lecture seule par défaut** (`tools_config.yaml` avec `labels: false, assets: false` pour Google Ads MCP ; `--read-only` pour Supabase MCP).
   - N'installer aucune dépendance npm lourde ou redondante, aucun service tiers payant ni plugin non vérifié sans accord préalable.

---

## 6. Règles de Validation & Répertoire des Agent Skills du Projet

Avant de clôturer toute tâche de développement sur AirGEnergie Acquisition Manager :
1. Vérifier que les calculs distinguent explicitement **Données réelles observées** vs **Estimations / Simulations**.
2. Vérifier l'absence de fuite de clés serveur dans le bundle client (`NEXT_PUBLIC_*` limité au strict nécessaire).
3. Vérifier la journalisation dans `admin_audit_logs` pour toute action sensible (connexion admin, modification de coût, proposition/validation de campagne, remboursement, report de RDV).
4. Exécuter les vérifications TypeScript (`npx tsc --noEmit`), ESLint et tests automatisés Playwright/unitaires pertinents.

### Cartographie des Skills `.agents/skills/` à activer selon la tâche
- **Officiels Google & Stripe** : `google-ads-api-quickstart`, `google-ads-api-mcp-setup`, `google-ads-api-account-diagnostics`, `data-manager-api-setup`, `data-manager-api-event-ingestion`, `data-manager-api-audience-ingestion`, `data-manager-api-troubleshooting`, `retrieving-developer-knowledge`, `stripe-best-practices`, `stripe-docs`, `stripe-implementation-planner`.
- **Métier AirGEnergie (15 skills dédiés)** : `google-ads-specialist`, `local-market-research`, `conversion-tracking`, `stripe-integration`, `profitability-analyst`, `booking-calendar`, `google-business-profile`, `conversion-optimization`, `local-seo-expert`, `ui-ux-dashboard`, `security-auditor`, `automated-testing`, `customer-retention`, `landing-page-expert`, `project-memory`.
