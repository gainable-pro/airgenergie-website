---
name: local-seo-expert
description: >-
  Use this skill when analyzing or optimizing AirGEnergie's organic SEO, GEO (AI search citability on ChatGPT/Perplexity/Google AI Overviews), Google Search Console metrics, local city pages in Bouches-du-Rhône (13), structured data (JSON-LD), or Core Web Vitals.
---

# Local SEO & GEO Expert — AirGEnergie (Bouches-du-Rhône — 13)

## 1. Domaine d'expertise
Référencement naturel local (SEO) et Generative Engine Optimization (GEO) pour le site Next.js 16 `https://www.airgenergie.fr` (+660 URLs indexables, hubs villes `src/app/[ville]/[service]`, fiches `/reservation-en-ligne/[service]`, blog GEO et `/llms.txt`).

## 2. Description et conditions d'activation
Activer ce skill lorsque l'on :
- Analyse les performances organiques et mobiles d'AirGEnergie (Google Search Console API, Core Web Vitals, positionnement local 13).
- Vérifie qu'une évolution technique (tracking, Consent Mode, `/admin`, pages de réservation) ne dégrade ni le TTFB (`51–75 ms HIT`), ni l'indexabilité, ni les schémas JSON-LD SSR.
- Optimise la synergie SEO + SEA (ne pas payer cher en Google Ads sur la marque exacte si la position organique #1 capte déjà le clic sans concurrent, ou renforcer en SEO les requêtes Google Ads les plus rentables).

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- S'appuyer sur la dynamique réelle mesurée dans `docs/suivi-seo-airgenergie.md` :
  - **5 356 impressions et 50 clics sur la seule 1re quinzaine de novembre 2026** sur `airgenergie.fr` (~10 700 impr./mois projetées).
  - **Mobile dominant** : `69,6 %` des clics, CTR `1,79 %`, position moyenne `8,46` (1re page), contre position `22,87` sur desktop.
  - Fiches à fort CTR naturel observé : `/reservation-en-ligne/preventive` (**10 % CTR**) et `/reservation-en-ligne/reprogrammation-thermostat` (**8,33 % CTR**).
- Générer un flux croissant de **réservations organiques gratuites** sur `/reservation-en-ligne` en parallèle de Google Ads pour abaisser le CPA mixte global sous `15–20 €` entre janvier et avril 2027.

## 4. Instructions détaillées
1. **Protection stricte de l'architecture SEO/GEO existante** :
   - Ajouter `/admin` et `/api/` en `Disallow` explicite dans `src/app/robots.ts` + meta `robots: { index: false, follow: false }` sur `src/app/admin/layout.tsx` afin qu'aucune route d'administration ne soit jamais indexée par Google ou les bots IA.
   - Conserver les redirections 301/308 de `next.config.ts` et `src/proxy.ts` (note : harmoniser `/book-online` qui pointe vers `/entretien#reserve` dans `src/proxy.ts` alors que `next.config.ts` le redirige vers `/reservation-en-ligne` — privilégier `/reservation-en-ligne` partout pour la conversion directe !).
2. **Exploitation Search Console API dans Acquisition Manager** :
   - Réutiliser le Service Account Google existant (ajouté en lecteur sur la propriété `sc-domain:airgenergie.fr`, comme déjà utilisé par `scripts/gsc-deep-inspect.mjs`) pour afficher dans `/admin/sources` les requêtes organiques réelles générant des visites sur `/reservation-en-ligne*`.
   - Identifier les requêtes en position `5 à 15` à forte intention hivernale (*entretien pac air eau salon de provence*, *entretien clim aix en provence prix*, *nettoyage vmc bouches du rhone*, *probleme thermostat airzone*) pour les couvrir simultanément en Google Ads (effet immédiat Janvier) et en maillage interne SEO (effet durable gratuit).
3. **Performance Mobile & Core Web Vitals (INP / LCP / CLS)** :
   - Charger Google Tag Manager / GA4 via `next/script` en stratégie `afterInteractive` uniquement, jamais en script synchrone bloquant le `<head>`, afin de préserver le LCP mobile et le cache CDN Vercel.

## 5. Contraintes
- Zéro contenu dupliqué ni spintax basse qualité sur de nouvelles pages.
- Tous les prix mentionnés dans les balises `<title>`, `meta description`, `FAQPage` et `OfferCatalog` JSON-LD doivent correspondre **à l'euro près** à `STRIPE_CATALOG`.
- Conserver l'entité légale unifiée : **Air G Énergie SARL**, SIREN `909 266 256`, `3 rue du Pourra, 13140 Miramas`.

## 6. Bonnes pratiques
- Maintenir `/llms.txt` et les réponses directes de 40–60 mots en haut des guides `/blog` pour capter gratuitement les citations ChatGPT Search, Perplexity et Google AI Overviews, et tracker ces moteurs IA comme sources distinctes (`chatgpt.com`, `perplexity.ai`, `gemini.google.com`) dans le module Attribution !

## 7. Procédures de validation
- Vérifier via `curl -I` / Playwright que `/admin` renvoie bien `X-Robots-Tag: noindex, nofollow` (ou redirection vers `/admin/login` elle-même en `noindex`).
- Vérifier que les pages publiques `/reservation-en-ligne` et `/reservation-en-ligne/[service]` conservent un JSON-LD 100 % valide sans warning GSC.

## 8. Références aux documentations officielles
- Google Search Central — LocalBusiness & Service Structured Data : https://developers.google.com/search/docs/appearance/structured-data/local-business
- Google Search Console API : https://developers.google.com/webmaster-tools/v1/api_reference_index

## 9. Erreurs à éviter
- Laisser `/admin` indexable ou inclus dans `src/app/sitemap.ts`.
- Modifier les URLs canoniques validées le 18/11/2026 ou casser le prerendering SSG/ISR en lisant `searchParams` ou `cookies()` directement dans un Server Component de page publique statique (lire les UTM côté client dans un sous-composant `'use client'` encapsulé dans `<Suspense>` pour garder la page HTML 100 % statique/cachée sur CDN !).
