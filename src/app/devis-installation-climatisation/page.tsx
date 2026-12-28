import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import {
  Phone,
  ShieldCheck,
  Star,
  Ruler,
  CheckCircle2,
  MapPin,
  Sparkles,
  Award,
  Calendar,
  ExternalLink,
  HelpCircle,
  UserCheck,
} from 'lucide-react';
import DevisInstallationWizard from '@/components/booking/DevisInstallationWizard';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';
import GoogleReviewsCarousel from '@/components/ui/GoogleReviewsCarousel';
import { ADS_ENTRETIEN_CITIES_22 } from '@/lib/seo-data';
import { CANONICAL_DOMAIN, getSeoAlternates } from '@/lib/seo-url';

const GOOGLE_REVIEWS_OFFICIAL_URL = 'https://share.google/sLKMxADrGA36sYOhR';

const FAQ_ITEMS = [
  {
    q: 'La visite technique de dimensionnement et le devis sont-ils vraiment gratuits ?',
    a: 'Oui, 100 % gratuits et sans aucun engagement. Maroan Gharib (artisan frigoriste certifié basé à Miramas) se déplace personnellement chez vous pour calculer la puissance exacte en kW, inspecter les passages techniques (combles, faux-plafond, façade) et vous remettre un devis clair sous 24 à 48h.',
  },
  {
    q: 'Quelle différence entre une installation de climatisation gainable et un multi-split réversible ?',
    a: 'La climatisation gainable est dissimulée dans vos combles ou un faux-plafond : seules des grilles discrètes sont visibles et le système Airzone règle la température pièce par pièce dans un silence absolu. Le multi-split réversible utilise une unité murale design par pièce reliée à un seul groupe extérieur, idéal lorsqu’il n’y a pas de combles.',
  },
  {
    q: 'Quelles marques de climatisation réversible installez-vous et avec quelles garanties ?',
    a: 'Nous installons les références reconnues pour leur fiabilité et leur silence : Daikin, Mitsubishi Electric, Atlantic, Toshiba et les régulations Airzone. Chaque installation est couverte par notre Assurance Garantie Décennale, notre Attestation officielle de capacité fluides frigorigènes et la garantie constructeur.',
  },
  {
    q: 'Dans quelles villes des Bouches-du-Rhône intervenez-vous pour un devis climatisation ?',
    a: 'Nous intervenons exclusivement sur notre secteur de proximité autour de Miramas (13140) : Salon-de-Provence, Istres, Entressen, Saint-Chamas, Grans, Cornillon-Confoux, Pélissanne, Lançon-Provence, La Fare-les-Oliviers, Eyguières, Saint-Martin-de-Crau, Mouriès, Maussane-les-Alpilles, Aix-en-Provence, Éguilles, Venelles, Lambesc, Ventabren, Coudoux, Velaux et Cabriès.',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const alternates = await getSeoAlternates('/devis-installation-climatisation');
  const title =
    'Devis & Installation Climatisation Réversible & Gainable (13) | Étude Gratuite & RDV en Ligne';
  const description =
    'Installation de climatisation réversible et climatisation gainable dans les Bouches-du-Rhône (13). Configurez votre bien (Maison, Appartement, Société) et réservez en direct votre RDV gratuit de dimensionnement avec un Expert Vérifié Gainable.fr (plus de 200 avis Google 5★).';

  return {
    title,
    description,
    keywords: [
      'installation de climatisation réversible',
      'installation de climatisation gainable',
      'devis climatisation Bouches-du-Rhône',
      'installateur climatisation gainable 13',
      'pose climatisation réversible Miramas',
      'installation climatisation Salon-de-Provence',
      'installation climatisation Aix-en-Provence',
      'installation climatisation Istres',
      'installation climatisation Saint-Chamas',
      'climatisation gainable Airzone',
      'devis gratuit installation climatisation',
      'Air G Énergie',
    ],
    alternates,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: 'Air G Énergie',
      images: [
        {
          url: '/images/real-gainable-living-room.png',
          width: 1200,
          height: 800,
          alt: 'Installation de Climatisation Gainable & Réversible — Air G Énergie (13)',
        },
      ],
      locale: 'fr_FR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/real-gainable-living-room.png'],
    },
    other: {
      'geo.region': 'FR-13',
      'geo.placename': 'Miramas, Salon-de-Provence, Aix-en-Provence, Bouches-du-Rhône',
      'geo.position': '43.5825;5.0011',
      ICBM: '43.5825, 5.0011',
    },
  };
}

export default function DevisInstallationClimatisationPage() {
  const pageUrl = `${CANONICAL_DOMAIN}/devis-installation-climatisation`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil Air G Énergie',
            item: CANONICAL_DOMAIN,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Devis & Installation Climatisation Réversible & Gainable',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Étude, Dimensionnement & Installation de Climatisation Réversible et Gainable',
        serviceType: 'Installation de climatisation réversible, gainable Airzone et multi-split',
        url: pageUrl,
        image: `${CANONICAL_DOMAIN}/images/real-gainable-living-room.png`,
        description:
          "Visite technique gratuite sur place, bilan thermique pièce par pièce et devis d'installation de climatisation réversible (gainable invisible Airzone, multi-split, mono-split, console, cassette/DRV) dans les Bouches-du-Rhône (13).",
        provider: {
          '@id': `${CANONICAL_DOMAIN}/#organization`,
        },
        areaServed: ADS_ENTRETIEN_CITIES_22.map((c) => ({
          '@type': 'City',
          name: c.label,
        })),
        offers: {
          '@type': 'Offer',
          name: 'Visite technique, étude thermique & devis sur place',
          price: '0',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: pageUrl,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', paddingBottom: '5.5rem' }}>
      {/* DONNÉES STRUCTURÉES SCHEMA.ORG JSON-LD POUR L'INDEXATION SEO & EXTRAITS ENRICHIS GOOGLE */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* HERO COMPACT HAUTE CONVERSION + BADGE EXPERT VÉRIFIÉ GAINABLE.FR + AVIS GOOGLE + APPEL DIRECT */}
      <section
        style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #006BA6 58%, #0091DA 100%)',
          color: '#FFFFFF',
          padding: 'clamp(1.65rem, 3.8vw, 2.65rem) 0 3.85rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.35rem',
            }}
          >
            <div style={{ flex: '1 1 520px', minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                <span
                  style={{
                    background: 'rgba(16, 185, 129, 0.24)',
                    border: '1px solid rgba(110, 231, 183, 0.55)',
                    color: '#A7F3D0',
                    padding: '0.3rem 0.85rem',
                    borderRadius: '999px',
                    fontSize: '0.77rem',
                    fontWeight: 800,
                  }}
                >
                  ✓ Étude Thermique &amp; Devis sur Place 100 % Gratuits
                </span>
                <a
                  href={GOOGLE_REVIEWS_OFFICIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="click-google-reviews"
                  style={{
                    background: '#FFFFFF',
                    color: '#0F172A',
                    padding: '0.3rem 0.85rem',
                    borderRadius: '999px',
                    fontSize: '0.77rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.14)',
                  }}
                >
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <span>5,0/5 sur Google (plus de 200 avis vérifiés)</span>
                  <ExternalLink size={12} color="#0091DA" />
                </a>
              </div>

              <h1
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(1.55rem, 4.3vw, 2.45rem)',
                  fontWeight: 900,
                  lineHeight: 1.17,
                  margin: '0 0 0.75rem',
                }}
              >
                Installation de Climatisation Réversible &amp; Gainable : réservez votre Étude Gratuite en 1 minute
              </h1>
              <p
                style={{
                  fontSize: 'clamp(0.92rem, 2.3vw, 1.05rem)',
                  color: 'rgba(255, 255, 255, 0.94)',
                  lineHeight: 1.55,
                  margin: '0 0 1.15rem',
                  maxWidth: '720px',
                }}
              >
                Sélectionnez votre bien (<strong>Maison, Appartement ou Société</strong>), visualisez le système adapté (<strong>Climatisation Gainable invisible Airzone, Multi-Split, Mono-Split, Console ou Cassette</strong>) et bloquez directement votre créneau avec votre artisan frigoriste dans les <strong>Bouches-du-Rhône (13)</strong>.
              </p>

              {/* Double choix rassurant : appeler directement Maroan OU réserver en ligne + Badge Gainable.fr */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <GainableVerifiedBadge />
                <a
                  href="tel:0413414901"
                  data-track="click-phone"
                  style={{
                    padding: '0.78rem 1.3rem',
                    borderRadius: '0.85rem',
                    background: '#10B981',
                    border: '2px solid #A7F3D0',
                    color: '#FFFFFF',
                    fontWeight: 900,
                    fontSize: '0.94rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 10px 24px -6px rgba(16, 185, 129, 0.45)',
                  }}
                >
                  <Phone size={18} /> Appeler directement : 04 13 41 49 01
                </a>
              </div>

              <div
                style={{
                  marginTop: '0.85rem',
                  display: 'flex',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  fontSize: '0.8rem',
                  color: 'rgba(255,255,255,0.88)',
                  fontWeight: 600,
                }}
              >
                <span>✓ Artisan frigoriste terrain (aucun sous-traitant ni vendeur agressif)</span>
                <span>✓ Garantie Décennale &amp; Attestation Fluides</span>
                <span>✓ Devis détaillé sous 24–48h</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONFIGURATEUR ULTRA-INTERACTIF + CALENDRIER TEMPS RÉEL (REMONTÉ AU-DESSUS DE LA LIGNE DE FLOTTAISON) */}
      <section id="configurateur" style={{ marginTop: '-2.25rem', position: 'relative', zIndex: 2, padding: '0 0 2.25rem' }}>
        <div className="container">
          <DevisInstallationWizard />
        </div>
      </section>

      {/* ENCART RASSURANT : PRÉFÉREZ PARLER DE VIVE VOIX OU VÉRIFIER NOS AVIS GOOGLE AVANT DE RÉSERVER ? */}
      <section style={{ padding: '0 0 2.25rem' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 100%)',
              border: '1.5px solid #BAE6FD',
              borderRadius: '1.2rem',
              padding: '1.35rem 1.5rem',
              maxWidth: '980px',
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.15rem',
            }}
          >
            <div style={{ flex: '1 1 360px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 900, fontSize: '1.02rem', color: '#0F172A', marginBottom: '0.3rem' }}>
                <UserCheck size={20} color="#0091DA" />
                <span>Vous préférez échanger 2 minutes par téléphone avant de fixer un RDV ?</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#334155', lineHeight: 1.5 }}>
                Appelez directement notre ligne locale à <strong>Miramas (Lun–Sam, 8h–18h)</strong> pour poser vos questions techniques, ou consultez librement nos avis clients vérifiés sur Google.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
              <a
                href="tel:0413414901"
                data-track="click-phone"
                style={{
                  padding: '0.72rem 1.2rem',
                  borderRadius: '0.75rem',
                  background: '#059669',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Phone size={16} /> 04 13 41 49 01
              </a>

              <a
                href={GOOGLE_REVIEWS_OFFICIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track="click-google-reviews"
                style={{
                  padding: '0.72rem 1.15rem',
                  borderRadius: '0.75rem',
                  background: '#FFFFFF',
                  color: '#0F172A',
                  border: '1.5px solid #CBD5E1',
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Star size={15} fill="#F59E0B" color="#F59E0B" /> Voir la fiche Google (5,0/5) <ExternalLink size={14} color="#0091DA" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BANDEAU MARQUES PARTENAIRES & GARANTIES MÉTIER */}
      <section style={{ padding: '0.5rem 0 2.5rem' }}>
        <div className="container">
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '1.15rem',
              padding: '1.35rem 1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: '1 1 280px' }}>
              <Award size={28} color="#0091DA" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.45 }}>
                <strong style={{ color: '#0F172A', display: 'block' }}>Frigoriste Certifié Multimarques &amp; Garantie Décennale</strong>
                Attestation officielle de capacité fluides frigorigènes • Pose soignée, finitions propres &amp; mise en service incluse.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              {[
                { src: '/images/partners/daikin.png', alt: 'Installateur climatisation Daikin Bouches-du-Rhône' },
                { src: '/images/partners/mitsubishi.png', alt: 'Installateur climatisation Mitsubishi Electric 13' },
                { src: '/images/partners/atlantic.png', alt: 'Installateur climatisation gainable Atlantic 13' },
                { src: '/images/partners/toshiba.png', alt: 'Installateur climatisation réversible Toshiba 13' },
              ].map((brand) => (
                <div key={brand.alt} style={{ position: 'relative', width: '88px', height: '34px', opacity: 0.9 }}>
                  <Image src={brand.src} alt={brand.alt} fill sizes="90px" style={{ objectFit: 'contain' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHOTOS DE VRAIES RÉALISATIONS AIR G ÉNERGIE DANS LE 13 (POUR RASSURER VISUELLEMENT) */}
      <section style={{ padding: '0.5rem 0 2.75rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 1.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.3rem, 3.4vw, 1.85rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem' }}>
              Exemples de nos installations réelles dans les Bouches-du-Rhône
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#64748B', margin: 0 }}>
              Intégration esthétique, passage de gaines isolées dans les combles et finitions impeccables.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))',
              gap: '1rem',
            }}
          >
            {[
              {
                src: '/images/real-gainable-living-room.png',
                title: 'Climatisation Gainable Invisible',
                caption: 'Diffusion linéaire silencieuse & régulation Airzone pièce par pièce',
              },
              {
                src: '/images/real-gainable-ducts-attic.jpg',
                title: 'Réseau Gainable Isolé en Combles',
                caption: 'Pose propre et équilibrage aéraulique soigné par votre frigoriste',
              },
              {
                src: '/images/real-split-mural-daikin.jpg',
                title: 'Split Mural Réversible Design',
                caption: 'Chauffage économique l’hiver & rafraîchissement silencieux l’été',
              },
              {
                src: '/images/real-outdoor-units-daikin.jpg',
                title: 'Groupe Extérieur Discret & Silencieux',
                caption: 'Support anti-vibratile, liaisons frigorifiques protégées et étanches',
              },
            ].map((photo) => (
              <div
                key={photo.title}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '1.05rem',
                  overflow: 'hidden',
                  boxShadow: '0 4px 14px rgba(15,23,42,0.04)',
                }}
              >
                <div style={{ position: 'relative', width: '100%', height: '185px', background: '#E2E8F0' }}>
                  <Image
                    src={photo.src}
                    alt={`${photo.title} — Air G Énergie Bouches-du-Rhône`}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '0.9rem 1rem' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', marginBottom: '0.2rem' }}>
                    {photo.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B', lineHeight: 1.45 }}>{photo.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARROUSEL DES VRAIS AVIS GOOGLE 5★ POUR RASSURER */}
      <GoogleReviewsCarousel />

      {/* COMMENT SE DÉROULE VOTRE VISITE DE DIMENSIONNEMENT + FAQ SEO + ZONE D'INTERVENTION */}
      <section style={{ padding: '2.5rem 0 2rem' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2.25rem',
            }}
          >
            {[
              {
                icon: <Ruler size={22} color="#0091DA" />,
                title: '1. Bilan thermique pièce par pièce',
                text: 'Relevé précis des surfaces, volumes, hauteur sous plafond, vitrages et exposition plein sud pour dimensionner au watt près votre climatisation réversible.',
              },
              {
                icon: <Sparkles size={22} color="#059669" />,
                title: '2. Étude d’implantation discrète',
                text: 'Inspection des combles (pour une climatisation gainable Airzone invisible), du passage des liaisons frigorifiques et de l’emplacement extérieur le plus silencieux.',
              },
              {
                icon: <CheckCircle2 size={22} color="#006BA6" />,
                title: '3. Devis clair & détaillé sous 24–48h',
                text: 'Proposition chiffrée transparente avec références exactes des équipements (Daikin, Mitsubishi Electric, Atlantic, Toshiba, Airzone) et délai d’installation.',
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '1.1rem',
                  padding: '1.35rem',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '0.75rem',
                    background: '#F0F9FF',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: '0.8rem',
                  }}
                >
                  {card.icon}
                </div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.4rem' }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>{card.text}</p>
              </div>
            ))}
          </div>

          {/* FAQ SEO & RÉASSURANCE CLIENT */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '1.15rem',
              padding: '1.5rem',
              marginBottom: '2rem',
            }}
          >
            <h2
              style={{
                fontSize: '1.18rem',
                fontWeight: 800,
                color: '#0F172A',
                margin: '0 0 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <HelpCircle size={20} color="#0091DA" /> Questions fréquentes avant votre RDV Devis Climatisation
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
              {FAQ_ITEMS.map((faq) => (
                <div
                  key={faq.q}
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '0.85rem',
                    padding: '1rem 1.1rem',
                  }}
                >
                  <h3 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.4rem' }}>
                    {faq.q}
                  </h3>
                  <p style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Zone géographique strictement identique aux entretiens (BOOKING_CITIES_50KM) */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '1.15rem',
              padding: '1.5rem',
            }}
          >
            <h2
              style={{
                fontSize: '1.08rem',
                fontWeight: 800,
                color: '#0F172A',
                margin: '0 0 0.6rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <MapPin size={20} color="#0091DA" /> Secteur d&apos;installation Climatisation Réversible &amp; Gainable (Bouches-du-Rhône — 13)
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#475569', margin: '0 0 0.9rem', lineHeight: 1.55 }}>
              Basés à <strong>Miramas (13140)</strong>, nous assurons nos visites gratuites d&apos;étude, de dimensionnement et la pose de votre climatisation sur nos 22 communes sélectionnées (de Miramas jusqu&apos;à Cabriès) :
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {ADS_ENTRETIEN_CITIES_22.map((c) => (
                <span
                  key={c.slug}
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    color: '#334155',
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    padding: '0.22rem 0.6rem',
                    borderRadius: '999px',
                  }}
                >
                  {c.label}
                </span>
              ))}
            </div>
            <div
              style={{
                marginTop: '1rem',
                paddingTop: '0.9rem',
                borderTop: '1px solid #F1F5F9',
                fontSize: '0.78rem',
                color: '#64748B',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                flexWrap: 'wrap',
              }}
            >
              <ShieldCheck size={15} color="#059669" />
              <span>
                Air G Énergie SARL — SIREN 909 266 256 • 3 rue du Pourra, 13140 Miramas • Garantie Décennale &amp; Attestation de capacité fluides frigorigènes.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BARRE D'ACTION RAPIDE FIXE EN BAS D'ÉCRAN (IDÉALE SUR MOBILE : 1 CLIC APPEL OU 1 CLIC CALENDRIER) */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 9980,
          background: 'rgba(15, 23, 42, 0.95)',
          backdropFilter: 'blur(8px)',
          borderTop: '1px solid rgba(255,255,255,0.15)',
          padding: '0.6rem 0.85rem',
        }}
      >
        <div
          style={{
            maxWidth: '780px',
            margin: '0 auto',
            display: 'flex',
            gap: '0.6rem',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <a
            href="tel:0413414901"
            data-track="click-phone"
            style={{
              flex: 1,
              padding: '0.68rem 0.75rem',
              borderRadius: '0.65rem',
              background: '#10B981',
              color: '#FFFFFF',
              fontWeight: 900,
              fontSize: '0.84rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              whiteSpace: 'nowrap',
            }}
          >
            <Phone size={16} /> Appeler 04 13 41 49 01
          </a>
          <a
            href="#configurateur"
            style={{
              flex: 1,
              padding: '0.68rem 0.75rem',
              borderRadius: '0.65rem',
              background: '#0091DA',
              color: '#FFFFFF',
              fontWeight: 900,
              fontSize: '0.84rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              whiteSpace: 'nowrap',
            }}
          >
            <Calendar size={16} /> Choisir mon créneau (0 €)
          </a>
        </div>
      </div>
    </div>
  );
}
