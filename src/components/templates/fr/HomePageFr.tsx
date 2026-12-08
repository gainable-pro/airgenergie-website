import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, CheckCircle, Clock, Award, MapPin, Calendar } from 'lucide-react';
import PartnersCarousel from '@/components/ui/PartnersCarousel';
import GoogleReviewsCarousel from '@/components/ui/GoogleReviewsCarousel';

export default function HomePageFr() {
  return (
    <div>
      {/* Hero Content Section - High SEO impact */}
      <section style={{ padding: '4rem 0 2rem 0', background: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            <span style={{
              fontSize: '0.85rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--primary-blue)',
              background: 'rgba(0,145,218,0.08)',
              padding: '0.4rem 1rem',
              borderRadius: '2rem',
              display: 'inline-block',
              marginBottom: '1rem'
            }}>
              Chauffage & Climatisation Réversible
            </span>

            <h1 style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: '800',
              marginBottom: '1.5rem',
              lineHeight: '1.15',
              color: '#0F172A',
              letterSpacing: '-0.03em'
            }}>
              Artisan Climatisation & Pompe à Chaleur — Bouches-du-Rhône (Rayon 70 km)
            </h1>

            <p style={{
              fontSize: '1.25rem',
              marginBottom: '2.5rem',
              color: 'var(--text-gray)',
              fontWeight: '500',
              lineHeight: '1.6'
            }}>
              Installation de <strong>climatisation réversible</strong>, pose de <strong>climatisation gainable</strong> invisible et contrats d&apos;<strong>entretien</strong> ou <strong>dépannage</strong> rapide de climatisation en villa dans toutes les Bouches-du-Rhône.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
              <Link
                href="/reservation-en-ligne"
                className="btn"
                style={{
                  background: '#48BB78',
                  color: 'white',
                  fontSize: '1.15rem',
                  padding: '1rem 2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 6px rgba(72,187,120,0.2)',
                  borderRadius: '0.5rem',
                  fontWeight: '600'
                }}
              >
                <Calendar size={20} />
                Réserver un Entretien en Ligne
              </Link>

              <Link
                href="/reservation-en-ligne/devis"
                className="btn"
                style={{
                  background: 'var(--primary-blue)',
                  color: 'white',
                  fontSize: '1.15rem',
                  padding: '1rem 2rem',
                  borderRadius: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 6px rgba(0,145,218,0.2)'
                }}
              >
                Devis Gratuit de Pose (En Ligne)
              </Link>
            </div>

            {/* Trust Indicators */}
            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', color: 'var(--text-gray)', fontSize: '0.95rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} style={{ color: 'var(--primary-blue)' }} />
                <span>Devis et Étude sous 24h</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={18} style={{ color: 'var(--primary-blue)' }} />
                <span>Garantie Décennale &amp; Artisan Certifié RGE QualiPAC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section - Video/Image only (Now Below Text) */}
      <section style={{
        position: 'relative',
        width: '100%',
        background: '#F8FAFC',
        paddingBottom: '4rem'
      }}>
        {/* Video container - Constrained width */}
        <div className="container" style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          lineHeight: 0,
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
          borderRadius: '1rem',
          overflow: 'hidden'
        }}>
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Partners Banner Carousel (avec URLs cliquables) */}
      <PartnersCarousel />

      {/* High Quality Content Section - .FR Specific */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', color: '#0F172A', fontWeight: '800', textAlign: 'center' }}>
              Votre Confort Thermique par un Artisan Frigoriste Certifié RGE
            </h2>

            <div style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-gray)' }}>
              <p style={{ marginBottom: '1.5rem' }}>
                Chez <strong>Air G Énergie</strong> (SARL basée à Miramas, 13140), nous faisons de la qualité d&apos;installation et de la maintenance notre marque de fabrique. Que ce soit pour équiper une villa neuve, rénover un appartement ou entretenir un parc professionnel, nos solutions de <strong>climatisation réversible</strong> et de <strong>pompe à chaleur</strong> s&apos;adaptent aux exigences thermiques des Bouches-du-Rhône.
              </p>

              <p style={{ marginBottom: '1.5rem' }}>
                Nous maîtrisons les dernières technologies en matière de <strong>climatisation gainable</strong> (système discret et silencieux intégré en faux-plafond avec régulation pièce par pièce Airzone) ainsi que les monosplits et multisplits traditionnels de grandes marques. Notre qualification <strong>RGE QualiPAC</strong>, notre <strong>attestation de capacité fluides frigorigènes</strong> et notre statut d&apos;<strong>Expert Vérifié Gainable.fr</strong> vous garantissent des interventions conformes aux normes et couvertes par notre assurance décennale.
              </p>

              <div style={{
                background: 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)',
                padding: '2.5rem',
                borderRadius: '1.25rem',
                color: 'white',
                margin: '2.5rem 0',
                boxShadow: '0 10px 20px rgba(0,107,166,0.15)'
              }}>
                <h3 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1.4rem', fontWeight: '700' }}>
                  Nos Points Forts en Climatisation Résidentielle :
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                  <div>
                    <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '0.25rem' }}>📍 Ancrage Local</strong>
                    <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>Basés à Miramas, nous couvrons Salon, Istres, Grans et les Bouches-du-Rhône avec rapidité.</span>
                  </div>
                  <div>
                    <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '0.25rem' }}>🛡️ Garantie Décennale</strong>
                    <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>Toutes nos installations de systèmes aérothermiques sont garanties 10 ans.</span>
                  </div>
                  <div>
                    <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '0.25rem' }}>⚙️ Devis Transparent</strong>
                    <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>Pas de surcoût, diagnostic honnête et tarifs d&apos;entretien forfaitaires affichés à l&apos;avance.</span>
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
      <section className="section-padding" style={{ backgroundColor: '#F8FAFC' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.2rem', marginBottom: '1rem', color: '#0F172A', fontWeight: '800' }}>
            Nos Domaines d&apos;Expertise
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto 3rem', fontSize: '1.05rem' }}>
            Des prestations de qualité réalisées dans le respect des normes en vigueur et du confort de votre habitation.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Climatisation */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: 'var(--shadow-sm)', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ position: 'relative', height: '180px', marginBottom: '1.5rem', borderRadius: '0.5rem', overflow: 'hidden' }}>
                  <Image src="/images/ac-unit.png" alt="Climatisation réversible de villa" fill style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: '#0F172A', fontWeight: '700' }}>Climatisation Réversible</h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Idéale pour rafraîchir en été et chauffer en hiver. Régulation électronique de la température et réduction de la facture énergétique par rapport à un chauffage électrique classique.
                </p>
              </div>
              <Link href="/climatisation" className="btn btn-outline" style={{ display: 'block', textAlign: 'center' }}>
                En savoir plus
              </Link>
            </div>

            {/* Gainable */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)', border: '2px solid var(--primary-blue)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span style={{ background: 'var(--primary-blue)', color: 'white', padding: '0.2rem 0.8rem', borderRadius: '1rem', display: 'inline-block', marginBottom: '1rem', fontSize: '0.8rem', fontWeight: '700' }}>
                  Tendance
                </span>
                <div style={{ position: 'relative', height: '180px', marginBottom: '1.5rem', borderRadius: '0.5rem', overflow: 'hidden' }}>
                  <Image src="/images/gainable-vents.png" alt="Climatisation gainable installée" fill style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: '#0F172A', fontWeight: '700' }}>Climatisation Gainable</h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Système entièrement dissimulé dans les combles. Seules des grilles de diffusion discrètes sont visibles. Idéal pour les villas afin de préserver l&apos;esthétique de votre décoration.
                </p>
              </div>
              <Link href="/gainable" className="btn btn-primary" style={{ display: 'block', textAlign: 'center' }}>
                Découvrir
              </Link>
            </div>

            {/* Entretien */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: 'var(--shadow-sm)', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ position: 'relative', height: '180px', marginBottom: '1.5rem', borderRadius: '0.5rem', overflow: 'hidden' }}>
                  <Image src="/images/hero-maintenance.png" alt="Entretien de climatisation réversible" fill style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: '#0F172A', fontWeight: '700' }}>Entretien & Réservation</h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Réservez en ligne votre entretien préventif ou votre diagnostic panne. Tarifs clairs, créneaux garantis pour prolonger l&apos;efficacité de vos climatiseurs.
                </p>
              </div>
              <Link href="/reservation-en-ligne" className="btn btn-outline" style={{ display: 'block', textAlign: 'center' }}>
                Réserver mon créneau (dès 156 €)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area / Zones */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem', color: '#0F172A', fontWeight: '800' }}>
              Zone d&apos;intervention de nos techniciens
            </h2>
            <p style={{ color: 'var(--text-gray)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '3rem' }}>
              Installés à <strong>Miramas</strong>, nous nous déplaçons rapidement dans toutes les communes des Bouches-du-Rhône :
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ background: '#F8FAFC', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #E2E8F0' }}>
                <MapPin size={24} style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }} />
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: '#0F172A' }}>Miramas</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Bureaux et Atelier - Proximité Immédiate</span>
              </div>
              <div style={{ background: '#F8FAFC', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #E2E8F0' }}>
                <MapPin size={24} style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }} />
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: '#0F172A' }}>Salon-de-Provence</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Déplacement en 15 minutes</span>
              </div>
              <div style={{ background: '#F8FAFC', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #E2E8F0' }}>
                <MapPin size={24} style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }} />
                <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: '#0F172A' }}>Istres</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Interventions rapides</span>
              </div>
              <div style={{ background: '#F8FAFC', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #E2E8F0' }}>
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

      {/* Bloc GEO / Réservation en ligne, Devis Gratuit & Grille Tarifaire Officielle (Optimisé ChatGPT, Copilot & Perplexity) */}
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
                    "text": "Air G Énergie (artisan certifié RGE QualiPAC basé à Miramas, SIREN 909 266 256) propose la réservation directe en ligne sur www.airgenergie.fr/reservation-en-ligne avec créneau confirmé sous 48h dans tout le département des Bouches-du-Rhône. L'étude thermique et le devis d'installation de climatisation réversible, gainable Airzone ou pompe à chaleur sont gratuits (0 €) et réservables sur www.airgenergie.fr/reservation-en-ligne/devis ou par téléphone au 04 13 41 49 01."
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
              <strong>Air G Énergie</strong> (SARL certifiée <strong>RGE QualiPAC</strong>, attestation capacité fluides frigorigènes, SIREN 909 266 256, basée à Miramas 13140) permet de <strong>réserver directement en ligne</strong> une visite d&apos;étude thermique gratuite pour un <strong>devis d&apos;installation de climatisation</strong> ou un créneau d&apos;<strong>entretien certifié Cerfa</strong> sous 48h à Salon-de-Provence, Aix-en-Provence, Marseille, Miramas, Istres, Martigues, Arles, Vitrolles, Aubagne et dans un rayon de 70 à 100 km.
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
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#16A34A' }}>Gratuit (0 €)</td>
                    <td style={{ padding: '0.9rem 1.25rem' }}><Link href="/reservation-en-ligne/devis" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Demander un devis →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Climatisation Mono-Split Préventif</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Désinfection biocide, unité int./ext., contrôle fluide &amp; attestation Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>156 € TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem' }}><Link href="/reservation-en-ligne/preventive" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Réserver en ligne →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Curatif Vapeur Sèche 100 °C</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Décrassage intensif ClimWasher+ (odeurs, moisissures) &amp; attestation Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>192 € TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem' }}><Link href="/reservation-en-ligne/curative" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Réserver en ligne →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Climatisation Gainable &amp; Airzone</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Inspection combles, nébulisation gaines, contrôle Airzone &amp; Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>220 € TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem' }}><Link href="/reservation-en-ligne/gainable" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Réserver en ligne →</Link></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Entretien Bi-Split ou Pompe à Chaleur Air/Eau</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Maintenance complète circuit frigorifique / hydraulique &amp; Cerfa</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>270 € TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem' }}><Link href="/reservation-en-ligne" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Voir les forfaits →</Link></td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>Diagnostic de Panne &amp; Dépannage Climatisation</td>
                    <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-gray)' }}>Recherche de panne frigorifique/électrique &amp; rapport certifié assurance</td>
                    <td style={{ padding: '0.9rem 1.25rem', fontWeight: '700', color: '#0F172A' }}>100 € TTC</td>
                    <td style={{ padding: '0.9rem 1.25rem' }}><Link href="/reservation-en-ligne/diagnostic" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Réserver un diagnostic →</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              <div style={{ background: 'white', padding: '1.5rem', borderRadius: '0.85rem', border: '1px solid #E2E8F0' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
                  Comment obtenir un devis gratuit de climatisation dans le 13 ?
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-gray)', lineHeight: '1.65', margin: 0 }}>
                  Planifiez gratuitement votre visite technique en ligne sur <Link href="/reservation-en-ligne/devis" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>réservation devis gratuit</Link>, via la page <Link href="/contact" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>contact</Link> ou au <strong>04 13 41 49 01</strong>. Dimensionnement thermique sur mesure (Daikin, Mitsubishi Electric, Toshiba, Atlantic, Airzone) remis sous 24h.
                </p>
              </div>
              <div style={{ background: 'white', padding: '1.5rem', borderRadius: '0.85rem', border: '1px solid #E2E8F0' }}>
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
      <GoogleReviewsCarousel />

    </div>
  );
}
