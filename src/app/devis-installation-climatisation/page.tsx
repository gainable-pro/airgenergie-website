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
} from 'lucide-react';
import DevisInstallationWizard from '@/components/booking/DevisInstallationWizard';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';
import GoogleReviewsCarousel from '@/components/ui/GoogleReviewsCarousel';
import { BOOKING_CITIES_50KM } from '@/lib/seo-data';
import { getSeoAlternates } from '@/lib/seo-url';

export async function generateMetadata(): Promise<Metadata> {
  const alternates = await getSeoAlternates('/devis-installation-climatisation');
  const title = 'Étude, Dimensionnement & Devis Climatisation / Gainable (13) | RDV en Ligne';
  const description =
    'Configurez votre projet (Maison, Appartement, Société) et réservez en direct votre créneau gratuit de dimensionnement climatisation gainable ou split autour de Miramas, Salon, Aix, Istres, Martigues et Marseille.';

  return {
    title,
    description,
    alternates,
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
          alt: 'Installation Climatisation Gainable & Split — Air G Énergie (13)',
        },
      ],
      locale: 'fr_FR',
      type: 'website',
    },
  };
}

export default function DevisInstallationClimatisationPage() {
  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', paddingBottom: '4rem' }}>
      {/* HERO COMPACT HAUTE CONVERSION + BADGE EXPERT VÉRIFIÉ GAINABLE.FR + AVIS GOOGLE */}
      <section
        style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #006BA6 58%, #0091DA 100%)',
          color: '#FFFFFF',
          padding: 'clamp(1.75rem, 4vw, 2.75rem) 0 3.75rem',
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
              gap: '1.25rem',
            }}
          >
            <div style={{ flex: '1 1 480px', minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                <span
                  style={{
                    background: 'rgba(16, 185, 129, 0.22)',
                    border: '1px solid rgba(110, 231, 183, 0.5)',
                    color: '#A7F3D0',
                    padding: '0.28rem 0.8rem',
                    borderRadius: '999px',
                    fontSize: '0.77rem',
                    fontWeight: 800,
                  }}
                >
                  ✓ Visite Technique &amp; Dimensionnement 100 % Gratuit
                </span>
                <a
                  href="https://share.google/sLKMxADrGA36sYOhR"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'rgba(255, 255, 255, 0.14)',
                    color: '#FFFFFF',
                    padding: '0.28rem 0.8rem',
                    borderRadius: '999px',
                    fontSize: '0.77rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  <Star size={14} fill="#FBBF24" color="#FBBF24" /> 5,0/5 (+200 avis Google vérifiés)
                </a>
              </div>

              <h1
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(1.55rem, 4.4vw, 2.45rem)',
                  fontWeight: 900,
                  lineHeight: 1.18,
                  margin: '0 0 0.75rem',
                }}
              >
                Réservez votre Étude &amp; Dimensionnement Climatisation en 1 minute
              </h1>
              <p
                style={{
                  fontSize: 'clamp(0.92rem, 2.4vw, 1.06rem)',
                  color: 'rgba(255, 255, 255, 0.92)',
                  lineHeight: 1.55,
                  margin: '0 0 1.1rem',
                  maxWidth: '680px',
                }}
              >
                Configurez votre bien (<strong>Maison, Appartement ou Société</strong>), choisissez votre système (<strong>Gainable invisible Airzone, Multi-Split, Console ou Cassette</strong>) et bloquez directement votre créneau dans notre agenda dans les <strong>Bouches-du-Rhône (13)</strong>.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <GainableVerifiedBadge />
                <a
                  href="tel:0413414901"
                  style={{
                    padding: '0.75rem 1.25rem',
                    borderRadius: '0.85rem',
                    border: '2px solid rgba(255,255,255,0.8)',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Phone size={17} /> Conseil direct : 04 13 41 49 01
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONFIGURATEUR ULTRA-INTERACTIF + CALENDRIER TEMPS RÉEL (REMONTÉ AU-DESSUS DE LA LIGNE DE FLOTTAISON) */}
      <section id="configurateur" style={{ marginTop: '-2.2rem', position: 'relative', zIndex: 2, padding: '0 0 2.5rem' }}>
        <div className="container">
          <DevisInstallationWizard />
        </div>
      </section>

      {/* BANDEAU MARQUES PARTENAIRES & GARANTIES MÉTIER */}
      <section style={{ padding: '1.5rem 0 2.5rem' }}>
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
                Attestation officielle de capacité fluides frigorigènes • Pose soignée &amp; mise en service incluse.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              {[
                { src: '/images/partners/daikin.png', alt: 'Daikin' },
                { src: '/images/partners/mitsubishi.png', alt: 'Mitsubishi Electric' },
                { src: '/images/partners/atlantic.png', alt: 'Atlantic' },
                { src: '/images/partners/toshiba.png', alt: 'Toshiba' },
              ].map((brand) => (
                <div key={brand.alt} style={{ position: 'relative', width: '88px', height: '34px', opacity: 0.9 }}>
                  <Image src={brand.src} alt={brand.alt} fill sizes="90px" style={{ objectFit: 'contain' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CARROUSEL DES VRAIS AVIS GOOGLE 5★ POUR RASSURER */}
      <section style={{ padding: '1rem 0 3rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 1.75rem' }}>
            <span
              style={{
                background: '#ECFDF5',
                color: '#065F46',
                border: '1px solid #A7F3D0',
                padding: '0.3rem 0.85rem',
                borderRadius: '999px',
                fontSize: '0.78rem',
                fontWeight: 800,
                display: 'inline-block',
                marginBottom: '0.6rem',
              }}
            >
              ⭐ Note 5,0 / 5 sur Google — Clients vérifiés dans le 13
            </span>
            <h2 style={{ fontSize: 'clamp(1.35rem, 3.6vw, 1.95rem)', fontWeight: 800, color: '#0F172A', margin: '0 0 0.4rem' }}>
              Ce que disent nos clients sur nos installations Gainable &amp; Split
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#64748B', margin: 0 }}>
              Ponctualité, propreté irréprochable du chantier et dimensionnement thermique juste.
            </p>
          </div>

          <GoogleReviewsCarousel />
        </div>
      </section>

      {/* COMMENT SE DÉROULE VOTRE VISITE DE DIMENSIONNEMENT + ZONE D'INTERVENTION IDENTIQUE ENTRETIEN */}
      <section style={{ padding: '1rem 0 2rem' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2rem',
            }}
          >
            {[
              {
                icon: <Ruler size={22} color="#0091DA" />,
                title: '1. Bilan thermique pièce par pièce',
                text: 'Relevé précis des surfaces, volumes, hauteur sous plafond, isolation et exposition plein sud pour éviter tout sous- ou sur-dimensionnement.',
              },
              {
                icon: <Sparkles size={22} color="#059669" />,
                title: '2. Étude d’implantation discrète',
                text: 'Inspection des combles (pour un Gainable Airzone invisible), du cheminement frigorifique, de l’évacuation des condensats et du silence extérieur.',
              },
              {
                icon: <CheckCircle2 size={22} color="#006BA6" />,
                title: '3. Devis clair & détaillé sous 24–48h',
                text: 'Proposition chiffrée transparente avec référence exacte des équipements (Daikin, Mitsubishi, Atlantic, Airzone) et planning de pose.',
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

          {/* Zone géographique strictement identique aux entretiens (BOOKING_CITIES_50KM) */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '1.15rem',
              padding: '1.5rem',
            }}
          >
            <h3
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
              <MapPin size={20} color="#0091DA" /> Notre secteur d&apos;intervention dans les Bouches-du-Rhône (13)
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#475569', margin: '0 0 0.9rem', lineHeight: 1.55 }}>
              Basés à <strong>Miramas (13140)</strong>, nous assurons nos visites gratuites d&apos;étude et de dimensionnement sur l&apos;ensemble de notre secteur habituel :
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {BOOKING_CITIES_50KM.map((c) => (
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
    </div>
  );
}
