---
name: booking-calendar
description: >-
  Use this skill when building or modifying the admin calendar views (day, week, month, list), synchronizing Google Calendar with AirGEnergie bookings, preventing double bookings, handling rescheduling/cancellations, travel buffers, or calculating slot fill rates to adjust ad pressure.
---

# Booking & Google Calendar Synchronization — AirGEnergie

## 1. Domaine d'expertise
Gestion du planning opérationnel CVC et synchronisation bidirectionnelle contrôlée avec **Google Calendar API v3** (`airgenergie@gmail.com`) en réutilisant `src/lib/calendar.ts` et `src/app/api/availability/route.ts`.

## 2. Description et conditions d'activation
Activer ce skill pour :
- Développer les rubriques **Calendrier** (`/admin/calendar` : vues Journée, Semaine, Mois, Liste des interventions) et **Réservations** (`/admin/bookings`).
- Gérer les reports, annulations, blocages de congés, temps de déplacement (`TRAVEL_BUFFER_MINUTES = 25`) et prévention des doubles réservations.
- Calculer le **taux de remplissage du planning** et identifier les créneaux vides sur J+1 à J+14 pour piloter les recommandations Google Ads.

## 3. Objectifs personnalisés AirGEnergie (Janvier – Avril 2027)
- Absorber sereinement **25 à 35 interventions payées supplémentaires par mois** (pour dépasser `5 000 € TTC/mois`) sans aucun conflit d'agenda avec les chantiers d'installation existants.
- **Définition officielle de la Source de Référence (Single Source of Truth)** :
  - **Pour la disponibilité des créneaux horaires** : **Google Calendar (`airgenergie@gmail.com`) est la source de vérité absolue**, car Maroan y inscrit également ses chantiers d'installation hors-site, rendez-vous fournisseurs et indisponibilités personnelles.
  - **Pour les métadonnées métier, financières et d'attribution** (montant payé Stripe, frais, statut paiement, UTM/GCLID, équipement, rentabilité) : **Supabase (`bookings`) est la source de vérité métier**, liée à Google Calendar via `google_calendar_event_id` et `extendedProperties.private.stripe_session_id`.

## 4. Instructions détaillées
1. **Préserver toutes les règles métier existantes de `src/app/api/availability/route.ts` et `src/lib/calendar.ts`** :
   - 4 créneaux standards de 2h du lundi au samedi : `08:00 - 10:00`, `10:00 - 12:00`, `14:00 - 16:00`, `16:00 - 18:00` (dimanche fermé ; noter la cohérence samedi après-midi selon ouverture souhaitée).
   - Fuseau horaire strict `Europe/Paris` (gestion dynamique heure d'hiver CET `+01:00` en jan–fin mars / heure d'été CEST `+02:00` fin mars–avril via `Intl.DateTimeFormat`).
   - Continuer d'ignorer expressément les événements transparents (`transparency === 'transparent'`) et les événements contenant `apprenti`, `alternan`, `bts`, `non bloquant`.
2. **Prévention stricte des doubles réservations (Verrou pré-Checkout)** :
   - Actuellement, `POST /api/checkout` crée la session Stripe sans re-vérifier côté serveur que le créneau est toujours libre dans Google Calendar à la seconde du clic, et ne bloque le créneau qu'après paiement.
   - Ajouter dans `POST /api/checkout` une **re-vérification serveur atomique de disponibilité Google Calendar** + un verrou temporaire en base (`slot_holds` de 15 minutes pendant le paiement Stripe, expirant automatiquement sur `checkout.session.expired`) pour empêcher deux clients de payer le même créneau simultanément.
3. **Actions Admin (Report & Annulation synchronisés)** :
   - **Report de RDV** depuis `/admin/calendar` : met à jour `calendar.events.patch` sur Google Calendar + met à jour `bookings` dans Supabase + propose l'envoi d'un email de confirmation de report au client via Resend + trace dans `admin_audit_logs`.
   - **Annulation** : supprime ou marque annulé l'événement Google Calendar pour libérer immédiatement le créneau à la vente en ligne.
   - **Durées longues (> 2h)** : Pour `entretien-vmc` (`150 min`) ou `tri-split` + unités additionnelles (> 120 min), vérifier que la fin réelle + `TRAVEL_BUFFER_MINUTES` (25 min) bloque également le créneau consécutif si elle déborde (ex. un VMC démarrant à `08:00` durant 2h30 + 25 min trajet = fin `10:55`, doit bloquer `10:00 - 12:00` !).
4. **Indicateur « Créneaux Libres → Pression Publicitaire »** :
   - Calculer chaque jour le ratio `Créneaux disponibles / Créneaux ouvrables` sur les 7 et 14 prochains jours :
     - Si remplissage `< 50 %` (période creuse hiver) → recommander de cibler les campagnes à volume rapide (`preventive`, `pac-air-eau`, `diagnostic`, `vmc`).
     - Si remplissage `> 85 %` sur J+7 → alerter pour privilégier les prestations à forte marge horaire (`pac-air-eau 270 €`, `gainable 220 €`, `bi/tri-split`) ou décaler la prise de RDV à J+4 minimum sans couper brutalement l'apprentissage Google Ads.

## 5. Contraintes
- Utiliser exclusivement le Service Account serveur existant (`getGoogleCalendarClient`) — ne jamais exposer `GOOGLE_PRIVATE_KEY` ni `airgenergie-calendar.json` au navigateur.
- En lecture d'agenda pour le tableau de bord, privilégier le scope `read` quand aucune modification n'est demandée.

## 6. Bonnes pratiques
- Regrouper géographiquement les interventions d'une même demi-journée : afficher dans la vue Journée/Semaine de `/admin/calendar` un badge d'alerte trajet si deux créneaux consécutifs (`08:00-10:00` puis `10:00-12:00`) sont dans deux villes éloignées de plus de 40 km (ex. Arles à 08h puis La Ciotat à 10h).

## 7. Procédures de validation
- Tester le changement d'heure d'hiver → heure d'été (dernier dimanche de mars 2027 : **28 mars 2027**) pour garantir zéro décalage d'une heure entre le créneau choisi par le client et l'événement Google Calendar.
- Vérifier qu'un événement `Présence apprenti BTS` dans Google Calendar apparaît en information grisée dans `/admin/calendar` mais ne bloque pas la réservation client.

## 8. Références aux documentations officielles
- Google Calendar API v3 Events Reference : https://developers.google.com/calendar/api/v3/reference/events

## 9. Erreurs à éviter
- Bloquer seulement 2h fixes dans Google Calendar pour une prestation VMC (`2h30` + `25 min` de trajet) au risque de provoquer un chevauchement avec le créneau suivant.
- Modifier un événement personnel non-AirGEnergie de Maroan depuis l'interface : vérifier `extendedProperties.private.airgenergie_booking === 'true'` avant toute suppression automatique.
