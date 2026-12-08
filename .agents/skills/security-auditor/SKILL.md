---
name: security-auditor
description: >-
  Use this skill whenever implementing or reviewing admin authentication (/admin), API route protection, Supabase Row Level Security (RLS), OAuth2 token encryption, webhook signature verification, spend caps, kill-switches, audit logging, or secret handling in AirGEnergie.
---

# Security Auditor — Sécurité, Auth Admin & Garde-Fous Financiers AirGEnergie

## 1. Domaine d'expertise
Sécurité applicative Next.js 16 / Supabase / Stripe / Google OAuth2, contrôle d'accès administrateur strict, protection RGPD des données personnelles clients, prévention des fuites de secrets et verrouillage financier des automatisations publicitaires.

## 2. Description et conditions d'activation
Activer obligatoirement ce skill lors de :
- La sécurisation de `/admin` et de toutes les routes `/api/admin/*`.
- La création de migrations SQL Supabase (tables, policies RLS, stockage chiffré des tokens OAuth Google).
- Toute intégration manipulant des clés API (`STRIPE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_ADS_*`, `OPENAI_API_KEY`, `PROGBAT_API_TOKEN`) ou des webhooks externes.

## 3. Objectifs personnalisés AirGEnergie
- **Corriger en priorité absolue la vulnérabilité critique identifiée à l'audit** : actuellement, `/admin/leads` et `/admin/blog` ne possèdent **aucune authentification** dans `src/proxy.ts` ni dans `src/app/admin/layout.tsx`, et interrogent Supabase directement depuis le navigateur avec la clé publique `ANON`.
- Protéger l'accès à `https://www.airgenergie.fr/admin` exclusivement pour l'administrateur autorisé (`gmaroann@gmail.com`) via une authentification serveur robuste.
- Empêcher techniquement toute dépense publicitaire non autorisée sur l'enveloppe de `2 000 €`.

## 4. Instructions détaillées
1. **Authentification Administrateur Sécurisée (`/admin/login` + `src/proxy.ts` + Vérification Serveur)** :
   - Utiliser **Supabase Auth** avec cookies HTTP-only sécurisés (`SameSite=Lax`, `Secure` en HTTPS, `HttpOnly`) + vérification stricte de l'email autorisé (`user.email === process.env.ADMIN_ALLOWED_EMAIL`, soit `gmaroann@gmail.com`) et `app_metadata.role === 'admin'`.
   - **Double barrière (Defense in Depth)** :
     1. Dans `src/proxy.ts` (middleware Next.js 16) : rediriger toute requête non authentifiée sur `/admin/*` (hors `/admin/login`) vers `/admin/login`, et rejeter en `401 Unauthorized` toute requête `/api/admin/*` sans session admin valide.
     2. Dans un helper serveur central `requireAdminSession()` (`import 'server-only'`) appelé en tête de **chaque** route `/api/admin/*` et Server Action d'administration.
   - Protection brute-force : limitation du nombre de tentatives de connexion (rate-limiting par IP/email + temporisation).
   - **Gestion du mot de passe** : Ne **JAMAIS** stocker le mot de passe en clair dans le code, dans un fichier Markdown ou dans une variable `NEXT_PUBLIC_*`. Provisionner le compte `gmaroann@gmail.com` dans `auth.users` de Supabase via un script d'initialisation local exécuté une seule fois lisant les variables d'environnement locales non commitées.
2. **Isolation Clés Serveur & RLS Supabase** :
   - Activer `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` sur **100 %** des nouvelles tables (`bookings`, `customers`, `customer_equipments`, `stripe_payments`, `stripe_webhook_events`, `service_cost_profiles`, `ads_campaigns_cache`, `ads_campaign_proposals`, `monthly_goals`, `admin_audit_logs`, `oauth_connections`, `ai_recommendations`).
   - Aucune policy `anon` en `SELECT` sur les tables contenant des données clients (PII : nom, email, téléphone, adresse, factures). Seul l'utilisateur authentifié admin ou le rôle serveur `service_role` (côté API Next.js uniquement) y accède.
3. **Stockage Chiffré des Tokens OAuth Google (Ads / GBP / GSC)** :
   - Chiffrer les `refresh_token` OAuth en AES-256-GCM côté serveur (`OAUTH_ENCRYPTION_KEY` en variable d'environnement serveur uniquement) avant stockage dans `oauth_connections`.
4. **Journalisation Immuable (`admin_audit_logs`) & Kill-Switch** :
   - Enregistrer chaque action sensible : `actor_email`, `action_type`, `target_entity`, `payload_before`, `payload_after`, `ip_address`, `created_at`.
   - Stocker un flag global `automations_enabled` (défaut : `false`, mode validation manuelle) et `ads_hard_budget_cap_eur` (`2000.00`) vérifiés côté serveur avant tout appel externe.

## 5. Contraintes
- Vérifier systématiquement `.gitignore` avant toute création de fichier sensible (notamment `airgenergie-calendar.json`, `.env*`, exports CSV/JSON de prospects contenant des emails/téléphones !).
- Vérifier les signatures cryptographiques de **tous** les webhooks entrants (`stripe.webhooks.constructEvent` avec `request.text()` brut).

## 6. Bonnes pratiques
- Ajouter `import 'server-only'` en première ligne de tous les modules serveur (`supabaseAdmin.ts`, `googleAdsClient.ts`, `stripeAdmin.ts`, `progbat.ts`, `calendar.ts`) pour faire échouer immédiatement le build Next.js si un composant client tente de les importer par erreur.

## 7. Procédures de validation
- Tester avec `curl` sans cookie :
  - `GET /admin` → `307 Redirect` vers `/admin/login`
  - `GET /api/admin/dashboard` → `401 Unauthorized`
- Scanner le build client `.next/static` pour confirmer `0` occurrence de `sk_live_`, `whsec_`, `SERVICE_ROLE`, `PRIVATE KEY` ou mot de passe.

## 8. Références aux documentations officielles
- Next.js 16 Data Security & `server-only` Guide : https://nextjs.org/docs/app/building-your-application/Authenticating
- Supabase Row Level Security & Auth SSR : https://supabase.com/docs/guides/database/postgres/row-level-security
- OWASP Top 10 Web Application Security Risks : https://owasp.org/www-project-top-ten/

## 9. Erreurs à éviter
- Protéger uniquement l'affichage client (`useEffect` redirect dans React) sans protéger les routes API `/api/admin/*` ni activer le RLS Supabase.
- Commiter dans Git un fichier JSON contenant des clés de compte de service Google ou des logs d'emails clients.
