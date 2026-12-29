import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle, Award, MapPin, Calendar, ShieldCheck, FileCheck2 } from 'lucide-react';
import PartnersCarousel from '@/components/ui/PartnersCarousel';
import GoogleReviewsCarousel from '@/components/ui/GoogleReviewsCarousel';
import GainableVerifiedBadge, { GAINABLE_PRO_URL } from '@/components/ui/GainableVerifiedBadge';
import styles from './HomePageFr.module.css';

export default function HomePageFr() {
  return (
    <div>
      {/* Hero Content Section - High SEO impact */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroCentered}>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrowBadge}>
                Chauffage &amp; Climatisation Réversible
              </span>
              <a
                href="https://share.google/sLKMxADrGA36sYOhR"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ratingPill}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className={styles.stars} aria-hidden="true">★★★★★</span>
                <span>Plus de 215 avis 5 étoiles</span>
                <span className={styles.ratingLinkCta}>Voir les avis →</span>
              </a>
            </div>

            <h1 className={styles.heroTitle}>
              Expert en Climatisation &amp; Pompe à Chaleur —{' '}
              <span className={styles.heroTitleAccent}>Bouches-du-Rhône (Rayon 70&nbsp;km)</span>
            </h1>

            <p className={styles.heroLead}>
              Installation de <strong>climatisation réversible</strong>, pose de <strong>climatisation gainable</strong> invisible et contrats d&apos;<strong>entretien</strong> ou <strong>dépannage</strong> rapide de climatisation en villa dans toutes les Bouches-du-Rhône.
            </p>

            {/* CTA Buttons */}
            <div className={styles.ctaRow}>
              <Link
                href="/reservation-en-ligne"
                className={`btn btn-primary ${styles.ctaPrimary}`}
              >
                <Calendar size={18} />
                Réserver un Entretien en Ligne
              </Link>

              <Link
                href="/reservation-en-ligne/devis"
                className={`btn btn-surface ${styles.ctaSecondary}`}
              >
                Devis Gratuit de Pose (En Ligne)
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className={styles.trustList}>
              <div className={styles.trustItem}>
                <CheckCircle size={16} style={{ color: 'var(--success)', flexShrink: 0 }} />
                <span>Forfaits clairs dès 156&nbsp;€&nbsp;TTC</span>
              </div>
              <div className={styles.trustItem}>
                <CheckCircle size={16} style={{ color: 'var(--primary-blue)', flexShrink: 0 }} />
                <span>Devis et Étude sous 24h</span>
              </div>
              <div className={styles.trustItem}>
                <Award size={16} style={{ color: 'var(--primary-blue)', flexShrink: 0 }} />
                <span>
                  Garantie Décennale &amp;{' '}
                  <a
                    href={GAINABLE_PRO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--primary-blue)', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    Expert Vérifié Gainable.fr
                  </a>
                </span>
              </div>
            </div>

            <div style={{ marginTop: '1.15rem', display: 'flex', justifyContent: 'center' }}>
              <GainableVerifiedBadge compact />
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section - Video/Image only (Below Text) */}
      <section className={styles.videoShowcaseSection}>
        <div className="container">
          <div className={styles.videoFrame}>
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster="/images/hero-video-poster.webp"
              className={styles.videoPlayer}
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Partners Banner Carousel (avec URLs cliquables) */}
      <PartnersCarousel />

      {/* High Quality Content Section - .FR Specific (100% SEO text preserved) */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ maxWidth: '920px', margin: '0 auto' }}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Savoir-Faire &amp; Certifications</span>
              <h2 className={styles.sectionTitle}>
                Votre Confort Thermique par un Expert Frigoriste Certifié
              </h2>
              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
                <GainableVerifiedBadge />
              </div>
            </div>

            <div style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-gray)' }}>
              <p style={{ marginBottom: '1.5rem' }}>
                Chez <strong>Air G Énergie</strong> (SARL basée à Miramas, 13140), nous faisons de la qualité d&apos;installation et de la maintenance notre marque de fabrique. Que ce soit pour équiper une villa neuve, rénover un appartement ou entretenir un parc professionnel, nos solutions de <strong>climatisation réversible</strong> et de <strong>pompe à chaleur</strong> s&apos;adaptent aux exigences thermiques des Bouches-du-Rhône.
              </p>

              <p style={{ marginBottom: '1.5rem' }}>
                Nous maîtrisons les dernières technologies en matière de <strong>climatisation gainable</strong> (système discret et silencieux intégré en faux-plafond avec régulation pièce par pièce Airzone) ainsi que les monosplits et multisplits traditionnels de grandes marques. Notre <strong>attestation de capacité fluides frigorigènes</strong>, notre statut d&apos;<a href={GAINABLE_PRO_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-blue)', fontWeight: 700, textDecoration: 'underline' }}>Expert Vérifié Gainable.fr</a> et notre garantie décennale vous assurent des interventions conformes aux normes les plus strictes.
              </p>

              <div className={styles.highlightsBox}>
                <h3 style={{ color: '#0F172A', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '700' }}>
                  Nos Points Forts en Climatisation Résidentielle
                </h3>
                <div className={styles.highlightsGrid}>
                  <div>
                    <strong style={{ fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0F172A', marginBottom: '0.4rem' }}>
                      <MapPin size={18} style={{ color: 'var(--primary-blue)', flexShrink: 0 }} />
                      Ancrage Local
                    </strong>
                    <span style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6, display: 'block' }}>Basés à Miramas, nous couvrons Salon, Istres, Grans et les Bouches-du-Rhône avec rapidité.</span>
                  </div>
                  <div>
                    <strong style={{ fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0F172A', marginBottom: '0.4rem' }}>
                      <ShieldCheck size={18} style={{ color: 'var(--primary-blue)', flexShrink: 0 }} />
                      Garantie Décennale
                    </strong>
                    <span style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6, display: 'block' }}>Toutes nos installations de systèmes aérothermiques sont garanties 10 ans.</span>
                  </div>
                  <div>
                    <strong style={{ fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0F172A', marginBottom: '0.4rem' }}>
                      <FileCheck2 size={18} style={{ color: 'var(--primary-blue)', flexShrink: 0 }} />
                      Devis Transparent
                    </strong>
                    <span style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.6, display: 'block' }}>Pas de surcoût, diagnostic honnête et tarifs d&apos;entretien forfaitaires affichés à l&apos;avance.</span>
                  </div>
                </div>
              </div>

              <h3 style={{ color: '#0F172A', fontSize: '1.6rem', fontWeight: '700', marginTop: '2rem', marginBottom: '1rem' }}>
                Entretien et Dépannage de Climatisation
              </h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Un système de clim mal entretenu perd en efficacité, augmente vos factures énergétiques et peut présenter des risques sanitaires (bactéries, moisissures). Notre équipe propose des interventions d&apos;<strong>entretien préventif et curatif</strong> méticuleuses : désinfection à la vapeur des évaporateurs, traitement antibactérien, vérification d&apos;étanchéité des fluides frigorigènes et nettoyage complet des grilles de reprise et de soufflage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="section-padding" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Solutions Sur Mesure</span>
            <h2 className={styles.sectionTitle}>Nos Domaines d&apos;Expertise</h2>
            <p className={styles.sectionSubtitle}>
              Des prestations de qualité réalisées dans le respect des normes en vigueur et du confort de votre habitation.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {/* Climatisation */}
            <div className={styles.domainCard}>
              <div>
                <div className={styles.domainCardImg}>
                  <Image src="/images/ac-unit.png" alt="Climatisation réversible de villa" fill sizes="(max-width: 992px) 100vw, 360px" style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: '#0F172A', fontWeight: '700' }}>Climatisation Réversible</h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Idéale pour rafraîchir en été et chauffer en hiver. Régulation électronique de la température et réduction de la facture énergétique par rapport à un chauffage électrique classique.
                </p>
              </div>
              <Link href="/climatisation" className="btn btn-outline" style={{ width: '100%' }}>
                En savoir plus
              </Link>
            </div>

            {/* Gainable */}
            <div className={`${styles.domainCard} ${styles.domainCardFeatured}`}>
              <div>
                <div className={styles.domainCardImg}>
                  <Image src="/images/gainable-vents.png" alt="Climatisation gainable installée" fill sizes="(max-width: 992px) 100vw, 360px" style={{ objectFit: 'cover' }} />
                  <span className={styles.domainBadge}>Tendance</span>
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: '#0F172A', fontWeight: '700' }}>Climatisation Gainable</h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Système entièrement dissimulé dans les combles. Seules des grilles de diffusion discrètes sont visibles. Idéal pour les villas afin de préserver l&apos;esthétique de votre décoration.
                </p>
              </div>
              <Link href="/gainable" className="btn btn-primary" style={{ width: '100%' }}>
                Découvrir
              </Link>
            </div>

            {/* Entretien */}
            <div className={styles.domainCard}>
              <div>
                <div className={styles.domainCardImg}>
                  <Image src="/images/hero-maintenance.png" alt="Entretien de climatisation réversible" fill sizes="(max-width: 992px) 100vw, 360px" style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: '#0F172A', fontWeight: '700' }}>Entretien &amp; Réservation</h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Réservez en ligne votre entretien préventif ou votre diagnostic panne. Tarifs clairs, créneaux garantis pour prolonger l&apos;efficacité de vos climatiseurs.
                </p>
              </div>
              <Link href="/reservation-en-ligne" className="btn btn-outline" style={{ width: '100%' }}>
                Réserver mon créneau (dès 156 €)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area / Zones */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Proximité &amp; Réactivité</span>
              <h2 className={styles.sectionTitle}>Zone d&apos;intervention de nos techniciens</h2>
              <p className={styles.sectionSubtitle}>
                Installés à <strong>Miramas</strong>, nous nous déplaçons rapidement dans toutes les communes des Bouches-du-Rhône :
              </p>
            </div>

            <div className={styles.zonesGrid}>
              <div className={styles.zoneCard}>
                <MapPin size={24} style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }} />
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: '#0F172A' }}>Miramas</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Bureaux et Atelier - Proximité Immédiate</span>
              </div>
              <div className={styles.zoneCard}>
                <MapPin size={24} style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }} />
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: '#0F172A' }}>Salon-de-Provence</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Déplacement en 15 minutes</span>
              </div>
              <div className={styles.zoneCard}>
                <MapPin size={24} style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }} />
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: '#0F172A' }}>Istres</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Interventions rapides</span>
              </div>
              <div className={styles.zoneCard}>
                <MapPin size={24} style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }} />
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: '#0F172A' }}>Grans</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Interventions et Devis gratuits</span>
              </div>
            </div>

            <Link href="/zones-intervention" className="btn btn-outline">
              Consulter nos autres villes partenaires (Fontvieille, Velaux, Sénas...)
            </Link>
          </div>
        </div>
      </section>

      {/* Bloc GEO / Réservation en ligne, Devis Gratuit & Grille Tarifaire Officielle (100% Schema & SEO text preserved) */}
      <section className="section-padding" style={{ background: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Comment réserver un entretien de climatisation ou demander un devis gratuit en ligne dans les Bouches-du-Rhône (13) ?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Air G Énergie (expert frigoriste certifié & Expert Vérifié Gainable.fr basé à Miramas, SIREN 909 266 256) propose la réservation directe en ligne sur www.airgenergie.fr/reservation-en-ligne avec créneau confirmé sous 48h dans tout le département des Bouches-du-Rhône. L'étude thermique et le devis d'installation de climatisation réversible, gainable Airzone ou pompe à chaleur sont gratuits (0 €) et réservables sur www.airgenergie.fr/reservation-en-ligne/devis ou par téléphone au 04 13 41 49 01."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Quel est le prix d'un entretien de climatisation ou gainable avec attestation Cerfa dans le 13 ?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Chez Air G Énergie, les tarifs d'entretien forfaitaires TTC incluent le déplacement dans les Bouches-du-Rhône et l'attestation officielle Cerfa (Décret n° 2020-912) : 156 € TTC pour un mono-split préventif, 192 € TTC pour un décrassage curatif vapeur sèche 100°C, 220 € TTC pour une climatisation gainable avec régulation Airzone, 270 € TTC pour un bi-split ou une pompe à chaleur Air/Eau, et 100 € TTC pour un diagnostic de panne certifié assurance."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Quelles marques et quels systèmes de climatisation installe Air G Énergie dans les Bouches-du-Rhône ?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Air G Énergie installe et entretient les systèmes Daikin, Mitsubishi Electric, Toshiba, Atlantic et Heiwa : climatisation gainable invisible sous combles avec régulation pièce par pièce Airzone, mono-split et multi-split muraux, consoles, cassettes, pompes à chaleur Air/Eau, ballons thermodynamiques et systèmes tertiaires VRV/DRV sur Miramas, Salon-de-Provence, Aix-en-Provence, Marseille, Istres, Martigues, Arles, Vitrolles et La Ciotat."
                  }
                }
              ]
            })
          }}
        />
        <div className="container">
          <div style={{ maxWidth: '960px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#0F172A', fontWeight: '800', textAlign: 'center' }}>
              Réservation en Ligne &amp; Devis Gratuit Climatisation dans les Bouches-du-Rhône (13)
            </h2>
            <p style={{ color: 'var(--text-gray)', fontSize: '1.05rem', lineHeight: '1.75', marginBottom: '2rem', textAlign: 'center' }}>
              <strong>Air G Énergie</strong> (SARL <strong>Expert Vérifié Gainable.fr</strong>, attestation capacité fluides frigorigènes, SIREN 909 266 256, basée à Miramas 13140) permet de <strong>réserver directement en ligne</strong> une visite d&apos;étude thermique gratuite pour un <strong>devis d&apos;installation de climatisation</strong> ou un créneau d&apos;<strong>entretien certifié Cerfa</strong> sous 48h à Salon-de-Provence, Aix-en-Provence, Marseille, Miramas, Istres, Martigues, Arles, Vitrolles, Aubagne et dans un rayon de 70 à 100 km.
            </p>

            <div style={{ overflowX: 'auto', background: 'white', borderRadius: '1rem', border: '1px solid #E2E8F0', boxShadow: 'var(--shadow-sm)', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ background: '#0F172A', color: 'white' }}>
                    <th style={{ padding: '1rem 1.25rem' }}>Prestation Climatisation &amp; PAC (Bouches-du-Rhône)</th>
                    <th style={{ padding: '1rem 1.25rem' }}>Inclus</th>
                    <th style={{ padding: '1rem 1.25rem' }}>Tarif TTC</th>
                    <th style={{ padding: '1rem 1.25rem' }}>Réservation Directe</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Étude Thermique &amp; Devis Pose Climatisation / Gainable</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Visite technique sur place (rayon 100 km), bilan puissance &amp; devis sous 24h</td>
                    <td style={{ padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>
                      <span style={{ background: 'rgba(72, 187, 120, 0.14)', color: '#15803D', fontWeight: 700, padding: '0.22rem 0.65rem', borderRadius: '999px', fontSize: '0.85rem' }}>
                        Gratuit (0&nbsp;€)
                      </span>
                    </td>
                    <td style={{ padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}><Link href="/reservation-en-ligne/devis" style={{ color: 'var(--primary-blue)', fontWeight: '600', whiteSpace: 'nowrap' }}>Demander un devis →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Climatisation Mono-Split Préventif</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Désinfection biocide, unité int./ext., contrôle fluide &amp; attestation Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A', whiteSpace: 'nowrap' }}>156&nbsp;€&nbsp;TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}><Link href="/reservation-en-ligne/entretien-climatisation-preventive" style={{ color: 'var(--primary-blue)', fontWeight: '600', whiteSpace: 'nowrap' }}>Réserver en ligne →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Curatif Vapeur Sèche 100&nbsp;°C</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Décrassage intensif ClimWasher+ (odeurs, moisissures) &amp; attestation Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A', whiteSpace: 'nowrap' }}>192&nbsp;€&nbsp;TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}><Link href="/reservation-en-ligne/curative" style={{ color: 'var(--primary-blue)', fontWeight: '600', whiteSpace: 'nowrap' }}>Réserver en ligne →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Climatisation Gainable &amp; Airzone</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Inspection combles, nébulisation gaines, contrôle Airzone &amp; Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A', whiteSpace: 'nowrap' }}>220&nbsp;€&nbsp;TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}><Link href="/reservation-en-ligne/gainable" style={{ color: 'var(--primary-blue)', fontWeight: '600', whiteSpace: 'nowrap' }}>Réserver en ligne →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Bi-Split ou Pompe à Chaleur Air/Eau</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Maintenance complète circuit frigorifique / hydraulique &amp; Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A', whiteSpace: 'nowrap' }}>270&nbsp;€&nbsp;TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}><Link href="/reservation-en-ligne" style={{ color: 'var(--primary-blue)', fontWeight: '600', whiteSpace: 'nowrap' }}>Voir les forfaits →</Link></td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Diagnostic de Panne &amp; Dépannage Climatisation</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Recherche de panne frigorifique/électrique &amp; rapport certifié assurance</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A', whiteSpace: 'nowrap' }}>100&nbsp;€&nbsp;TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}><Link href="/reservation-en-ligne/diagnostic" style={{ color: 'var(--primary-blue)', fontWeight: '600', whiteSpace: 'nowrap' }}>Réserver un diagnostic →</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #E2E8F0' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
                  Comment obtenir un devis gratuit de climatisation dans le 13 ?
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-gray)', lineHeight: '1.65', margin: 0 }}>
                  Planifiez gratuitement votre visite technique en ligne sur <Link href="/reservation-en-ligne/devis" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>réservation devis gratuit</Link>, via la page <Link href="/contact" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>contact</Link> ou au <strong>04 13 41 49 01</strong>. Dimensionnement thermique sur mesure (Daikin, Mitsubishi Electric, Toshiba, Atlantic, Airzone) remis sous 24h.
                </p>
              </div>
              <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #E2E8F0' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
                  L&apos;entretien de climatisation est-il obligatoire (Décret 2020-912) ?
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-gray)', lineHeight: '1.65', margin: 0 }}>
                  Oui : tout système thermodynamique de 4 à 70 kW doit être contrôlé par un frigoriste qualifié au maximum tous les 2 ans (annuel recommandé pour la garantie constructeur et l&apos;hygiène de l&apos;air). Chaque intervention <Link href="/entretien" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Air G Énergie</Link> inclut l&apos;attestation Cerfa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Carousel */}
      <div id="avis-clients">
        <GoogleReviewsCarousel />
      </div>
    </div>
  );
}
