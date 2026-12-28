import { NextRequest, NextResponse } from 'next/server';
import { ADS_ENTRETIEN_CITIES_22 } from '@/lib/seo-data';
import { createCalendarEvent, getCalendarId, getGoogleCalendarClient } from '@/lib/calendar';
import { supabase } from '@/lib/supabaseClient';
import { sendBookingNotificationEmail, sendResendEmailSafe } from '@/lib/email';
import { pushDemandToGainableAirGEnergie } from '@/lib/gainable-sync';
import { classifyAcquisitionChannel } from '@/lib/acquisition-math';
import { serverIngest } from '@/lib/admin-auth';

const ALLOWED_CITIES_MAP = new Map<string, string>([
  ...ADS_ENTRETIEN_CITIES_22.map((c): [string, string] => [c.label.toLowerCase(), c.label]),
  ['lançon-de-provence', 'Lançon-Provence'],
  ['lancon-de-provence', 'Lançon-Provence'],
  ['lancon-provence', 'Lançon-Provence'],
  ['eguilles', 'Éguilles'],
  ['pelissanne', 'Pélissanne'],
  ['eyguieres', 'Eyguières'],
  ['mouries', 'Mouriès'],
  ['cabries', 'Cabriès'],
]);

function normalizeFrenchPhone(raw: string): string | null {
  const cleaned = String(raw || '').replace(/[\s.\-()]/g, '');
  // Accepte tous les portables (06, 07) ET fixes / box (01..05, 09) français en 0X... ou +33X...
  if (/^0[1-9]\d{8}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^\+33[1-9]\d{8}$/.test(cleaned)) {
    return '0' + cleaned.slice(3);
  }
  if (/^0033[1-9]\d{8}$/.test(cleaned)) {
    return '0' + cleaned.slice(4);
  }
  return null;
}

function getParisOffset(dateStr: string): string {
  try {
    const testDate = new Date(`${dateStr}T12:00:00Z`);
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Paris',
      timeZoneName: 'longOffset',
    });
    const parts = dtf.formatToParts(testDate);
    const tzPart = parts.find((p) => p.type === 'timeZoneName');
    return tzPart ? tzPart.value.replace('GMT', '') : '+01:00';
  } catch {
    return '+01:00';
  }
}

async function isSlotStillFreeInGoogleCalendar(date: string, timeSlot: string): Promise<boolean> {
  try {
    const parts = timeSlot.split('-').map((s) => s.trim());
    const startStr = parts[0] || '10:00';
    const endStr = parts[1] || '12:00';
    const offset = getParisOffset(date);
    const slotStart = new Date(`${date}T${startStr}:00${offset}`);
    const slotEnd = new Date(`${date}T${endStr}:00${offset}`);

    const calendar = getGoogleCalendarClient('read');
    const eventsResponse = await calendar.events.list({
      calendarId: getCalendarId(),
      timeMin: `${date}T00:00:00${offset}`,
      timeMax: `${date}T23:59:59${offset}`,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = eventsResponse.data.items ?? [];
    for (const event of events) {
      if (event.status === 'cancelled' || event.transparency === 'transparent') continue;
      const summary = (event.summary || '').toLowerCase();
      const description = (event.description || '').toLowerCase();
      if (
        summary.includes('apprenti') ||
        summary.includes('alternan') ||
        summary.includes('bts') ||
        description.includes('apprenti') ||
        description.includes('non bloquant')
      ) {
        continue;
      }
      if (event.start?.date) {
        const sDate = event.start.date;
        const eDate = event.end?.date || sDate;
        if (date >= sDate && date < eDate) return false;
      }
      if (event.start?.dateTime && event.end?.dateTime) {
        const evStart = new Date(event.start.dateTime);
        const evEnd = new Date(event.end.dateTime);
        if (slotStart < evEnd && slotEnd > evStart) return false;
      }
    }
    return true;
  } catch {
    // En cas d'indisponibilité temporaire lecture API, ne pas bloquer la soumission
    return true;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      propertyType, // 'maison' | 'appartement' | 'societe'
      propertyLabel,
      occupancyStatus, // 'proprietaire' | 'locataire_accord' | 'professionnel'
      projectContext, // 'renovation' | 'construction_neuve' | 'remplacement'
      surfaceLabel, // ex: '80 à 120 m²'
      roomsCount, // ex: '3 à 4 pièces'
      systemType, // 'gainable' | 'multi-split' | 'mono-split' | 'console' | 'cassette-drv' | 'conseil'
      systemLabel,
      date, // YYYY-MM-DD
      timeSlot, // ex: '10:00 - 12:00'
      client, // { nom, telephone, email, adresse, codePostal, ville, notes }
      attribution,
    } = body;

    if (!propertyType || !surfaceLabel || !systemType || !date || !timeSlot || !client) {
      return NextResponse.json(
        { error: 'Veuillez compléter toutes les étapes du configurateur et choisir un créneau.' },
        { status: 400 }
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
      return NextResponse.json({ error: 'Date de rendez-vous invalide.' }, { status: 400 });
    }

    const dayOfWeek = new Date(`${date}T12:00:00Z`).getUTCDay();
    if (dayOfWeek === 0) {
      return NextResponse.json({ error: 'Les visites de dimensionnement ne sont pas assurées le dimanche.' }, { status: 400 });
    }

    const nom = String(client.nom || '').trim();
    const email = String(client.email || '').trim().toLowerCase();
    const adresse = String(client.adresse || '').trim();
    const codePostal = String(client.codePostal || '').replace(/\s+/g, '');
    const villeRaw = String(client.ville || '').trim();
    const notes = String(client.notes || '').trim();

    if (nom.length < 2) {
      return NextResponse.json({ error: 'Veuillez indiquer votre nom et prénom (ou raison sociale).' }, { status: 400 });
    }

    const normalizedPhone = normalizeFrenchPhone(client.telephone);
    if (!normalizedPhone) {
      return NextResponse.json(
        { error: 'Veuillez saisir un numéro de téléphone portable (06/07) ou fixe (04/09…) français valide à 10 chiffres.' },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Veuillez saisir une adresse email valide pour recevoir votre confirmation.' }, { status: 400 });
    }

    if (adresse.length < 4) {
      return NextResponse.json({ error: 'Veuillez indiquer l’adresse exacte du lieu à équiper.' }, { status: 400 });
    }

    // Garde-fou géographique strict : uniquement la même zone Bouches-du-Rhône (13) que les entretiens
    const canonicalCity = ALLOWED_CITIES_MAP.get(villeRaw.toLowerCase());
    if (!canonicalCity || !/^13\d{3}$/.test(codePostal)) {
      return NextResponse.json(
        {
          error:
            'Nos visites gratuites de dimensionnement couvrent uniquement nos 22 communes sélectionnées autour de Miramas, Salon-de-Provence, Istres, Saint-Chamas, Alpilles Sud et Pays d’Aix (jusqu’à Cabriès).',
        },
        { status: 400 }
      );
    }

    // Double contrôle temps réel du créneau Google Calendar
    const stillFree = await isSlotStillFreeInGoogleCalendar(date, timeSlot);
    if (!stillFree) {
      return NextResponse.json(
        { error: 'Ce créneau vient tout juste d’être réservé. Merci de sélectionner un autre horaire disponible.' },
        { status: 409 }
      );
    }

    const slotHold = await serverIngest('check_and_hold_slot', {
      hold_date: date,
      time_slot: timeSlot,
      duration_mins: 45,
      stripe_session_id: `devis_${date}_${timeSlot}_${Date.now()}`,
    });
    if (slotHold && slotHold.ok === false) {
      return NextResponse.json(
        { error: 'Ce créneau vient d’être sélectionné par un autre client. Veuillez choisir un autre horaire.' },
        { status: 409 }
      );
    }

    const attrObj = attribution && typeof attribution === 'object' ? attribution : {};
    const channel = classifyAcquisitionChannel({
      gclid: attrObj.gclid,
      gbraid: attrObj.gbraid,
      wbraid: attrObj.wbraid,
      utmSource: attrObj.utmSource,
      utmMedium: attrObj.utmMedium,
      utmCampaign: attrObj.utmCampaign,
      referrer: attrObj.referrer,
      landingPage: attrObj.landingPage || '/devis-installation-climatisation',
    });

    const slotStartTime = timeSlot.split(' ')[0] || '10:00';
    const compositionSummary = `${propertyLabel || propertyType} • ${surfaceLabel}${roomsCount ? ` (${roomsCount})` : ''} • ${systemLabel || systemType}`;
    const fullAddress = `${adresse}, ${codePostal} ${canonicalCity}`;
    const enrichedNotes = [
      `Type de bien : ${propertyLabel || propertyType} (${occupancyStatus || 'Propriétaire'} — ${projectContext || 'Installation'})`,
      `Surface & espaces : ${surfaceLabel}${roomsCount ? ` • ${roomsCount}` : ''}`,
      `Système envisagé : ${systemLabel || systemType}`,
      `Source : ${channel}${attrObj.gclid ? ' (Google Ads gclid)' : ''}`,
      notes ? `Précisions client : ${notes}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    // 1. Création de l'événement dans Google Calendar (45 min + tampon trajet automatique)
    try {
      await createCalendarEvent({
        serviceId: 'devis',
        serviceName: `Étude & Dimensionnement Clim — ${systemLabel || 'Installation'}`,
        composition: compositionSummary,
        totalAmount: 0,
        durationMins: 45,
        date,
        slotStartTime,
        clientNom: nom,
        clientTelephone: normalizedPhone,
        clientEmail: email,
        clientAdresse: adresse,
        clientCodePostal: codePostal,
        clientVille: canonicalCity,
        clientNotes: enrichedNotes,
        isVrv: systemType === 'cassette-drv',
      });
    } catch (calErr) {
      console.warn('[DevisBooking] Erreur création Google Calendar:', calErr);
    }

    // 2. Insertion dans public.leads (remonte immédiatement dans /admin "Qui rappeler" & /admin/leads)
    try {
      await supabase.from('leads').insert({
        full_name: nom,
        email,
        phone: normalizedPhone,
        city: `${codePostal} ${canonicalCity} (${adresse})`,
        service_type: `RDV Dimensionnement (${date} ${timeSlot}) — ${systemLabel || systemType}`,
        message: `[RDV Étude & Dimensionnement Planifié]\n• Créneau : ${date} (${timeSlot})\n• Bien : ${propertyLabel || propertyType} (${occupancyStatus || 'Propriétaire'})\n• Surface : ${surfaceLabel} (${roomsCount || ''})\n• Système choisi : ${systemLabel || systemType}\n• Adresse : ${fullAddress}\n• Canal : ${channel}\n${notes ? `• Notes : ${notes}` : ''}`,
      });
    } catch (leadErr) {
      console.warn('[DevisBooking] Erreur insertion Supabase leads:', leadErr);
    }

    // 3. Notification email instantanée à Maroan
    try {
      await sendBookingNotificationEmail({
        serviceName: `Étude & Dimensionnement Installation (${systemLabel || systemType})`,
        totalAmount: 0,
        date,
        timeSlot,
        clientNom: nom,
        clientTelephone: normalizedPhone,
        clientEmail: email,
        clientAdresse: adresse,
        clientCodePostal: codePostal,
        clientVille: canonicalCity,
        clientNotes: enrichedNotes,
        composition: compositionSummary,
        isPaid: false,
      });
    } catch (mailErr) {
      console.warn('[DevisBooking] Erreur email interne:', mailErr);
    }

    // 4. Email de confirmation rassurant envoyé au client (réduit les oublis de RDV)
    try {
      const formattedDateFr = new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      await sendResendEmailSafe({
        from: 'Air G Énergie <contact@airgenergie.fr>',
        to: [email],
        subject: `Confirmation de votre RDV d'Étude & Dimensionnement — ${formattedDateFr}`,
        html: `
          <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;color:#0F172A;line-height:1.6;">
            <div style="background:linear-gradient(135deg,#0091DA,#006BA6);color:#FFFFFF;padding:24px;border-radius:14px 14px 0 0;">
              <h2 style="margin:0;font-size:20px;">Air G Énergie — Rendez-vous confirmé</h2>
              <p style="margin:6px 0 0;font-size:14px;opacity:0.92;">Étude technique, bilan thermique &amp; dimensionnement sur place (Gratuit)</p>
            </div>
            <div style="border:1px solid #E2E8F0;border-top:none;padding:24px;border-radius:0 0 14px 14px;background:#FFFFFF;">
              <p>Bonjour <strong>${nom}</strong>,</p>
              <p>Votre créneau de visite technique et de dimensionnement avec <strong>Maroan Gharib (Air G Énergie — Expert frigoriste certifié &amp; Expert Vérifié Gainable.fr)</strong> est bien enregistré :</p>
              <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:16px;margin:16px 0;font-size:14px;">
                <div><strong>📅 Date :</strong> ${formattedDateFr}</div>
                <div><strong>⏰ Créneau d'arrivée :</strong> ${timeSlot} (durée sur place : ~45 min)</div>
                <div><strong>📍 Adresse :</strong> ${fullAddress}</div>
                <div><strong>❄️ Projet configuré :</strong> ${compositionSummary}</div>
                <div><strong>📞 Téléphone enregistré :</strong> ${normalizedPhone}</div>
              </div>
              <p style="font-size:13.5px;color:#475569;">Un court appel de confirmation pourra vous être passé avant le déplacement afin de valider les derniers détails d'accès. En cas d'empêchement, contactez-nous au <strong>04 13 41 49 01</strong> ou en répondant à cet email.</p>
              <p style="margin-bottom:0;font-size:13.5px;">À très bientôt,<br/><strong>L'équipe Air G Énergie — Miramas (13)</strong></p>
            </div>
          </div>
        `,
      });
    } catch (custMailErr) {
      console.warn('[DevisBooking] Erreur email confirmation client:', custMailErr);
    }

    // 5. Télémétrie serveur first-party (anti-bloqueur de pub : garantit 100 % du comptage des RDV Devis)
    try {
      const ua = request.headers.get('user-agent') || '';
      const isMob = /mobile|android|iphone/i.test(ua);
      await serverIngest('funnel_event', {
        visitor_id: String(attrObj.visitorId || `srv_${normalizedPhone}`).slice(0, 80),
        step_number: 7,
        step_name: 'devis_rdv_confirmed',
        service_id: 'devis',
        page_path: '/devis-installation-climatisation',
        acquisition_channel: channel,
        utm_source: attrObj.utmSource ? String(attrObj.utmSource).slice(0, 120) : null,
        utm_medium: attrObj.utmMedium ? String(attrObj.utmMedium).slice(0, 120) : null,
        utm_campaign: attrObj.utmCampaign ? String(attrObj.utmCampaign).slice(0, 150) : null,
        utm_term: attrObj.utmTerm ? String(attrObj.utmTerm).slice(0, 150) : null,
        gclid: attrObj.gclid ? String(attrObj.gclid).slice(0, 180) : null,
        gbraid: attrObj.gbraid ? String(attrObj.gbraid).slice(0, 180) : null,
        wbraid: attrObj.wbraid ? String(attrObj.wbraid).slice(0, 180) : null,
        device_type: isMob ? 'mobile' : 'desktop',
        consent_granted: true,
      });
    } catch (trackErr) {
      console.warn('[DevisBooking] Funnel tracking warning:', trackErr);
    }

    // 6. Synchronisation temps réel Gainable.fr
    try {
      await pushDemandToGainableAirGEnergie({
        externalId: `devis_wizard_${date}_${timeSlot}_${normalizedPhone}`,
        receivedAt: new Date().toISOString(),
        sourceChannel: channel === 'google_ads' ? 'Google Ads • Configurateur Devis Clim' : 'Air G Énergie • Configurateur Devis Clim',
        type: 'devis',
        nom,
        email,
        telephone: normalizedPhone,
        ville: canonicalCity,
        code_postal: codePostal,
        adresse,
        projet: `Étude & Dimensionnement — ${compositionSummary}`,
        message: enrichedNotes,
        scheduledAt: date,
        timeSlot,
        amountLabel: 'Étude & Dimensionnement Gratuit (0 €)',
      });
    } catch (gainErr) {
      console.warn('[DevisBooking] Gainable sync warning:', gainErr);
    }

    return NextResponse.json({
      ok: true,
      summary: {
        date,
        timeSlot,
        city: canonicalCity,
        composition: compositionSummary,
      },
    });
  } catch (err) {
    console.error('[DevisBooking] Error:', err);
    return NextResponse.json(
      { error: 'Une erreur technique est survenue. Vous pouvez aussi nous joindre directement au 04 13 41 49 01.' },
      { status: 500 }
    );
  }
}
