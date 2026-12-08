---
name: ui-ux-dashboard
description: >-
  Use this skill when designing or implementing the frontend interface, layout, navigation, charts, KPI cards, tables, filters, and responsive views of AirGEnergie Acquisition Manager under /admin.
---

# UI/UX Dashboard Architect — AirGEnergie Acquisition Manager (`/admin`)

## 1. Domaine d'expertise
Design système et ingénierie d'interface d'administration exécutive responsive (Desktop, Tablette chantier, Mobile smartphone de l'artisan) en Next.js 16 / React 19 / CSS Modules & Tailwind v4, fidèle à la charte graphique **Air G Énergie**.

## 2. Description et conditions d'activation
Activer ce skill lors de la création ou refonte de toute vue de `/admin` (**AirGEnergie Acquisition Manager**) et de ses **13 rubriques officielles** :
1. Tableau de bord (`/admin`)
2. Objectifs commerciaux (`/admin/objectifs`)
3. Étude de marché (`/admin/etude-marche`)
4. Google Ads (`/admin/google-ads`)
5. Réservations (`/admin/reservations`)
6. Calendrier (`/admin/calendrier`)
7. Clients (`/admin/clients`)
8. Paiements (`/admin/paiements`)
9. Rentabilité (`/admin/rentabilite`)
10. Sources d'acquisition (`/admin/sources`)
11. Fidélisation (`/admin/fidelisation`)
12. Assistant IA (`/admin/assistant-ia`)
13. Paramètres et intégrations (`/admin/parametres`)
*(tout en préservant l'accès au **Blog CMS** existant `/admin/blog` dans la navigation ou en sous-section Contenu/SEO !)*

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Offrir à Maroan une lecture **en moins de 5 secondes** dès l'ouverture de `airgenergie.fr/admin` (y compris sur mobile entre deux interventions) de sa progression réelle vers les **5 000 € / mois** (Janvier, Février, Mars, Avril 2027 = **20 000 €**) et de la rentabilité nette de chaque euro investi sur son enveloppe de **2 000 €**.
- Séparer l'layout `/admin` du `<Navbar />` et `<Footer />` grand public pour offrir un véritable cockpit applicatif plein écran, fluide et sans distraction.

## 4. Instructions détaillées
1. **Identité visuelle AirGEnergie cohérente (`src/app/globals.css`)** :
   - Typographie : `Outfit` (titres et KPIs chiffrés en `tabular-nums` `font-variant-numeric: tabular-nums` pour un alignement parfait des montants en €).
   - Palette officielle :
     - Bleu primaire Air G : `#0091DA` | Bleu profond : `#006BA6`
     - Sidebar exécutive sombre haute lisibilité : `#0F172A` (Slate 900) avec état actif `#0091DA`
     - Fond de travail clair apaisant : `#F8FAFC` | Cartes : `#FFFFFF` avec bordure `#E2E8F0`
     - Sémantique financière stricte : Vert `#10B981` / `#48BB78` (encaissé, rentable, objectif en avance), Orange `#F59E0B` / `#FF6B00` (alerte seuil, estimation/simulation, campagne en pause à valider), Rouge `#EF4444` (remboursement, dépense non rentable, échec paiement).
2. **Les 20 KPIs obligatoires du Tableau de bord (`/admin`)** :
   Organisés en 4 bandeaux hiérarchisés + barre de filtres globaux (Période + comparaison période N-1, Prestation, Campagne, Commune, Source d'acquisition) :
   - *Bandeau 1 — Objectif & Chiffre d'Affaires* : CA TTC, CA HT, CA net encaissé (après frais & remboursements), Objectif mensuel (`5 000 €`), % de réalisation + barre de progression, Prévision fin de mois (run-rate pondéré par jours ouvrés restants & réservations planifiées).
   - *Bandeau 2 — Volume & Conversion* : Nombre total de réservations, Nombre de réservations payées, Panier moyen réel TTC/HT, Taux de conversion global & Checkout.
   - *Bandeau 3 — Performance Publicitaire Google Ads* : Dépenses publicitaires, Impressions, Clics, CPC moyen, CTR, Coût par réservation payée (CPA réel), ROAS réel.
   - *Bandeau 4 — Rentabilité Opérationnelle Terrain* : Rentabilité nette estimée (€ et %), Nombre d'heures d'intervention (+ trajet), Chiffre d'affaires par heure travaillée (€/h).
3. **Code visuel anti-confusion « Réel vs Estimé »** :
   - Toute métrique issue d'une estimation (Keyword Planner, simulateur, prévision fin de mois, coût non encore renseigné) DOIT afficher une bordure pointillée fine ou un badge ambre `ESTIMATION` avec infobulle expliquant la formule. Aucune donnée fictive ("mock data") ne doit jamais être affichée comme réelle : lorsqu'une intégration externe (ex. Google Ads API avant connexion OAuth) n'est pas encore connectée, afficher `0,00 € — Non connecté` avec bouton direct vers `/admin/parametres`.

## 5. Contraintes
- **Zéro librairie UI lourde inutile** : Construire les graphiques en SVG natif léger et réactif (ou composant minimaliste sans surcharge de bundle) et utiliser `lucide-react` déjà installé (`^0.563.0`).
- **100 % Responsive** : Drawer latéral repliable sur mobile (`< 1024px`), tableaux transformables ou scrollables horizontalement avec colonne clé figée, boutons tactiles $\ge 44\text{ px}$.

## 6. Bonnes pratiques
- Toujours afficher en en-tête global de `/admin` :
  - L'indicateur d'état des connexions (`Stripe Live ✅`, `Google Calendar ✅`, `Supabase ✅`, `ProGBat ✅`, `Google Ads ⏸️/✅`).
  - Le bandeau de garde-fou budgétaire (`Dépensé ce mois / Plafond autorisé` + bouton **Pause d'urgence Ads**).

## 7. Procédures de validation
- Vérifier le rendu sans superposition sur `375px` (mobile), `768px` (tablette) et `1440px` (desktop).
- Vérifier que `<Navbar />` et `<Footer />` publics ne s'affichent pas dans `/admin` tout en restant 100 % intacts sur toutes les pages publiques du site.

## 8. Références aux documentations officielles
- Next.js 16 App Router Layouts & Route Groups : https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts
- WCAG 2.1 AA Contrast Guidelines : https://www.w3.org/WAI/WCAG21/quickref/

## 9. Erreurs à éviter
- Injecter de fausses courbes ou de faux chiffres codés en dur (« 12 450 € ») pour « habiller » le dashboard.
- Casser l'éditeur d'articles existant `/admin/blog` lors de la refonte de `src/app/admin/layout.tsx`.
