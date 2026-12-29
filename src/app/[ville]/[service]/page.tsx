import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, CheckCircle, Calendar, BookOpen, Wrench } from 'lucide-react';
import type { Metadata } from 'next';
import { MAJOR_CITY_POLES_10, SERVICES_SLUGS } from '@/lib/seo-data';
import { CITY_GAINABLE_SUBPAGES } from '@/data/cities-subpages-gainable';
import { CITY_ENTRETIEN_SUBPAGES } from '@/data/cities-subpages-entretien';
import type { SpecializedCitySubpage, CityFigure } from '@/data/cities-types';
import { getSeoAlternates, getSeoDomain } from '@/lib/seo-url';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';

interface PageProps {
  params: Promise<{ ville: string; service: string }>;
}

export const revalidate = 86400;

function getSubpageData(ville: string, service: string): SpecializedCitySubpage | undefined {
  if (!MAJOR_CITY_POLES_10.includes(ville)) return undefined;
  if (service === 'gainable') return CITY_GAINABLE_SUBPAGES[ville];
  if (service === 'entretien') return CITY_ENTRETIEN_SUBPAGES[ville];
  return undefined;
}

export async function generateStaticParams() {
  return MAJOR_CITY_POLES_10.flatMap((ville) =>
    SERVICES_SLUGS.map((service) => ({ ville, service }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { ville, service } = await params;
  const pageData = getSubpageData(ville, service);

  if (!pageData) {
    return { title: 'Air G Énergie' };
  }

  const alternates = await getSeoAlternates(`/${ville}/${service}`);

  return {
    title: pageData.metaTitle,
    description: pageData.metaDesc,
    alternates,
    openGraph: {
      title: pageData.metaTitle,
      description: pageData.metaDesc,
      url: alternates.canonical,
      siteName: 'Air G Énergie',
      locale: 'fr_FR',
      type: 'website',
      images: [
        {
          url: pageData.heroFigure.src,
          width: 1280,
          height: 720,
          alt: pageData.heroFigure.alt,
        },
      ],
    },
  };
}

function SubpageFigure({ figure, dark = false }: { figure: CityFigure; dark?: boolean }) {
  return (
    <figure
      style={{
        margin: 0,
        borderRadius: '1rem',
        overflow: 'hidden',
        background: dark ? 'rgba(15, 23, 42, 0.7)' : '#F8FAFC',
        border: dark ? '1px solid rgba(255,255,255,0.18)' : '1px solid #E2E8F0',
        boxShadow: '0 10px 26px rgba(15, 23, 42, 0.08)',
      }}
    >
      <Image
        src={figure.src}
        alt={figure.alt}
        width={1280}
        height={720}
        sizes="(max-width: 960px) 100vw, 880px"
        style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
      />
      <figcaption
        style={{
          padding: '0.75rem 1rem',
          fontSize: '0.84rem',
          lineHeight: 1.5,
          color: dark ? 'rgba(255,255,255,0.88)' : '#475569',
          borderTop: dark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #E2E8F0',
          fontStyle: 'italic',
        }}
      >
        {figure.caption}
      </figcaption>
    </figure>
  );
}

export default async function SpecializedCityServicePage({ params }: PageProps) {
  const { ville, service } = await params;
  const pageData = getSubpageData(ville, service);

  if (!pageData) {
    return notFound();
  }

  const domain = await getSeoDomain();
  const isEntretien = pageData.serviceSlug === 'entretien';
  const siblingService = isEntretien ? 'gainable' : 'entretien';
  const siblingLabel = isEntretien
    ? `Dossier Gainable Airzone à ${pageData.cityName}`
    : `Protocole Entretien & Vapeur 100 °C à ${pageData.cityName}`;

  const allFigures: CityFigure[] = [
    pageData.heroFigure,
    ...pageData.sections.filter((s) => Boolean(s.figure)).map((s) => s.figure as CityFigure),
  ];

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${domain}/${ville}/${service}#service`,
        name: pageData.h1,
        description: pageData.metaDesc,
        serviceType: isEntretien
          ? 'Entretien réglementaire climatisation, gainable Airzone, PAC et VMC (Décret 2020-912)'
          : 'Étude et installation climatisation gainable multizone Airzone / Koolnova',
        url: `${domain}/${ville}/${service}`,
        provider: { '@id': `${domain}/#organization` },
        areaServed: {
          '@type': 'City',
          name: pageData.cityName,
          postalCode: pageData.zip,
        },
        image: allFigures.map((fig) => ({
          '@type': 'ImageObject',
          contentUrl: `${domain}${fig.src}`,
          description: fig.alt,
          caption: fig.caption,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${domain}/` },
          { '@type': 'ListItem', position: 2, name: `${pageData.cityName} (${pageData.zip})`, item: `${domain}/${ville}` },
          {
            '@type': 'ListItem',
            position: 3,
            name: isEntretien ? 'Maintenance & Désinfection' : 'Gainable Multizone',
            item: `${domain}/${ville}/${service}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="city-service-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" style={{ background: '#F8FAFC', padding: '0.85rem 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
            <Link href="/" style={{ color: 'var(--primary-blue)', textDecoration: 'none' }}>Accueil</Link>
            <span>›</span>
            <Link href={`/${ville}`} style={{ color: 'var(--primary-blue)', textDecoration: 'none' }}>
              {pageData.cityName} ({pageData.zip})
            </Link>
            <span>›</span>
            <span style={{ color: 'var(--text-dark)', fontWeight: 600 }}>
              {isEntretien ? 'Entretien & Nettoyage Vapeur' : 'Gainable Invisible & Zoning'}
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Spécialisé 2 colonnes avec Figure & Légende */}
      <section
        style={{
          background: isEntretien
            ? 'linear-gradient(135deg, #0F172A 0%, #115E59 60%, #0D9488 100%)'
            : 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 58%, #0091DA 100%)',
          color: 'white',
          padding: '3.5rem 0 3.25rem',
        }}
      >
        <div className="container" style={{ maxWidth: '1140px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.35rem', alignItems: 'center' }}>
            <div style={{ flex: '1 1 540px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.7rem', marginBottom: '1.1rem' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    background: 'rgba(255, 107, 0, 0.24)',
                    border: '1px solid rgba(255, 107, 0, 0.55)',
                    color: '#FFEDD5',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                  }}
                >
                  <MapPin size={14} />
                  {pageData.cityName} ({pageData.zip}) • {pageData.travelTime}
                </span>

                <a
                  href="https://share.google/sLKMxADrGA36sYOhR"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    background: 'rgba(255,255,255,0.14)',
                    border: '1px solid rgba(255,255,255,0.28)',
                    color: 'white',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  <span style={{ color: '#FACC15' }}>★★★★★</span>
                  <span>+215 avis Google (5/5)</span>
                </a>
              </div>

              <h1 style={{ color: 'white', fontSize: 'clamp(1.85rem, 4.1vw, 2.75rem)', marginBottom: '1.15rem', lineHeight: 1.2 }}>
                {pageData.h1}
              </h1>
              <p style={{ fontSize: '1.08rem', color: 'rgba(255,255,255,0.94)', marginBottom: '1.85rem', lineHeight: 1.75 }}>
                {pageData.heroLead}
              </p>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.4rem' }}>
                {isEntretien ? (
                  <Link
                    href="/reservation-en-ligne"
                    className="btn"
                    style={{
                      background: '#48BB78',
                      color: 'white',
                      border: 'none',
                      fontWeight: 700,
                      padding: '0.92rem 1.65rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <Calendar size={17} />
                    Réserver mon créneau en ligne (dès 156 € TTC)
                  </Link>
                ) : (
                  <Link
                    href="/devis-installation-climatisation"
                    className="btn"
                    style={{
                      background: '#FF6B00',
                      color: 'white',
                      border: 'none',
                      fontWeight: 700,
                      padding: '0.92rem 1.65rem',
                    }}
                  >
                    Étude Aéraulique &amp; Devis Gratuit sur Place
                  </Link>
                )}
                <a
                  href="tel:0413414901"
                  className="btn"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    background: 'white',
                    color: '#0F172A',
                    border: 'none',
                    fontWeight: 700,
                    padding: '0.92rem 1.4rem',
                  }}
                >
                  <Phone size={17} style={{ color: '#0091DA' }} />
                  04 13 41 49 01
                </a>
              </div>

              <GainableVerifiedBadge compact nofollow />
            </div>

            <div style={{ flex: '1 1 420px' }}>
              <SubpageFigure figure={pageData.heroFigure} dark />
            </div>
          </div>
        </div>
      </section>

      {/* Corps du dossier spécialisé */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div
            style={{
              padding: '1.5rem 1.75rem',
              background: '#EFF6FF',
              borderRadius: '0.85rem',
              borderLeft: '5px solid #0091DA',
              marginBottom: '2.75rem',
            }}
          >
            <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.75, color: '#0F172A' }}>
              <strong>Synthèse technique ({pageData.cityName}) :</strong> {pageData.summaryCapsule}
            </p>
          </div>

          {/* Tableau technique spécifique à la sous-page */}
          <div
            style={{
              background: 'white',
              borderRadius: '1.1rem',
              border: '1px solid #CBD5E1',
              padding: '1.65rem',
              marginBottom: '2.85rem',
              boxShadow: '0 6px 18px rgba(15,23,42,0.04)',
            }}
          >
            <h2 style={{ fontSize: '1.5rem', color: '#0F172A', marginBottom: '0.5rem' }}>
              {pageData.comparisonTable.title}
            </h2>
            {pageData.comparisonTable.subtitle && (
              <p style={{ fontSize: '0.94rem', color: '#475569', marginBottom: '1.15rem' }}>
                {pageData.comparisonTable.subtitle}
              </p>
            )}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem', minWidth: '620px' }}>
                <thead>
                  <tr style={{ background: '#0F172A', color: 'white' }}>
                    {pageData.comparisonTable.headers.map((h, i) => (
                      <th key={i} style={{ textAlign: 'left', padding: '0.82rem 0.95rem', fontWeight: 700 }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pageData.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} style={{ background: rIdx % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          style={{
                            padding: '0.82rem 0.95rem',
                            borderBottom: '1px solid #E2E8F0',
                            color: cIdx === 0 ? '#0F172A' : '#334155',
                            fontWeight: cIdx === 0 ? 700 : 400,
                            lineHeight: 1.55,
                            verticalAlign: 'top',
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sections approfondies avec figures légendées */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.75rem' }}>
            {pageData.sections.map((sec, idx) => (
              <div
                key={idx}
                style={{
                  padding: '2rem',
                  background: idx % 2 === 0 ? '#F8FAFC' : '#FFFFFF',
                  borderRadius: '1rem',
                  border: '1px solid #E2E8F0',
                }}
              >
                {sec.eyebrow && (
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: '#006BA6',
                      background: '#E0F2FE',
                      padding: '0.25rem 0.7rem',
                      borderRadius: '999px',
                      marginBottom: '0.7rem',
                    }}
                  >
                    {sec.eyebrow}
                  </span>
                )}
                <h2 style={{ fontSize: '1.6rem', color: '#0F172A', marginBottom: '1rem', lineHeight: 1.3 }}>
                  {sec.h2}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    style={{
                      fontSize: '1.03rem',
                      lineHeight: 1.82,
                      color: '#334155',
                      marginBottom: '1rem',
                    }}
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginTop: '1rem' }}>
                    {sec.bullets.map((b, bIdx) => (
                      <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                        <CheckCircle size={19} style={{ color: '#0091DA', flexShrink: 0, marginTop: '0.2rem' }} />
                        <span style={{ color: '#0F172A', fontWeight: 600, fontSize: '0.96rem', lineHeight: 1.55 }}>{b}</span>
                      </div>
                    ))}
                  </div>
                )}
                {sec.highlightNote && (
                  <div
                    style={{
                      marginTop: '1.15rem',
                      padding: '1rem 1.25rem',
                      background: '#FFF7ED',
                      borderLeft: '4px solid #FF6B00',
                      borderRadius: '0 0.65rem 0.65rem 0',
                      fontSize: '0.95rem',
                      color: '#1E293B',
                      lineHeight: 1.65,
                    }}
                  >
                    {sec.highlightNote}
                  </div>
                )}
                {sec.figure && (
                  <div style={{ marginTop: '1.5rem' }}>
                    <SubpageFigure figure={sec.figure} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Retour d'intervention terrain spécifique */}
          <div
            style={{
              marginTop: '2.75rem',
              padding: '1.85rem',
              background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)',
              borderRadius: '1rem',
              border: '1px solid #BAE6FD',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#0F172A', color: 'white', padding: '0.28rem 0.75rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              <Wrench size={14} /> Retour de chantier — {pageData.fieldCase.context}
            </div>
            <h2 style={{ fontSize: '1.42rem', color: '#0F172A', marginBottom: '0.65rem' }}>
              {pageData.fieldCase.title}
            </h2>
            <p style={{ margin: '0 0 1.25rem', fontSize: '0.98rem', color: '#1E293B', lineHeight: 1.75 }}>
              {pageData.fieldCase.detail}
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link href="/reservation-en-ligne" className="btn btn-primary" style={{ background: '#48BB78', border: 'none', fontWeight: 700 }}>
                Accéder au catalogue de réservation en ligne →
              </Link>
              <Link href="/devis-installation-climatisation" className="btn" style={{ background: 'white', color: '#006BA6', border: '1px solid #BAE6FD', fontWeight: 700 }}>
                Demander une étude gratuite à {pageData.cityName}
              </Link>
            </div>
          </div>

          {/* FAQ Spécialisée */}
          <div style={{ marginTop: '2.85rem' }}>
            <h2 style={{ fontSize: '1.65rem', color: '#0F172A', fontWeight: 800, marginBottom: '1.25rem' }}>
              Questions techniques — {isEntretien ? 'Maintenance & Décret 2020-912' : 'Gainable & Zoning'} à {pageData.cityName}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {pageData.faq.map((item, idx) => (
                <div key={idx} style={{ padding: '1.4rem 1.55rem', background: '#F8FAFC', borderRadius: '0.8rem', border: '1px solid #E2E8F0' }}>
                  <h3 style={{ fontSize: '1.06rem', color: '#006BA6', fontWeight: 700, marginBottom: '0.5rem' }}>{item.q}</h3>
                  <p style={{ fontSize: '0.97rem', color: '#334155', lineHeight: 1.72, margin: 0 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Maillage Cocon Local */}
          <div style={{ marginTop: '2.75rem', padding: '1.65rem', background: '#F8FAFC', borderRadius: '0.85rem', border: '1px solid #E2E8F0' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#0F172A', fontWeight: 700, marginBottom: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <BookOpen size={18} style={{ color: '#0091DA' }} />
              Compléter votre lecture sur {pageData.cityName}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', fontSize: '0.9rem' }}>
              <Link href={`/${ville}`} style={{ padding: '0.5rem 0.95rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: 700 }}>
                ← Page principale {pageData.cityName} ({pageData.zip})
              </Link>
              <Link href={`/${ville}/${siblingService}`} style={{ padding: '0.5rem 0.95rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: 600 }}>
                {siblingLabel}
              </Link>
              {pageData.relatedGuides.map((g) => (
                <Link key={g.slug} href={`/blog/${g.slug}`} style={{ padding: '0.5rem 0.95rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0F172A', textDecoration: 'none', fontWeight: 600 }}>
                  {g.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
