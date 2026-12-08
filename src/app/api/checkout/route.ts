import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { VRV_COUPON_ID } from '@/lib/stripe-catalog';
import { createCalendarEvent } from '@/lib/calendar';
import { supabase } from '@/lib/supabaseClient';
import { sendBookingNotificationEmail } from '@/lib/email';
import { pushDemandToGainableAirGEnergie } from '@/lib/gainable-sync';
import {
  classifyAcquisitionChannel,
  computeServerBookingPrice,
  estimateDistanceFromMiramasKm,
} from '@/lib/acquisition-math';
import { serverIngest } from '@/lib/admin-auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  apiVersion: '2024-06-20',
});

// Durées réelles en minutes par service (pour affichage dans la confirmation email)
const SERVICE_DURATIONS: Record<string, number> = {
  devis: 45, diagnostic: 45, preventive: 45, curative: 60,
  'double-split': 120, 'tri-split': 120, gainable: 45,
  console: 45, cassette: 45, thermodynamique: 45, 'pac-air-eau': 45, vrv: 90,
  'reprogrammation-thermostat': 90, 'entretien-vmc': 150,
};

function buildStripeLineItems(
  serviceId: string,
  unitCounts: { split: number; curativeSplit?: number; gainable: number; cassette: number; console: number } | undefined,
  date: string,
  timeSlot: string
): Stripe.Checkout.SessionCreateParams.LineItem[] {
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  const isCurative = serviceId === 'curative';
  
  const formattedDate = new Date(date).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const formatItem = (
    name: string,
    priceInEuros: number,
    qty: number,
    description: string
  ): Stripe.Checkout.SessionCreateParams.LineItem => {
    return {
      price_data: {
        currency: 'eur',
        unit_amount: Math.round(priceInEuros * 100),
        product_data: {
          name,
          description: `${description} | Planifié le ${formattedDate} (${timeSlot}) | Attestation Cerfa incluse`,
          images: ['https://www.airgenergie.fr/images/hero-technician-ac.png'],
        },
      },
      quantity: qty,
    };
  };

  // If unitCounts are provided (composer / multi-unit or packages)
  if (unitCounts) {
    if (isCurative) {
      if (unitCounts.split > 0) {
        lineItems.push(formatItem(
          "Entretien curatif +++ — Split mural (Dégraissage turbine sous bâche, désinfection complète & fongicide)",
          192,
          unitCounts.split,
          "Nettoyage haute intensité sous bâche étanche, dégraissage en profondeur de la turbine au nettoyeur basse pression, traitement bactéricide et fongicide anti-odeurs, nettoyage échangeur extérieur et contrôle des pressions."
        ));
      }
      if (unitCounts.gainable > 0) {
        lineItems.push(formatItem(
          "Entretien curatif +++ — Gainable / Plénum (Désinfection turbine, plénum & assainissement circuit)",
          260,
          unitCounts.gainable,
          "Désinfection et nettoyage haute performance de l'unité gainable en comble/faux-plafond, pulvérisation fongicide dans le plénum et traitement anti-bactérien approfondi."
        ));
      }
      if (unitCounts.cassette > 0) {
        lineItems.push(formatItem(
          "Entretien curatif +++ — Cassette 4 voies (Nettoyage bac condensats, turbine & désinfection)",
          220,
          unitCounts.cassette,
          "Démontage sous-face, nettoyage en profondeur du bac à condensats, traitement bactéricide de la turbine 4 voies et contrôle de la pompe de relevage."
        ));
      }
      if (unitCounts.console > 0) {
        lineItems.push(formatItem(
          "Entretien curatif +++ — Console basse (Dégraissage, désinfection & traitement assainissant)",
          192,
          unitCounts.console,
          "Désinfection haute intensité et nettoyage de l'unité console basse posée au sol, filtres, turbine et bac à condensats."
        ));
      }
    } else {
      // Preventive & Packages (double-split, tri-split, etc.)
      if ((unitCounts.curativeSplit || 0) > 0) {
        lineItems.push(formatItem(
          "Climatisation murale curative — Nettoyage en profondeur (192 € / unité, non dégressif)",
          192,
          unitCounts.curativeSplit || 0,
          "Nettoyage en profondeur haute intensité sous bâche étanche, dégraissage complet de la turbine, traitement bactéricide et fongicide anti-odeurs, contrôle des pressions et nettoyage groupe extérieur."
        ));
      }
      if (unitCounts.split > 0) {
        const splitCount = unitCounts.split;
        if (splitCount === 1) {
          lineItems.push(formatItem(
            "Entretien préventif — Split mural (Nettoyage filtres, désinfection antibactérienne & contrôle pressions)",
            156,
            1,
            "Nettoyage et désinfection complète de l'unité intérieure split, dépoussiérage échangeur, contrôle des pressions frigorifiques et températures, vérification écoulement condensats, nettoyage groupe extérieur."
          ));
        } else if (splitCount === 2) {
          lineItems.push(formatItem(
            "Forfait Entretien Double-split (2 Splits muraux — Nettoyage, désinfection complète & contrôle global)",
            270,
            1,
            "Forfait d'entretien préventif pour 2 unités splits intérieures et 1 groupe extérieur : nettoyage filtres, traitement antibactérien des turbines, contrôle des pressions et températures."
          ));
        } else if (splitCount === 3) {
          lineItems.push(formatItem(
            "Forfait Entretien Tri-split (3 Splits muraux — Nettoyage, désinfection complète & contrôle global)",
            380,
            1,
            "Forfait préférentiel pour 3 unités splits intérieures et groupe extérieur : nettoyage complet des filtres, désinfection des 3 turbines, contrôle étanchéité et pressions frigorifiques."
          ));
        } else {
          lineItems.push(formatItem(
            "Forfait Entretien Tri-split (3 Splits muraux — Nettoyage, désinfection complète & contrôle global)",
            380,
            1,
            "Forfait préférentiel pour 3 unités splits intérieures et groupe extérieur : nettoyage complet des filtres, désinfection des 3 turbines, contrôle étanchéité et pressions frigorifiques."
          ));
          lineItems.push(formatItem(
            "Climatisation murale préventive supplémentaire (tarif dégressif dès la 4e unité)",
            130,
            splitCount - 3,
            "Nettoyage, désinfection antibactérienne et contrôle de performance pour unité split murale supplémentaire (tarif dégressif 130 € TTC)."
          ));
        }
      }
      if (unitCounts.gainable > 0) {
        lineItems.push(formatItem(
          "Entretien préventif — Climatisation gainable / plénum (Nettoyage unité comble, filtres & contrôle soufflage)",
          220,
          unitCounts.gainable,
          "Entretien technique de l'unité en comble/faux-plafond, désinfection de la turbine et du plénum, nettoyage des filtres d'aspiration, contrôle des grilles de soufflage et du groupe extérieur."
        ));
      }
      if (unitCounts.cassette > 0) {
        lineItems.push(formatItem(
          "Entretien préventif — Cassette 4 voies (Nettoyage bac condensats, turbine & filtres)",
          180,
          unitCounts.cassette,
          "Nettoyage de turbine, contrôle du bac à condensats et de la pompe de relevage, désinfection pour cassette encastrée 4 voies."
        ));
      }
      if (unitCounts.console > 0) {
        lineItems.push(formatItem(
          "Entretien préventif — Console basse (Nettoyage filtres, échangeur & contrôle frigorifique)",
          165,
          unitCounts.console,
          "Nettoyage complet de l'unité console basse posée au sol, filtres, turbine et vérification des connexions frigorifiques."
        ));
      }
    }
  }

  // Fallbacks if no line items generated yet
  if (lineItems.length === 0) {
    if (serviceId === 'diagnostic') {
      lineItems.push(formatItem(
        "Diagnostic & Rapport de panne technique (Recherche de panne sur site & examen codes défauts)",
        100,
        1,
        "Recherche de panne sur site par un technicien qualifié, diagnostic électrique et frigorifique complet, lecture des codes défauts et devis de réparation détaillé."
      ));
    } else if (serviceId === 'thermodynamique') {
      lineItems.push(formatItem(
        "Entretien chauffe-eau thermodynamique (Nettoyage évaporateur, contrôle anode magnésium & étanchéité)",
        174,
        1,
        "Nettoyage et dépoussiérage de l'évaporateur, contrôle d'usure de l'anode sacrificielle de protection, contrôle de l'étanchéité du fluide frigorigène et test des sécurités."
      ));
    } else if (serviceId === 'pac-air-eau') {
      lineItems.push(formatItem(
        "Entretien — Pompe à Chaleur Air/Eau (Contrôle pression hydraulique, vase d'expansion & unité extérieure)",
        270,
        1,
        "Nettoyage de l'unité extérieure, contrôle de la pression hydraulique et des vases d'expansion, vérification de l'appoint électrique, contrôle étanchéité circuit et remise attestation Cerfa."
      ));
    } else if (serviceId === 'reprogrammation-thermostat') {
      lineItems.push(formatItem(
        "Re-programmation thermostat & Régulation (Vérification thermostats, signal commande & réglage pression statique)",
        200,
        1,
        "Vérification complète des thermostats, test des sondes et signaux de commande, réglage de la pression statique, coordination support technique fabricant et optimisation de la régulation."
      ));
    } else if (serviceId === 'entretien-vmc') {
      lineItems.push(formatItem(
        "Entretien annuel VMC (Vérification gaines, démontage, nettoyage caisson/bouches & test ventilation)",
        230,
        1,
        "Vérification des gaines, démontage et nettoyage complet du caisson VMC et des bouches d'extraction, test des débits d'air et de la ventilation. Réparation d'appoint au scotch isolant si gaine déchirée ou rongée par des rongeurs. Remise d'un devis si remplacement nécessaire de gaines ou moteur (prestation de remplacement intégral de VMC simple flux proposée en moyenne à 693 € TTC). Durée d'intervention : 2h à 3h."
      ));
    }
  }

  return lineItems;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      serviceId,
      serviceName,
      composition, // ex: "2 splits, 1 gainable"
      totalAmount,  // en euros (ex: 312)
      durationMins, // durée réelle en minutes
      date,         // YYYY-MM-DD
      timeSlot,     // ex: "10:00 - 12:00"
      slotStartTime,// ex: "10:00"
      client,       // { nom, telephone, email, ville, notes }
      isVrv,
      unitCounts,   // { split, gainable, cassette, console }
      attribution,  // { utmSource, utmMedium, utmCampaign, utmTerm, utmContent, gclid, gbraid, wbraid, landingPage, referrer }
      consentAds,
    } = body;

    if (!serviceId || typeof totalAmount !== 'number' || !date || !timeSlot || !client?.nom || !client?.telephone) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 });
    }

    // Calcul serveur faisant foi sur STRIPE_CATALOG (sécurité anti-altération du tarif)
    const serverPricing = computeServerBookingPrice({
      serviceId,
      unitCounts: unitCounts || undefined,
      isVrv: Boolean(isVrv),
    });
    const verifiedTotalAmount = serverPricing.totalAmountTTC;
    const verifiedDurationMins = durationMins || serverPricing.durationMins;

    // Vérification anti-double réservation (verrou temporaire 15 min pendant paiement)
    const slotHoldCheck = await serverIngest('check_and_hold_slot', {
      hold_date: date,
      time_slot: timeSlot,
      duration_mins: verifiedDurationMins,
      stripe_session_id: `pending_${date}_${timeSlot}_${Date.now()}`,
    });
    if (slotHoldCheck && slotHoldCheck.ok === false) {
      return NextResponse.json(
        { error: 'Ce créneau vient d’être sélectionné par un autre client. Veuillez choisir un autre créneau.' },
        { status: 409 }
      );
    }

    // Pour les devis gratuits, on insère dans Google Calendar + Supabase sans passer par Stripe
    if (verifiedTotalAmount === 0) {
      const realDuration = verifiedDurationMins ?? SERVICE_DURATIONS[serviceId] ?? 45;
      const fullAddress = [
        client.adresse,
        [client.codePostal, client.ville].filter(Boolean).join(' ')
      ].filter(Boolean).join(', ');
      
      // 1. Bloquer le créneau dans Google Calendar
      await createCalendarEvent({
        serviceId,
        serviceName,
        composition,
        totalAmount: 0,
        durationMins: realDuration,
        date,
        slotStartTime: slotStartTime || timeSlot.split(' ')[0] || '14:00',
        clientNom: client.nom,
        clientTelephone: client.telephone,
        clientEmail: client.email,
        clientAdresse: client.adresse,
        clientCodePostal: client.codePostal,
        clientVille: client.ville,
        clientNotes: client.notes,
        isVrv,
      });

      // 2. Insérer dans Supabase leads table
      try {
        await supabase.from('leads').insert({
          full_name: client.nom,
          email: client.email || null,
          phone: client.telephone,
          city: fullAddress,
          service_type: `Étude & Devis - ${serviceName}`,
          message: `[Réservation Gratuite] Prestation: ${serviceName} | Date: ${date} (${timeSlot}) | Adresse: ${fullAddress} | Notes: ${client.notes || 'Aucune'}`,
        });
      } catch (e) {
        console.warn('Supabase lead insertion notice:', e);
      }

      // 3. Envoyer l'email de notification "Félicitations vous avez une nouvelle réservation"
      try {
        await sendBookingNotificationEmail({
          serviceName,
          totalAmount: 0,
          date,
          timeSlot,
          clientNom: client.nom,
          clientTelephone: client.telephone,
          clientEmail: client.email,
          clientAdresse: client.adresse,
          clientCodePostal: client.codePostal,
          clientVille: client.ville,
          clientNotes: client.notes,
          composition,
          isPaid: false,
        });
      } catch (e) {
        console.warn('Email notification error:', e);
      }

      // 4. Synchroniser en temps réel sur le compte AIR G ENERGIE de Gainable.fr
      await pushDemandToGainableAirGEnergie({
        externalId: `free_booking_${date}_${timeSlot}_${client.telephone}`,
        receivedAt: new Date().toISOString(),
        sourceChannel: 'Air G Énergie • Réservation Devis Gratuit',
        type: serviceId || 'devis',
        nom: client.nom,
        email: client.email || '',
        telephone: client.telephone,
        ville: client.ville || 'Bouches-du-Rhône',
        code_postal: client.codePostal || '',
        adresse: client.adresse || '',
        projet: `Étude & Devis — ${serviceName}${composition ? ` (${composition})` : ''}`,
        message: client.notes
          ? `Demande de rendez-vous devis gratuit.\nNotes client : ${client.notes}`
          : `Demande de rendez-vous devis gratuit sur airgenergie.fr (${serviceName}).`,
        scheduledAt: date,
        timeSlot,
        amountLabel: 'Étude & Devis Gratuit (0 €)',
      });

      return NextResponse.json({
        freeService: true,
        message: 'Réservation gratuite enregistrée et créneau bloqué dans le calendrier',
      });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.airgenergie.fr';
    const realDuration = verifiedDurationMins ?? SERVICE_DURATIONS[serviceId] ?? 45;
    const attrObj = attribution && typeof attribution === 'object' ? attribution : {};
    const channel = classifyAcquisitionChannel({
      gclid: attrObj.gclid,
      gbraid: attrObj.gbraid,
      wbraid: attrObj.wbraid,
      utmSource: attrObj.utmSource,
      utmMedium: attrObj.utmMedium,
      utmCampaign: attrObj.utmCampaign,
      referrer: attrObj.referrer,
      landingPage: attrObj.landingPage,
    });
    const distKm = estimateDistanceFromMiramasKm(client.ville);

    // Détermination des line_items Stripe
    const lineItems = buildStripeLineItems(serviceId, unitCounts, date, timeSlot);
    const discounts: Stripe.Checkout.SessionCreateParams.Discount[] = [];

    // Appliquer le coupon -20% pour le VRV/DRV
    if (isVrv) {
      discounts.push({ coupon: VRV_COUPON_ID });
    }

    // Si pour une raison quelconque aucun line item n'a été créé (ex: fallback), on génère un prix dynamique vérifié serveur
    if (lineItems.length === 0) {
      const amountInCents = Math.round(verifiedTotalAmount * 100);
      const durationLabel = realDuration >= 60
        ? `${Math.floor(realDuration / 60)}h${realDuration % 60 > 0 ? (realDuration % 60).toString().padStart(2, '0') : ''}`
        : `${realDuration} min`;

      lineItems.push({
        price_data: {
          currency: 'eur',
          unit_amount: amountInCents,
          product_data: {
            name: serviceName,
            description: [
              composition ? `Composition : ${composition}` : null,
              `Durée : ${durationLabel}`,
              `Date : ${new Date(date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`,
              `Créneau : ${timeSlot}`,
              `Ville : ${client.ville}`,
              isVrv ? '✓ Remise VRV -20% incluse' : null,
            ].filter(Boolean).join(' | '),
            images: ['https://www.airgenergie.fr/images/hero-technician-ac.png'],
          },
        },
        quantity: 1,
      });
    }

    const formattedInvoiceDate = new Date(date).toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const isCurativeService = serviceId === 'curative';
    const operationsSummary = isCurativeService
      ? "Nettoyage haute intensité sous bâche étanche, dégraissage approfondi turbine au nettoyeur basse pression, traitement bactéricide & fongicide anti-odeurs, nettoyage groupe extérieur, contrôle pressions et températures, remise attestation d'entretien Cerfa."
      : "Nettoyage approfondi des filtres, désinfection antibactérienne/fongicide unité intérieure, vérification écoulement condensats, contrôle températures et pressions frigorifiques, nettoyage groupe extérieur, remise attestation Cerfa.";

    const fullAddress = [
      client.adresse,
      [client.codePostal, client.ville].filter(Boolean).join(' ')
    ].filter(Boolean).join(', ');

    const invoiceFullDescription = [
      `PRESTATION : ${serviceName}${composition ? ` (${composition})` : ''}`,
      `OPÉRATIONS INCLUSES : ${operationsSummary}`,
      `DATE & CRÉNEAU : ${formattedInvoiceDate} sur la plage ${timeSlot} (plage d'intervention de 2h)`,
      `ADRESSE D'INTERVENTION : ${fullAddress}${client.notes ? ` — ${client.notes.replace(/\n/g, ', ')}` : ''}`,
      `CLIENT : ${client.nom} — Tél : ${client.telephone}${client.email ? ` • Email : ${client.email}` : ''}`,
      `Tarifs TTC (TVA 20% incluse). Attestation réglementaire Cerfa remise sur site à l'issue de l'intervention.`,
    ].join('\n\n');

    // Activation automatique CB + Apple Pay + Google Pay + Link (optimisation conversion mobile)
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'fr',
      customer_email: (client.email && typeof client.email === 'string' && client.email.includes('@')) ? client.email.trim() : undefined,
      line_items: lineItems,
      discounts: discounts.length > 0 ? discounts : undefined,

      // Auto-génération de la facture Stripe téléchargeable après paiement avec détails complets
      invoice_creation: {
        enabled: true,
        invoice_data: {
          description: invoiceFullDescription,
          footer: "Air G Énergie — Entretien & Dépannage Climatisation & PAC | Attestation Cerfa remise sur site | Tarifs TTC (TVA 20% incluse) | Tél : 04 13 41 49 01 — contact@airgenergie.fr",
          custom_fields: [
            { name: "Date intervention", value: new Date(date).toLocaleDateString('fr-FR') },
            { name: "Creneau horaire", value: timeSlot },
            { name: "Lieu intervention", value: fullAddress.slice(0, 30) },
            { name: "Attestation Cerfa", value: "Remise sur site" },
          ]
        }
      },

      // Données complètes + Attribution stockées dans la session pour le webhook
      metadata: {
        serviceId,
        serviceName,
        composition: composition ?? '',
        totalAmount: String(verifiedTotalAmount),
        durationMins: String(realDuration),
        date,
        timeSlot,
        slotStartTime,
        clientNom: client.nom,
        clientTelephone: client.telephone,
        clientEmail: client.email ?? '',
        clientAdresse: client.adresse ?? '',
        clientCodePostal: client.codePostal ?? '',
        clientVille: client.ville,
        clientNotes: String(client.notes ?? '').slice(0, 450),
        isVrv: isVrv ? 'true' : 'false',
        acquisitionChannel: channel,
        utmSource: String(attrObj.utmSource ?? '').slice(0, 120),
        utmMedium: String(attrObj.utmMedium ?? '').slice(0, 120),
        utmCampaign: String(attrObj.utmCampaign ?? '').slice(0, 150),
        utmTerm: String(attrObj.utmTerm ?? '').slice(0, 150),
        utmContent: String(attrObj.utmContent ?? '').slice(0, 150),
        gclid: String(attrObj.gclid ?? '').slice(0, 180),
        gbraid: String(attrObj.gbraid ?? '').slice(0, 180),
        wbraid: String(attrObj.wbraid ?? '').slice(0, 180),
        landingPage: String(attrObj.landingPage ?? '').slice(0, 200),
        referrer: String(attrObj.referrer ?? '').slice(0, 200),
        consentAds: consentAds ? 'true' : 'false',
      },

      success_url: `${baseUrl}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${baseUrl}/booking/cancelled?service=${encodeURIComponent(serviceId)}`,
    });

    // Enregistrement immédiat Étape 5 (Début paiement) dans Acquisition Manager pour suivi temps réel & abandons
    await serverIngest('upsert_booking_payment', {
      stripe_session_id: session.id,
      service_id: serviceId,
      service_name: serviceName,
      composition: composition ?? '',
      is_vrv: Boolean(isVrv),
      unit_counts: unitCounts || null,
      duration_mins: realDuration,
      travel_mins: Math.max(20, Math.round(distKm * 0.9)),
      distance_km: distKm,
      scheduled_date: date,
      time_slot: timeSlot,
      slot_start_time: slotStartTime,
      client_name: client.nom,
      client_email: client.email ?? '',
      client_phone: client.telephone,
      phone_normalized: String(client.telephone || '').replace(/[^0-9+]/g, '').replace(/^0(\d{9})$/, '+33$1'),
      client_address: client.adresse ?? '',
      client_postal_code: client.codePostal ?? '',
      client_city: client.ville,
      client_notes: client.notes ?? '',
      amount_quoted_ttc: verifiedTotalAmount,
      amount_paid_ttc: 0,
      amount_ht: 0,
      tva_rate: 20.0,
      payment_status: 'checkout_started',
      intervention_status: 'pending_payment',
      funnel_step: 5,
      acquisition_channel: channel,
      utm_source: attrObj.utmSource ?? '',
      utm_medium: attrObj.utmMedium ?? '',
      utm_campaign: attrObj.utmCampaign ?? '',
      utm_term: attrObj.utmTerm ?? '',
      utm_content: attrObj.utmContent ?? '',
      gclid: attrObj.gclid ?? '',
      gbraid: attrObj.gbraid ?? '',
      wbraid: attrObj.wbraid ?? '',
      landing_page: attrObj.landingPage ?? '',
      referrer: attrObj.referrer ?? '',
      consent_ads_granted: Boolean(consentAds),
      booked_at: new Date().toISOString(),
    });

    return NextResponse.json({ checkoutUrl: session.url, sessionId: session.id });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json({ error: 'Erreur lors de la création du paiement' }, { status: 500 });
  }
}
