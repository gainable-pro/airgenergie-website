---
name: stripe-integration
description: >-
  Use this skill when working on Stripe Checkout, Stripe webhooks, payment reconciliation, Stripe fees (balance_transaction), refunds, failed/expired sessions, historical Stripe backfill, or linking Stripe payments to bookings, customers, ProGBat, and ad attribution in AirGEnergie.
---

# Stripe Integration & Réconciliation Financière — AirGEnergie

## 1. Domaine d'expertise
Exploitation avancée et sécurisée de l'intégration **Stripe SDK v22** existante d'AirGEnergie (`STRIPE_CATALOG`, Checkout Sessions, Invoices PDF, Webhooks signés, Balance Transactions, Refunds) et rapprochement comptable/marketing de bout en bout.

## 2. Description et conditions d'activation
Activer ce skill pour :
- Étendre `src/app/api/webhooks/stripe/route.ts`, `src/app/api/checkout/route.ts` et `src/lib/booking-fulfillment.ts` sans casser le flux de production existant.
- Construire l'onglet **Paiements** (`/admin/payments`) et la synchronisation historique des sessions Stripe Live existantes vers Supabase.
- Calculer le **CA encaissé réel**, les **frais Stripe réels au centime près**, les remboursements, les sessions expirées/échouées et la TVA (20 %).

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Réutiliser à 100 % le catalogue officiel `src/lib/stripe-catalog.ts` (17 entrées + coupon `VRV-20PCT`) et la facturation automatique Stripe + ProGBat déjà en place.
- Importer et réconcilier l'historique réel existant (au 08/12/2026 : **43 sessions Checkout**, **13 réservations payées**, **2 607,80 € TTC** brut, **49,41 €** de frais Stripe réels, **300,00 €** remboursés, **30 sessions non payées/expirées**) puis assurer le suivi temps réel des **20 000 € TTC** visés sur Jan–Avr 2027.
- Garantir un rapprochement automatique à 6 clés : **Client ↔ Prestation ↔ Réservation ↔ Paiement Stripe ↔ Campagne/Source d'acquisition ↔ Facture ProGBat**.

## 4. Instructions détaillées
1. **Ne jamais casser l'existant (`fulfillPaidBooking`)** :
   - Conserver la création Google Calendar, l'email client avec PDF, l'email artisan et la création client/facture ProGBat.
   - Remplacer la déduplication purement mémoire (`const fulfilledSessions = new Set<string>()`, qui se réinitialise à chaque cold start serverless Vercel !) par une **idempotence persistante en base Supabase** (`stripe_webhook_events` avec clé primaire `stripe_event_id` + contrainte `UNIQUE(stripe_session_id)` sur `bookings` / `payments`).
2. **Événements Webhooks Stripe à traiter côté serveur** (vérifiés par `stripe.webhooks.constructEvent`) :
   - `checkout.session.completed` (`payment_status === 'paid'`) → Confirmation paiement, récupération de `payment_intent` avec `expand: ['latest_charge.balance_transaction']` pour stocker immédiatement :
     - `amount_gross_ttc` (`amount_total / 100`)
     - `amount_ht` (`Math.round((ttc / 1.20) * 100) / 100`)
     - `stripe_fee_eur` (`balance_transaction.fee / 100`) — **ne jamais estimer les frais Stripe par une formule approximative quand `balance_transaction.fee` donne le montant exact prélevé !**
     - `amount_net_collected` (`balance_transaction.net / 100`)
   - `checkout.session.expired` → Marquer la tentative de réservation en `abandoned_checkout` (alimente l'analyse des abandons dans l'Assistant IA et le taux de conversion réel).
   - `payment_intent.payment_failed` → Enregistrer le motif d'échec (`last_payment_error?.decline_code` / `message`).
   - `charge.refunded` / `charge.refund.updated` → Mettre à jour `amount_refunded`, recalculer le CA net encaissé, mettre à jour le statut de réservation (`refunded` ou `partially_refunded`) et libérer/marquer l'événement Google Calendar si annulation confirmée.
3. **Sécurité des prix dans `POST /api/checkout`** :
   - Recalculer systématiquement le montant total côté serveur à partir de `serviceId`, `unitCounts` et `isVrv` (en s'appuyant sur les barèmes officiels de `STRIPE_CATALOG`), au lieu de faire confiance aveuglément à `body.totalAmount` envoyé par le navigateur.

## 5. Contraintes
- **Séparation stricte `sk_test_...` vs `sk_live_...`** : En développement local, utiliser des clés de test ou un mode lecture seule pour le backfill ; ne jamais déclencher de faux paiements ou remboursements sur `sk_live_...`.
- **Aucune visite de `/booking/success` ne vaut preuve de paiement** : Seule l'API Stripe côté serveur (`webhooks` ou `stripe.checkout.sessions.retrieve` vérifiant `payment_status === 'paid'`) fait foi.
- Ne jamais exposer `STRIPE_SECRET_KEY` ni `STRIPE_WEBHOOK_SECRET` côté client.

## 6. Bonnes pratiques
- Activer Apple Pay / Google Pay / Link automatiquement sur Stripe Checkout (en privilégiant `automatic_payment_methods` ou la configuration Dashboard Stripe) pour augmenter fortement la conversion mobile (69,6 % du trafic organique AirGEnergie est sur mobile !).
- Conserver `client_reference_id = booking.id` sur `stripe.checkout.sessions.create` pour un rapprochement instantané et infaillible.

## 7. Procédures de validation
- Tester localement les webhooks avec `stripe listen --forward-to localhost:3000/api/webhooks/stripe` en rejouant `checkout.session.completed`, `checkout.session.expired` et `charge.refunded`.
- Vérifier que rejouer deux fois le même événement webhook est idempotent (pas de double événement Google Calendar, pas de double facture ProGBat, pas de double conversion Google Ads).
- Vérifier que la somme `SUM(amount_gross_ttc) - SUM(amount_refunded)` dans `/admin/payments` correspond au centime près au Dashboard Stripe d'AirGEnergie.

## 8. Références aux documentations officielles
- Skills officiels Stripe installés : `.agents/skills/stripe-best-practices/SKILL.md`, `.agents/skills/stripe-docs/SKILL.md`, `.agents/skills/stripe-implementation-planner/SKILL.md`.
- Stripe Checkout & Webhooks Documentation : https://docs.stripe.com/payments/checkout/fulfill-orders

## 9. Erreurs à éviter
- Se fier à un `Set()` en mémoire Node.js sur Vercel Serverless pour éviter les doublons entre `/api/webhooks/stripe` et `/api/checkout/session` (deux instances Lambda distinctes peuvent s'exécuter en parallèle !).
- Oublier de déduire les remboursements (`300 €` déjà observés dans l'historique réel) du chiffre d'affaires encaissé net et du ROAS réel.
