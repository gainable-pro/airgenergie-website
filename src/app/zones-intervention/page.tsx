import { getAllCitySlugs, getCityData } from '@/data/cities';
import type { CityContent } from '@/data/cities';
import Link from 'next/link';
import { MapPin, Phone, Calendar } from 'lucide-react';
import type { Metadata } from 'next';
import { getSeoAlternates } from '@/lib/seo-url';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';

export async function generateMetadata(): Promise<Metadata> {
  const alternates = await getSeoAlternates('/zones-intervention');
  return {
    title: "Zones d'Intervention Climatisation & Gainable (13) | Air G Énergie",
    description: "Nos 27 communes d'intervention autour de Miramas, Salon-de-Provence, Istres, les Alpilles et Aix-en-Provence : pose gainable Airzone & entretien dès 156€ TTC.",
    alternates,
  };
}

const SECTORS: CityContent['sectorLabel'][] = [
  'Miramas & Étang Ouest',
  'Bassin Salonnais & Crau',
  'Alpilles & Val de Durance',
  "Pays d'Aix & Vallée de l'Arc",
];

export default function ZonesInterventionPage() {
  const slugs = getAllCitySlugs();
  const allCities = slugs
    .map((slug) => getCityData(slug))
    .filter((c): c is CityContent => Boolean(c));

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0F172A 0%, #006BA6 58%, #0091DA 100%)', color: 'white', padding: '4rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <h1 style={{ color: 'white', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '1rem' }}>
            Nos 27 Communes d&apos;Intervention — Climatisation, Gainable &amp; Entretien (13)
          </h1>
          <p style={{ fontSize: '1.15rem', maxWidth: '740px', margin: '0 auto 1.5rem', opacity: 0.95, lineHeight: 1.7 }}>
            Implantée à Miramas (13140), l&apos;équipe de frigoristes Air G Énergie (+215 avis Google 5★) intervient sans sous-traitance sur l&apos;arc Miramas • Bassin Salonnais • Alpilles • Pays d&apos;Aix.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <GainableVerifiedBadge compact />
          </div>
        </div>
      </section>

      {/* Groupement clair par bassin géographique (100 % liens 200 OK, zéro 404, zéro redirection) */}
      <section className="section-padding" style={{ background: '#F8FAFC' }}>
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {SECTORS.map((sector) => {
              const sectorCities = allCities.filter((c) => c.sectorLabel === sector);
              return (
                <div key={sector} style={{ background: 'white', padding: '2rem', borderRadius: '1.25rem', border: '1px solid #E2E8F0' }}>
                  <h2 style={{ fontSize: '1.65rem', color: '#0F172A', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <MapPin size={22} style={{ color: '#0091DA' }} />
                    {sector} ({sectorCities.length} communes)
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.15rem' }}>
                    {sectorCities.map((city) => (
                      <Link
                        key={city.slug}
                        href={`/${city.slug}`}
                        style={{
                          textDecoration: 'none',
                          background: '#F8FAFC',
                          padding: '1.35rem',
                          borderRadius: '0.9rem',
                          border: '1px solid #E2E8F0',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.45rem' }}>
                            <h3 style={{ fontSize: '1.18rem', margin: 0, color: '#0F172A' }}>{city.name}</h3>
                            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0091DA' }}>{city.zip}</span>
                          </div>
                          <p style={{ fontSize: '0.85rem', color: '#64748B', margin: '0 0 0.75rem' }}>
                            ⏱ {city.travelTime}
                          </p>
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#006BA6' }}>
                          Voir le dossier {city.name} →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ background: 'white', textAlign: 'center', borderTop: '1px solid #E2E8F0' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.85rem', color: '#0F172A' }}>
            Votre projet se situe dans une commune voisine ?
          </h2>
          <p style={{ fontSize: '1.08rem', marginBottom: '1.75rem', color: '#475569', lineHeight: 1.7 }}>
            Pour une étude thermique d&apos;installation ou un diagnostic officiel de panne, nous pouvons nous déplacer sur demande dans un rayon étendu autour de Miramas.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/reservation-en-ligne" className="btn btn-primary" style={{ background: '#48BB78', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} />
              Réserver un entretien en ligne
            </Link>
            <a href="tel:0413414901" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={18} />
              04 13 41 49 01
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
