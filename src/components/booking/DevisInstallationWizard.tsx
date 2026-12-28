'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Home,
  Building2,
  Briefcase,
  Check,
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  User,
  Sparkles,
  ShieldCheck,
  Star,
  Loader2,
  Ruler,
  CheckCircle2,
} from 'lucide-react';
import { BOOKING_CITIES_50KM } from '@/lib/seo-data';
import { captureAndGetAttribution, trackFunnelStep } from '@/lib/attribution-client';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';

interface PropertyOption {
  id: 'maison' | 'appartement' | 'societe';
  label: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
}

const PROPERTY_OPTIONS: PropertyOption[] = [
  {
    id: 'maison',
    label: 'Maison individuelle / Villa',
    subtitle: 'Plain-pied ou à étage • Idéal Gainable sous combles ou Multi-Split',
    badge: 'Le plus demandé',
    icon: <Home size={28} />,
  },
  {
    id: 'appartement',
    label: 'Appartement',
    subtitle: 'Avec balcon, loggia ou terrasse pour l’unité extérieure',
    badge: 'Confort & Silence',
    icon: <Building2 size={28} />,
  },
  {
    id: 'societe',
    label: 'Société / Commerce / Bureaux',
    subtitle: 'Locaux professionnels, boutiques, cabinets médicaux, tertiaire',
    badge: 'Pro & Tertiaire',
    icon: <Briefcase size={28} />,
  },
];

const SURFACE_OPTIONS = [
  { id: 'moins-40', label: 'Moins de 40 m²', detail: 'Pièce de vie, studio ou bureau', kwHint: '2,5 à 3,5 kW' },
  { id: '40-80', label: '40 à 80 m²', detail: 'T2 / T3 ou rez-de-chaussée', kwHint: '4,5 à 6,5 kW' },
  { id: '80-120', label: '80 à 120 m²', detail: 'Maison familiale T4 / T5', kwHint: '7,0 à 9,5 kW' },
  { id: '120-180', label: '120 à 180 m²', detail: 'Grande villa ou grands bureaux', kwHint: '10,0 à 14,0 kW' },
  { id: 'plus-180', label: 'Plus de 180 m²', detail: 'Grande propriété ou plateau pro', kwHint: '14,0 kW et +' },
];

const ROOM_COUNTS = [
  '1 pièce (ex: salon)',
  '2 pièces (salon + 1 ch.)',
  '3 pièces (salon + 2 ch.)',
  '4 pièces (salon + 3 ch.)',
  '5 pièces et + (logement complet)',
];

interface SystemOption {
  id: 'gainable' | 'multi-split' | 'mono-split' | 'console' | 'cassette-drv' | 'conseil';
  label: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  image: string;
  desc: string;
  highlights: string[];
}

const SYSTEM_OPTIONS: SystemOption[] = [
  {
    id: 'gainable',
    label: 'Climatisation Gainable Invisible (& Airzone)',
    tag: '⭐ Spécialité Air G Énergie',
    tagColor: '#065F46',
    tagBg: '#ECFDF5',
    image: '/images/real-gainable-living-room.png',
    desc: 'Système caché dans les combles ou faux-plafond : seules d’élégantes grilles sont visibles, avec température réglable pièce par pièce.',
    highlights: ['Esthétique 100 % invisible', 'Ultra-silencieux dans les chambres', 'Régulation Airzone pièce par pièce'],
  },
  {
    id: 'multi-split',
    label: 'Multi-Split Mural Réversible (2 à 5 pièces)',
    tag: 'Idéal Rénovation',
    tagColor: '#1E40AF',
    tagBg: '#EFF6FF',
    image: '/images/multi-split.png',
    desc: 'Un seul groupe extérieur alimente plusieurs unités murales (salon + chambres), chacune pilotée indépendamment.',
    highlights: ['1 seul moteur extérieur', 'Réglage individuel par pièce', 'Chauffage économique + Froid été'],
  },
  {
    id: 'mono-split',
    label: 'Mono-Split Mural Réversible (1 pièce)',
    tag: 'Pose rapide & efficace',
    tagColor: '#0369A1',
    tagBg: '#F0F9FF',
    image: '/images/real-split-mural-daikin.jpg',
    desc: 'Solution idéale pour climatiser et chauffer rapidement votre pièce de vie principale, une suite parentale ou un bureau.',
    highlights: ['Excellent rapport performance/budget', 'Installation propre en 1 journée', 'Daikin, Mitsubishi, Atlantic, Toshiba'],
  },
  {
    id: 'console',
    label: 'Console Basse Double Flux (posée au sol)',
    tag: 'Remplacement radiateur',
    tagColor: '#9A3412',
    tagBg: '#FFF7ED',
    image: '/images/console-ac.png',
    desc: 'Installée en bas de mur comme un radiateur classique : parfaite sous une fenêtre, en combles aménagés ou rénovation.',
    highlights: ['Effet plancher chauffant l’hiver', 'Zéro encombrement en hauteur', 'Accès filtres ultra-facile'],
  },
  {
    id: 'cassette-drv',
    label: 'Cassette Plafonnière 4 Voies / DRV Pro',
    tag: 'Commerces & Bureaux',
    tagColor: '#4338CA',
    tagBg: '#EEF2FF',
    image: '/images/cassette-ac.png',
    desc: 'Encastrée dans les dalles de faux-plafond pour une diffusion homogène à 360° dans vos bureaux, commerces ou locaux pros.',
    highlights: ['Soufflage 4 directions sans courant d’air', 'Puissance adaptée aux grands volumes', 'TVA & facturation professionnelle'],
  },
  {
    id: 'conseil',
    label: 'Je souhaite être conseillé sur place',
    tag: 'Étude sur mesure',
    tagColor: '#334155',
    tagBg: '#F1F5F9',
    image: '/images/hero-installation-real.png',
    desc: 'Vous hésitez entre Gainable et Multi-Split ? Nous inspectons vos combles, murs et tableau électrique pour vous guider.',
    highlights: ['Inspection technique complète', 'Comparatif chiffré clair', 'Zéro engagement'],
  },
];

const POSTAL_HINTS_BY_CITY: Record<string, string> = {
  Miramas: '13140',
  'Salon-de-Provence': '13300',
  Istres: '13800',
  'Saint-Chamas': '13250',
  Grans: '13450',
  Martigues: '13500',
  'Aix-en-Provence': '13100',
  Marseille: '13008',
  Arles: '13200',
  Vitrolles: '13127',
  Marignane: '13700',
  'Fos-sur-Mer': '13270',
  'Port-de-Bouc': '13110',
  Pélissanne: '13330',
  'Lançon-de-Provence': '13680',
  Lambesc: '13410',
  'Saint-Martin-de-Crau': '13310',
  'Saint-Rémy-de-Provence': '13210',
  'Carry-le-Rouet': '13620',
  'Sausset-les-Pins': '13960',
  Gardanne: '13120',
  'Bouc-Bel-Air': '13320',
  Rognac: '13340',
  "Berre-l'Étang": '13130',
  Velaux: '13880',
  Éguilles: '13510',
  Ventabren: '13122',
  Mallemort: '13370',
  Eyguières: '13430',
};

const TIME_SLOTS = ['08:00 - 10:00', '10:00 - 12:00', '14:00 - 16:00', '16:00 - 18:00'];

export default function DevisInstallationWizard() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [propertyType, setPropertyType] = useState<'maison' | 'appartement' | 'societe'>('maison');
  const [occupancyStatus, setOccupancyStatus] = useState<'Propriétaire' | 'Locataire (avec accord)' | 'Professionnel'>('Propriétaire');
  const [projectContext, setProjectContext] = useState<'Rénovation / Équipement' | 'Construction neuve' | 'Remplacement ancien système'>('Rénovation / Équipement');

  const [surfaceId, setSurfaceId] = useState<string>('80-120');
  const [roomsCount, setRoomsCount] = useState<string>('4 pièces (salon + 3 ch.)');

  const [systemType, setSystemType] = useState<SystemOption['id']>('gainable');

  const [currentMonth, setCurrentMonth] = useState<Date>(() => new Date());
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [slotsAvailability, setSlotsAvailability] = useState<
    Array<{ id: string; label: string; available: boolean; reason: string | null }>
  >([]);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    email: '',
    ville: 'Miramas',
    codePostal: '13140',
    adresse: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    dateFr: string;
    timeSlot: string;
    city: string;
    composition: string;
  } | null>(null);

  useEffect(() => {
    trackFunnelStep({ stepNumber: 2, stepName: 'view_service', serviceId: 'devis', valueEur: 0 });
  }, []);

  // Interrogation en direct de Google Calendar dès qu'une date est sélectionnée
  useEffect(() => {
    if (!selectedDate) {
      setSlotsAvailability([]);
      return;
    }
    let cancelled = false;
    setLoadingSlots(true);
    setSelectedTimeSlot('');

    fetch(`/api/availability?date=${selectedDate}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.slots)) {
          setSlotsAvailability(data.slots);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSlotsAvailability(
            TIME_SLOTS.map((s) => ({ id: s.split(' ')[0], label: s, available: true, reason: null }))
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  const selectedProperty = PROPERTY_OPTIONS.find((p) => p.id === propertyType) || PROPERTY_OPTIONS[0];
  const selectedSurface = SURFACE_OPTIONS.find((s) => s.id === surfaceId) || SURFACE_OPTIONS[2];
  const selectedSystem = SYSTEM_OPTIONS.find((s) => s.id === systemType) || SYSTEM_OPTIONS[0];

  // Calcul du calendrier mensuel (fermé dimanche, réservation dès demain, jusqu'à +3 mois)
  const today = new Date();
  const isCurrentMonth =
    currentMonth.getFullYear() === today.getFullYear() && currentMonth.getMonth() === today.getMonth();
  const maxMonth = new Date(today.getFullYear(), today.getMonth() + 3, 1);
  const isMaxMonth = currentMonth >= maxMonth;

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = (new Date(year, month, 1).getDay() + 6) % 7; // 0 = Lun
  const todayStr = today.toISOString().split('T')[0];

  const daysInMonth = [];
  for (let d = 1; d <= totalDaysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isSunday = dateObj.getDay() === 0;
    const isPastOrToday = dateStr <= todayStr;
    daysInMonth.push({
      dayNumber: d,
      dateStr,
      disabled: isSunday || isPastOrToday,
    });
  }

  const goToStep = (next: 1 | 2 | 3 | 4 | 5) => {
    setErrorMsg(null);
    if (next === 2) {
      trackFunnelStep({ stepNumber: 2, stepName: 'devis_step_property', serviceId: 'devis', valueEur: 0 });
    }
    if (next === 3) {
      trackFunnelStep({ stepNumber: 3, stepName: 'devis_step_surface', serviceId: 'devis', valueEur: 0 });
      trackFunnelStep({ stepNumber: 3, stepName: 'begin_booking', serviceId: 'devis', valueEur: 0 });
    }
    if (next === 4) {
      trackFunnelStep({ stepNumber: 3, stepName: 'devis_step_system', serviceId: 'devis', valueEur: 0 });
    }
    if (next === 5) {
      trackFunnelStep({ stepNumber: 4, stepName: 'select_slot', serviceId: 'devis', valueEur: 0 });
    }
    setStep(next);
  };

  const handleCityChange = (newCity: string) => {
    const suggestedCp = POSTAL_HINTS_BY_CITY[newCity] || formData.codePostal;
    setFormData((prev) => ({
      ...prev,
      ville: newCity,
      codePostal: POSTAL_HINTS_BY_CITY[newCity] ? suggestedCp : prev.codePostal,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!selectedDate || !selectedTimeSlot) {
      setErrorMsg('Veuillez choisir une date et un créneau disponible.');
      setStep(4);
      return;
    }

    setSubmitting(true);
    try {
      const attribution = captureAndGetAttribution();
      const res = await fetch('/api/devis-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyType: selectedProperty.id,
          propertyLabel: selectedProperty.label,
          occupancyStatus,
          projectContext,
          surfaceLabel: selectedSurface.label,
          roomsCount,
          systemType: selectedSystem.id,
          systemLabel: selectedSystem.label,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          client: formData,
          attribution,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || 'Veuillez vérifier vos informations.');
        setSubmitting(false);
        return;
      }

      const dateFr = new Date(`${selectedDate}T12:00:00Z`).toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

      const txId = `devis_${selectedDate}_${selectedTimeSlot.replace(/\s+/g, '')}_${formData.telephone.replace(/\D/g, '').slice(-6)}`;
      trackFunnelStep({
        stepNumber: 7,
        stepName: 'devis_rdv_confirmed',
        serviceId: 'devis',
        valueEur: 0,
        transactionId: txId,
      });
      setConfirmedBooking({
        dateFr,
        timeSlot: selectedTimeSlot,
        city: json.summary?.city || formData.ville,
        composition: json.summary?.composition || `${selectedProperty.label} • ${selectedSurface.label} • ${selectedSystem.label}`,
      });
    } catch {
      setErrorMsg('Erreur réseau temporaire. Vous pouvez réessayer ou appeler le 04 13 41 49 01.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedBooking) {
    return (
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '1.35rem',
          border: '2px solid #6EE7B7',
          boxShadow: '0 20px 45px -15px rgba(15, 23, 42, 0.1)',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          maxWidth: '820px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#ECFDF5',
            color: '#059669',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 1rem',
          }}
        >
          <CheckCircle2 size={36} />
        </div>

        <h3 style={{ fontSize: 'clamp(1.35rem, 3.8vw, 1.8rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.5rem' }}>
          Votre créneau d&apos;étude &amp; dimensionnement est réservé !
        </h3>
        <p style={{ fontSize: '0.96rem', color: '#475569', maxWidth: '600px', margin: '0 auto 1.5rem', lineHeight: 1.55 }}>
          Un email récapitulatif vient de vous être envoyé. <strong>Maroan Gharib (Air G Énergie)</strong> a reçu votre configuration et votre créneau a été bloqué dans notre planning.
        </p>

        <div
          style={{
            background: '#F8FAFC',
            border: '1px solid #CBD5E1',
            borderRadius: '1rem',
            padding: '1.25rem',
            textAlign: 'left',
            maxWidth: '580px',
            margin: '0 auto 1.5rem',
            fontSize: '0.9rem',
            color: '#0F172A',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.55rem',
          }}
        >
          <div>
            <strong>📅 Date retenue :</strong> {confirmedBooking.dateFr}
          </div>
          <div>
            <strong>⏰ Plage d&apos;arrivée :</strong> {confirmedBooking.timeSlot} <em>(visite technique ~45 min — Gratuit)</em>
          </div>
          <div>
            <strong>📍 Commune :</strong> {formData.codePostal} {confirmedBooking.city}
          </div>
          <div>
            <strong>❄️ Votre projet :</strong> {confirmedBooking.composition}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <GainableVerifiedBadge compact />
          <a
            href="tel:0413414901"
            style={{
              padding: '0.7rem 1.25rem',
              borderRadius: '0.75rem',
              background: '#0091DA',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.9rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            <Phone size={16} /> Une question ? 04 13 41 49 01
          </a>
        </div>
      </div>
    );
  }

  const stepsMeta = [
    { n: 1 as const, title: 'Type de lieu' },
    { n: 2 as const, title: 'Surface' },
    { n: 3 as const, title: 'Climatisation' },
    { n: 4 as const, title: 'Calendrier' },
    { n: 5 as const, title: 'Validation' },
  ];

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: '1.35rem',
        border: '1.5px solid #CBD5E1',
        boxShadow: '0 22px 50px -16px rgba(15, 23, 42, 0.12)',
        overflow: 'hidden',
        maxWidth: '980px',
        margin: '0 auto',
      }}
    >
      {/* Barre de progression interactive 5 étapes */}
      <div
        style={{
          background: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          padding: '0.95rem 1.25rem',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '0.4rem',
          }}
        >
          {stepsMeta.map((s) => {
            const isDone = step > s.n;
            const isCurrent = step === s.n;
            const canClick = s.n < step;
            return (
              <button
                key={s.n}
                type="button"
                disabled={!canClick}
                onClick={() => canClick && goToStep(s.n)}
                style={{
                  background: isCurrent ? '#0091DA' : isDone ? '#ECFDF5' : '#FFFFFF',
                  color: isCurrent ? '#FFFFFF' : isDone ? '#065F46' : '#64748B',
                  border: isCurrent
                    ? '1.5px solid #0091DA'
                    : isDone
                      ? '1px solid #A7F3D0'
                      : '1px solid #E2E8F0',
                  borderRadius: '0.65rem',
                  padding: '0.5rem 0.35rem',
                  fontSize: 'clamp(0.7rem, 2vw, 0.8rem)',
                  fontWeight: 800,
                  cursor: canClick ? 'pointer' : 'default',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.3rem',
                  transition: 'all 0.18s ease',
                }}
              >
                <span>{isDone ? '✓' : `${s.n}.`}</span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.title}</span>
              </button>
            );
          })}
        </div>

        {/* Bandeau récapitulatif dynamique du projet en temps réel */}
        <div
          style={{
            marginTop: '0.7rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontSize: '0.79rem',
            color: '#334155',
          }}
        >
          <div>
            <strong>Votre configuration :</strong> {selectedProperty.label} • {selectedSurface.label} •{' '}
            <span style={{ color: '#006BA6', fontWeight: 700 }}>{selectedSystem.label}</span>
          </div>
          <span
            style={{
              background: '#ECFDF5',
              color: '#065F46',
              border: '1px solid #A7F3D0',
              padding: '0.18rem 0.6rem',
              borderRadius: '999px',
              fontWeight: 800,
              fontSize: '0.73rem',
            }}
          >
            Visite &amp; Devis Gratuit (0 €)
          </span>
        </div>
      </div>

      {/* Corps du configurateur */}
      <div style={{ padding: 'clamp(1.2rem, 3.5vw, 2rem)' }}>
        {errorMsg && (
          <div
            style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              color: '#991B1B',
              padding: '0.85rem 1rem',
              borderRadius: '0.75rem',
              marginBottom: '1.15rem',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            ⚠️ {errorMsg}
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            ÉTAPE 1 : TYPE DE BIEN (MAISON / APPARTEMENT / SOCIÉTÉ)
           ═══════════════════════════════════════════════════════════════ */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: 'clamp(1.18rem, 3.5vw, 1.45rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem' }}>
              1. Quel type de lieu souhaitez-vous climatiser / chauffer ?
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0 0 1.25rem' }}>
              Sélectionnez votre configuration pour adapter notre étude de dimensionnement sur place.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '0.95rem',
                marginBottom: '1.35rem',
              }}
            >
              {PROPERTY_OPTIONS.map((opt) => {
                const active = propertyType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setPropertyType(opt.id);
                      if (opt.id === 'societe') setOccupancyStatus('Professionnel');
                      else if (occupancyStatus === 'Professionnel') setOccupancyStatus('Propriétaire');
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '1.2rem',
                      borderRadius: '1rem',
                      border: active ? '2.5px solid #0091DA' : '1.5px solid #E2E8F0',
                      background: active ? '#F0F9FF' : '#FFFFFF',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                      position: 'relative',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem' }}>
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '0.8rem',
                          background: active ? '#0091DA' : '#F1F5F9',
                          color: active ? '#FFFFFF' : '#0091DA',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        {opt.icon}
                      </div>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '999px',
                          background: active ? '#0091DA' : '#F1F5F9',
                          color: active ? '#FFFFFF' : '#475569',
                        }}
                      >
                        {opt.badge}
                      </span>
                    </div>
                    <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem' }}>
                      {opt.label}
                    </div>
                    <div style={{ fontSize: '0.81rem', color: '#475569', lineHeight: 1.4 }}>{opt.subtitle}</div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1rem',
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '0.9rem',
                padding: '1rem',
                marginBottom: '1.35rem',
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.45rem' }}>
                  Votre statut sur ce lieu :
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {(['Propriétaire', 'Professionnel', 'Locataire (avec accord)'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOccupancyStatus(st)}
                      style={{
                        padding: '0.42rem 0.75rem',
                        borderRadius: '0.55rem',
                        border: occupancyStatus === st ? '1.5px solid #0091DA' : '1px solid #CBD5E1',
                        background: occupancyStatus === st ? '#0091DA' : '#FFFFFF',
                        color: occupancyStatus === st ? '#FFFFFF' : '#334155',
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                      }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.45rem' }}>
                  Contexte du projet :
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {(['Rénovation / Équipement', 'Construction neuve', 'Remplacement ancien système'] as const).map((ctx) => (
                    <button
                      key={ctx}
                      type="button"
                      onClick={() => setProjectContext(ctx)}
                      style={{
                        padding: '0.42rem 0.75rem',
                        borderRadius: '0.55rem',
                        border: projectContext === ctx ? '1.5px solid #0091DA' : '1px solid #CBD5E1',
                        background: projectContext === ctx ? '#0091DA' : '#FFFFFF',
                        color: projectContext === ctx ? '#FFFFFF' : '#334155',
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                      }}
                    >
                      {ctx}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => goToStep(2)}
                style={{
                  padding: '0.8rem 1.6rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  background: 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                Continuer : Surface &amp; Pièces <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            ÉTAPE 2 : SURFACE & NOMBRE DE PIÈCES
           ═══════════════════════════════════════════════════════════════ */}
        {step === 2 && (
          <div>
            <h3 style={{ fontSize: 'clamp(1.18rem, 3.5vw, 1.45rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem' }}>
              2. Quelle est la surface approximative à climatiser / chauffer ?
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0 0 1.2rem' }}>
              Cela nous permet de pré-estimer la puissance frigorifique avant le bilan thermique précis au laser sur place.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '0.8rem',
                marginBottom: '1.25rem',
              }}
            >
              {SURFACE_OPTIONS.map((s) => {
                const active = surfaceId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSurfaceId(s.id)}
                    style={{
                      textAlign: 'left',
                      padding: '1rem',
                      borderRadius: '0.9rem',
                      border: active ? '2.5px solid #0091DA' : '1.5px solid #E2E8F0',
                      background: active ? '#F0F9FF' : '#FFFFFF',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0091DA', marginBottom: '0.35rem' }}>
                      <Ruler size={17} />
                      <span style={{ fontSize: '0.72rem', fontWeight: 800 }}>~{s.kwHint}</span>
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.2rem' }}>
                      {s.label}
                    </div>
                    <div style={{ fontSize: '0.77rem', color: '#64748B' }}>{s.detail}</div>
                  </button>
                );
              })}
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', marginBottom: '0.5rem' }}>
                Combien d&apos;espaces ou de pièces souhaitez-vous équiper ?
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {ROOM_COUNTS.map((rc) => {
                  const active = roomsCount === rc;
                  return (
                    <button
                      key={rc}
                      type="button"
                      onClick={() => setRoomsCount(rc)}
                      style={{
                        padding: '0.55rem 0.9rem',
                        borderRadius: '0.6rem',
                        border: active ? '2px solid #0091DA' : '1px solid #CBD5E1',
                        background: active ? '#0091DA' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#0F172A',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                      }}
                    >
                      {rc}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                background: '#EFF6FF',
                border: '1px solid #BFDBFE',
                borderRadius: '0.85rem',
                padding: '0.9rem 1.1rem',
                marginBottom: '1.35rem',
                fontSize: '0.84rem',
                color: '#1E3A8A',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
              }}
            >
              <Sparkles size={20} color="#0091DA" style={{ flexShrink: 0 }} />
              <div>
                <strong>Pré-indication puissance thermique : {selectedSurface.kwHint}</strong> — Lors du rendez-vous, nous vérifions la hauteur sous plafond, l&apos;isolation, l&apos;exposition plein sud et le passage des liaisons pour dimensionner l&apos;appareil au watt près.
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => goToStep(1)}
                style={{
                  padding: '0.75rem 1.2rem',
                  borderRadius: '0.7rem',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: '#334155',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <ChevronLeft size={17} /> Retour
              </button>

              <button
                type="button"
                onClick={() => goToStep(3)}
                style={{
                  padding: '0.8rem 1.6rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  background: 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                Continuer : Choisir le type de clim <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            ÉTAPE 3 : CHOIX VISUEL DU TYPE DE CLIMATISATION (PHOTOS RÉELLES)
           ═══════════════════════════════════════════════════════════════ */}
        {step === 3 && (
          <div>
            <h3 style={{ fontSize: 'clamp(1.18rem, 3.5vw, 1.45rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem' }}>
              3. Quel système de climatisation réversible vous intéresse ?
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0 0 1.2rem' }}>
              Cliquez sur le système souhaité (ou choisissez « Être conseillé sur place » si vous hésitez).
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(275px, 1fr))',
                gap: '1rem',
                marginBottom: '1.4rem',
              }}
            >
              {SYSTEM_OPTIONS.map((sys) => {
                const active = systemType === sys.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setSystemType(sys.id)}
                    style={{
                      textAlign: 'left',
                      padding: 0,
                      borderRadius: '1rem',
                      border: active ? '2.5px solid #0091DA' : '1.5px solid #E2E8F0',
                      background: active ? '#F0F9FF' : '#FFFFFF',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      boxShadow: active ? '0 10px 24px -8px rgba(0, 145, 218, 0.28)' : 'none',
                      transition: 'all 0.18s ease',
                    }}
                  >
                    <div style={{ position: 'relative', width: '100%', height: '165px', background: '#E2E8F0' }}>
                      <Image
                        src={sys.image}
                        alt={sys.label}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        style={{ objectFit: 'cover' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '10px',
                          left: '10px',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '999px',
                          background: sys.tagBg,
                          color: sys.tagColor,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          boxShadow: '0 2px 8px rgba(15,23,42,0.12)',
                        }}
                      >
                        {sys.tag}
                      </span>
                      {active && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            background: '#0091DA',
                            color: '#FFFFFF',
                            display: 'grid',
                            placeItems: 'center',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                          }}
                        >
                          <Check size={16} />
                        </span>
                      )}
                    </div>

                    <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', flex: 1 }}>
                      <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.3 }}>
                        {sys.label}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.45 }}>{sys.desc}</div>
                      <div style={{ marginTop: 'auto', paddingTop: '0.45rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        {sys.highlights.map((h) => (
                          <div key={h} style={{ fontSize: '0.76rem', fontWeight: 700, color: '#065F46', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <Check size={13} color="#059669" /> {h}
                          </div>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => goToStep(2)}
                style={{
                  padding: '0.75rem 1.2rem',
                  borderRadius: '0.7rem',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: '#334155',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <ChevronLeft size={17} /> Retour
              </button>

              <button
                type="button"
                onClick={() => goToStep(4)}
                style={{
                  padding: '0.8rem 1.6rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                Voir les créneaux disponibles <CalendarIcon size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            ÉTAPE 4 : CALENDRIER GOOGLE CALENDAR EN TEMPS RÉEL
           ═══════════════════════════════════════════════════════════════ */}
        {step === 4 && (
          <div>
            <h3 style={{ fontSize: 'clamp(1.18rem, 3.5vw, 1.45rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem' }}>
              4. Choisissez votre jour &amp; créneau de visite (Agenda en direct)
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0 0 1.2rem' }}>
              Visite technique &amp; dimensionnement gratuit sur place (~45 min) du lundi au samedi.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.35rem',
              }}
            >
              {/* Grille Calendrier Mensuel */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <button
                    type="button"
                    disabled={isCurrentMonth}
                    onClick={() => !isCurrentMonth && setCurrentMonth(new Date(year, month - 1, 1))}
                    style={{
                      padding: '0.35rem 0.6rem',
                      borderRadius: '0.5rem',
                      border: '1px solid #CBD5E1',
                      background: isCurrentMonth ? '#F1F5F9' : '#FFFFFF',
                      cursor: isCurrentMonth ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0F172A', textTransform: 'capitalize' }}>
                    {currentMonth.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                  </div>
                  <button
                    type="button"
                    disabled={isMaxMonth}
                    onClick={() => !isMaxMonth && setCurrentMonth(new Date(year, month + 1, 1))}
                    style={{
                      padding: '0.35rem 0.6rem',
                      borderRadius: '0.5rem',
                      border: '1px solid #CBD5E1',
                      background: isMaxMonth ? '#F1F5F9' : '#FFFFFF',
                      cursor: isMaxMonth ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.3rem', textAlign: 'center', fontSize: '0.73rem', fontWeight: 800, color: '#64748B', marginBottom: '0.4rem' }}>
                  {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.3rem' }}>
                  {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                    <div key={`empty-${idx}`} />
                  ))}
                  {daysInMonth.map((day) => {
                    const isSelected = selectedDate === day.dateStr;
                    return (
                      <button
                        key={day.dateStr}
                        type="button"
                        disabled={day.disabled}
                        onClick={() => setSelectedDate(day.dateStr)}
                        style={{
                          padding: '0.55rem 0',
                          borderRadius: '0.55rem',
                          border: isSelected ? '2px solid #0091DA' : '1px solid transparent',
                          background: isSelected ? '#0091DA' : day.disabled ? 'transparent' : '#FFFFFF',
                          color: isSelected ? '#FFFFFF' : day.disabled ? '#CBD5E1' : '#0F172A',
                          fontWeight: isSelected ? 800 : 600,
                          fontSize: '0.84rem',
                          cursor: day.disabled ? 'not-allowed' : 'pointer',
                        }}
                      >
                        {day.dayNumber}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Créneaux horaires disponibles ce jour-là */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {!selectedDate ? (
                  <div style={{ textAlign: 'center', color: '#64748B', fontSize: '0.88rem', padding: '1.5rem 0.5rem' }}>
                    <CalendarIcon size={28} color="#0091DA" style={{ margin: '0 auto 0.5rem' }} />
                    <div>Cliquez d&apos;abord sur une date dans le calendrier pour voir nos créneaux disponibles en direct.</div>
                  </div>
                ) : loadingSlots ? (
                  <div style={{ textAlign: 'center', color: '#0091DA', fontSize: '0.88rem', fontWeight: 700, padding: '1.5rem 0.5rem' }}>
                    <Loader2 size={26} style={{ margin: '0 auto 0.5rem', animation: 'spin 1s linear infinite' }} />
                    <div>Vérification en direct du planning Air G Énergie...</div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0F172A', marginBottom: '0.75rem' }}>
                      Créneaux du{' '}
                      {new Date(`${selectedDate}T12:00:00Z`).toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                      })}{' '}
                      :
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                      {slotsAvailability.map((slot) => {
                        const active = selectedTimeSlot === slot.label;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => setSelectedTimeSlot(slot.label)}
                            style={{
                              padding: '0.8rem 0.65rem',
                              borderRadius: '0.7rem',
                              border: active
                                ? '2px solid #059669'
                                : slot.available
                                  ? '1.5px solid #CBD5E1'
                                  : '1px solid #E2E8F0',
                              background: active ? '#ECFDF5' : slot.available ? '#FFFFFF' : '#F1F5F9',
                              color: active ? '#065F46' : slot.available ? '#0F172A' : '#94A3B8',
                              fontWeight: 800,
                              fontSize: '0.85rem',
                              cursor: slot.available ? 'pointer' : 'not-allowed',
                              textDecoration: slot.available ? 'none' : 'line-through',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.35rem',
                            }}
                          >
                            <Clock size={15} />
                            {slot.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => goToStep(3)}
                style={{
                  padding: '0.75rem 1.2rem',
                  borderRadius: '0.7rem',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: '#334155',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <ChevronLeft size={17} /> Retour
              </button>

              <button
                type="button"
                disabled={!selectedDate || !selectedTimeSlot}
                onClick={() => goToStep(5)}
                style={{
                  padding: '0.8rem 1.6rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  background:
                    selectedDate && selectedTimeSlot
                      ? 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)'
                      : '#CBD5E1',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  cursor: selectedDate && selectedTimeSlot ? 'pointer' : 'not-allowed',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                Dernière étape : Vos coordonnées <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            ÉTAPE 5 : COORDONNÉES CLIENT (PORTABLE OU FIXE + VILLES ENTRETIEN 13)
           ═══════════════════════════════════════════════════════════════ */}
        {step === 5 && (
          <form onSubmit={handleSubmit}>
            <h3 style={{ fontSize: 'clamp(1.18rem, 3.5vw, 1.45rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem' }}>
              5. Où devons-nous intervenir pour votre étude &amp; dimensionnement ?
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0 0 1.2rem' }}>
              Créneau sélectionné :{' '}
              <strong style={{ color: '#059669' }}>
                {new Date(`${selectedDate}T12:00:00Z`).toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}{' '}
                ({selectedTimeSlot})
              </strong>
            </p>

            {/* Bandeau Réassurance Humaine avant saisie des coordonnées */}
            <div
              style={{
                background: '#ECFDF5',
                border: '1px solid #A7F3D0',
                borderRadius: '0.9rem',
                padding: '0.85rem 1rem',
                marginBottom: '1.15rem',
                fontSize: '0.82rem',
                color: '#064E3B',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.65rem',
              }}
            >
              <div style={{ flex: '1 1 320px', lineHeight: 1.45 }}>
                <strong>🤝 Zéro démarchage commercial :</strong> c&apos;est directement{' '}
                <strong>Maroan Gharib (artisan frigoriste certifié à Miramas)</strong> qui réalise votre étude sur place.
                Vos coordonnées restent 100 % confidentielles.
              </div>
              <a
                href="tel:0413414901"
                data-track="click-phone"
                style={{
                  background: '#FFFFFF',
                  color: '#065F46',
                  border: '1.5px solid #059669',
                  borderRadius: '0.6rem',
                  padding: '0.42rem 0.8rem',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  whiteSpace: 'nowrap',
                }}
              >
                <Phone size={14} /> Préférez appeler ? 04 13 41 49 01
              </a>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '0.95rem',
                marginBottom: '1rem',
              }}
            >
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.3rem' }}>
                  <User size={13} style={{ verticalAlign: 'middle' }} /> Nom &amp; Prénom (ou Société) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Jean Dupont"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  style={{ width: '100%', padding: '0.68rem 0.8rem', borderRadius: '0.6rem', border: '1.5px solid #CBD5E1', fontSize: '0.92rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.3rem' }}>
                  <Phone size={13} style={{ verticalAlign: 'middle' }} /> Téléphone portable ou fixe *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ex: 06 12 34 56 78 ou 04 90..."
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  style={{ width: '100%', padding: '0.68rem 0.8rem', borderRadius: '0.6rem', border: '1.5px solid #CBD5E1', fontSize: '0.92rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.3rem' }}>
                  <Mail size={13} style={{ verticalAlign: 'middle' }} /> Adresse Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="Ex: jean.dupont@email.fr"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{ width: '100%', padding: '0.68rem 0.8rem', borderRadius: '0.6rem', border: '1.5px solid #CBD5E1', fontSize: '0.92rem' }}
                />
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '0.95rem',
                marginBottom: '1rem',
              }}
            >
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.3rem' }}>
                  <MapPin size={13} style={{ verticalAlign: 'middle' }} /> Commune (Secteur Air G Énergie — 13) *
                </label>
                <select
                  value={formData.ville}
                  onChange={(e) => handleCityChange(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.68rem 0.8rem',
                    borderRadius: '0.6rem',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '0.92rem',
                    background: '#FFFFFF',
                    fontWeight: 700,
                  }}
                >
                  {BOOKING_CITIES_50KM.map((c) => (
                    <option key={c.slug} value={c.label}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.3rem' }}>
                  Code postal (13) *
                </label>
                <input
                  type="text"
                  required
                  pattern="13[0-9]{3}"
                  maxLength={5}
                  placeholder="Ex: 13140"
                  value={formData.codePostal}
                  onChange={(e) => setFormData({ ...formData, codePostal: e.target.value })}
                  style={{ width: '100%', padding: '0.68rem 0.8rem', borderRadius: '0.6rem', border: '1.5px solid #CBD5E1', fontSize: '0.92rem' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.3rem' }}>
                  Adresse complète du lieu à équiper *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: 12 chemin des Oliviers (numéro, rue, lotissement...)"
                  value={formData.adresse}
                  onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
                  style={{ width: '100%', padding: '0.68rem 0.8rem', borderRadius: '0.6rem', border: '1.5px solid #CBD5E1', fontSize: '0.92rem' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '0.3rem' }}>
                Précisions utiles (optionnel : combles accessibles, étage, marque souhaitée Daikin / Mitsubishi…)
              </label>
              <textarea
                rows={2}
                placeholder="Ex: Maison plain-pied avec combles accessibles, souhait d'un gainable silencieux..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                style={{ width: '100%', padding: '0.65rem 0.8rem', borderRadius: '0.6rem', border: '1.5px solid #CBD5E1', fontSize: '0.9rem', resize: 'vertical' }}
              />
            </div>

            {/* Bloc Réassurance (Avis Google cliquable + Badge Expert Vérifié Gainable.fr + Garantie Décennale) */}
            <div
              style={{
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '0.95rem',
                padding: '0.95rem 1.1rem',
                marginBottom: '1.35rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.85rem',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', fontSize: '0.81rem', color: '#334155' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 800, color: '#0F172A', flexWrap: 'wrap' }}>
                  <Star size={16} fill="#F59E0B" color="#F59E0B" />
                  <span>5,0/5 (+212 Avis Google vérifiés) • Déplacement &amp; Devis 100 % Gratuits</span>
                  <a
                    href="https://share.google/sLKMxADrGA36sYOhR"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="click-google-reviews"
                    style={{ color: '#0091DA', textDecoration: 'underline', fontWeight: 800, marginLeft: '0.25rem' }}
                  >
                    Lire les avis Google ↗
                  </a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#475569' }}>
                  <ShieldCheck size={15} color="#059669" />
                  <span>Frigoriste certifié (Attestation Capacité Fluides) &amp; Garantie Décennale</span>
                </div>
              </div>
              <GainableVerifiedBadge compact />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => goToStep(4)}
                style={{
                  padding: '0.75rem 1.2rem',
                  borderRadius: '0.7rem',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: '#334155',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <ChevronLeft size={17} /> Changer l&apos;horaire
              </button>

              <button
                type="submit"
                disabled={submitting}
                style={{
                  padding: '0.9rem 1.85rem',
                  borderRadius: '0.8rem',
                  border: 'none',
                  background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '1rem',
                  cursor: submitting ? 'wait' : 'pointer',
                  boxShadow: '0 10px 24px -6px rgba(5, 150, 105, 0.4)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                {submitting ? 'Confirmation en cours...' : '✅ Confirmer mon RDV de Dimensionnement (0 €)'}
              </button>
            </div>
          </form>
        )}

        {/* Pied de configurateur permanent : appel direct ou vérification Avis Google à chaque étape */}
        {step < 5 && (
          <div
            style={{
              marginTop: '1.35rem',
              paddingTop: '0.95rem',
              borderTop: '1px dashed #E2E8F0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.65rem',
              fontSize: '0.81rem',
              color: '#475569',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <ShieldCheck size={16} color="#059669" />
              <span>
                <strong>Étude 100 % gratuite &amp; sans engagement</strong> • Artisan local à Miramas (13) •{' '}
                <a
                  href="https://share.google/sLKMxADrGA36sYOhR"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="click-google-reviews"
                  style={{ color: '#006BA6', fontWeight: 800, textDecoration: 'underline' }}
                >
                  ⭐ Voir nos +212 avis Google (5,0/5) ↗
                </a>
              </span>
            </div>
            <a
              href="tel:0413414901"
              data-track="click-phone"
              style={{
                color: '#0F172A',
                background: '#F8FAFC',
                border: '1px solid #CBD5E1',
                borderRadius: '999px',
                padding: '0.35rem 0.85rem',
                fontWeight: 800,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <Phone size={14} color="#059669" /> Conseil direct : 04 13 41 49 01
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
