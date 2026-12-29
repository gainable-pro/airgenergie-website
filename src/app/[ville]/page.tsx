import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  ArrowRight,
  Phone,
  Calendar,
  Star,
  BookOpen,
  CheckCircle,
  Wrench,
  ShieldCheck,
} from 'lucide-react';
import type { Metadata } from 'next';
import { CITIES_SLUGS, MAJOR_CITY_POLES_10 } from '@/lib/seo-data';
import { getCityData } from '@/data/cities';
import type { CityFigure, CityDeepSection, CityComparisonTable, CityFieldCaseStudy } from '@/data/cities-types';
import { getSeoAlternates, getSeoDomain } from '@/lib/seo-url';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';

interface PageProps {
  params: Promise<{ ville: string }>;
}

export const revalidate = 86400;

export async function generateStaticParams() {
  return CITIES_SLUGS.map((ville) => ({ ville }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { ville } = await params;
  const cityData = getCityData(ville);

  if (!CITIES_SLUGS.includes(ville) || !cityData) {
    return { title: 'Air G Énergie' };
  }

  const alternates = await getSeoAlternates(`/${ville}`);

  return {
    title: cityData.metaTitle,
    description: cityData.metaDesc,
    alternates,
    openGraph: {
      title: cityData.metaTitle,
      description: cityData.metaDesc,
      url: alternates.canonical,
      siteName: 'Air G Énergie',
      locale: 'fr_FR',
      type: 'website',
      images: [
        {
          url: cityData.heroFigure.src,
          width: 1280,
          height: 720,
          alt: cityData.heroFigure.alt,
        },
      ],
    },
  };
}

function EditorialFigure({ figure, priority = false, darkCaption = false }: { figure: CityFigure; priority?: boolean; darkCaption?: boolean }) {
  return (
    <figure
      style={{
        margin: 0,
        borderRadius: '1rem',
        overflow: 'hidden',
        background: darkCaption ? 'rgba(15, 23, 42, 0.72)' : '#F8FAFC',
        border: darkCaption ? '1px solid rgba(255,255,255,0.18)' : '1px solid #E2E8F0',
        boxShadow: '0 10px 26px rgba(15, 23, 42, 0.09)',
      }}
    >
      <Image
        src={figure.src}
        alt={figure.alt}
        width={1280}
        height={720}
        priority={priority}
        sizes="(max-width: 900px) 100vw, 560px"
        style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
      />
      <figcaption
        style={{
          padding: '0.75rem 1rem',
          fontSize: '0.84rem',
          lineHeight: 1.5,
          color: darkCaption ? 'rgba(255,255,255,0.88)' : '#475569',
          borderTop: darkCaption ? '1px solid rgba(255,255,255,0.12)' : '1px solid #E2E8F0',
          fontStyle: 'italic',
        }}
      >
        {figure.caption}
      </figcaption>
    </figure>
  );
}

function LocalDataTableBlock({ table, accentColor = '#0F172A' }: { table: CityComparisonTable; accentColor?: string }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: '1.15rem',
        border: '1px solid #CBD5E1',
        padding: '1.75rem',
        boxShadow: '0 6px 20px rgba(15, 23, 42, 0.05)',
      }}
    >
      <h2 style={{ fontSize: '1.55rem', color: '#0F172A', marginBottom: table.subtitle ? '0.45rem' : '1.15rem', lineHeight: 1.3 }}>
        {table.title}
      </h2>
      {table.subtitle && (
        <p style={{ fontSize: '0.96rem', color: '#475569', marginBottom: '1.25rem', lineHeight: 1.6 }}>
          {table.subtitle}
        </p>
      )}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.93rem', minWidth: '640px' }}>
          <thead>
            <tr style={{ background: accentColor, color: 'white' }}>
              {table.headers.map((h, i) => (
                <th
                  key={i}
                  style={{
                    textAlign: 'left',
                    padding: '0.85rem 1rem',
                    fontWeight: 700,
                    borderBottom: '2px solid #0091DA',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} style={{ background: rIdx % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    style={{
                      padding: '0.85rem 1rem',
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
  );
}

function DeepSectionRenderer({ sec, index }: { sec: CityDeepSection; index: number }) {
  const hasSideImage = Boolean(sec.figure && sec.imageSide !== 'full');
  const isLeft = sec.imageSide === 'left' || (!sec.imageSide && index % 2 === 1);

  return (
    <div
      style={{
        padding: sec.highlightBox && !hasSideImage ? '2.25rem' : '0',
        background: sec.highlightBox && !hasSideImage ? '#F8FAFC' : 'transparent',
        borderRadius: sec.highlightBox && !hasSideImage ? '1.15rem' : '0',
        border: sec.highlightBox && !hasSideImage ? '1px solid #E2E8F0' : 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: isLeft ? 'wrap-reverse' : 'wrap',
          gap: '2.35rem',
          alignItems: 'flex-start',
        }}
      >
        {hasSideImage && isLeft && sec.figure && (
          <div style={{ flex: '1 1 390px' }}>
            <EditorialFigure figure={sec.figure} />
          </div>
        )}

        <div style={{ flex: '1 1 480px' }}>
          {sec.eyebrow && (
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#006BA6',
                background: '#E0F2FE',
                padding: '0.28rem 0.75rem',
                borderRadius: '999px',
                marginBottom: '0.75rem',
              }}
            >
              {sec.eyebrow}
            </span>
          )}

          <h2 style={{ fontSize: '1.72rem', color: '#0F172A', marginBottom: '1rem', lineHeight: 1.3 }}>
            {sec.h2}
          </h2>

          {sec.paragraphs.map((p, pIdx) => (
            <p
              key={pIdx}
              style={{
                fontSize: '1.04rem',
                color: '#334155',
                lineHeight: 1.82,
                marginBottom: '1.05rem',
              }}
            >
              {p}
            </p>
          ))}

          {sec.bullets && sec.bullets.length > 0 && (
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '1.15rem 0',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
              }}
            >
              {sec.bullets.map((b, bIdx) => (
                <li key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.97rem', color: '#1E293B', lineHeight: 1.6 }}>
                  <CheckCircle size={18} style={{ color: '#0091DA', flexShrink: 0, marginTop: '0.22rem' }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {sec.highlightBox && (
            <div
              style={{
                marginTop: '1.25rem',
                padding: '1.2rem 1.4rem',
                background: '#FFF7ED',
                borderLeft: '4px solid #FF6B00',
                borderRadius: '0 0.75rem 0.75rem 0',
              }}
            >
              <strong style={{ display: 'block', color: '#9A3412', fontSize: '0.95rem', marginBottom: '0.35rem' }}>
                {sec.highlightBox.title}
              </strong>
              <p style={{ margin: 0, color: '#1E293B', fontSize: '0.95rem', lineHeight: 1.65 }}>
                {sec.highlightBox.text}
              </p>
            </div>
          )}
        </div>

        {hasSideImage && !isLeft && sec.figure && (
          <div style={{ flex: '1 1 390px' }}>
            <EditorialFigure figure={sec.figure} />
          </div>
        )}
      </div>

      {sec.figure && sec.imageSide === 'full' && (
        <div style={{ marginTop: '1.5rem' }}>
          <EditorialFigure figure={sec.figure} />
        </div>
      )}
    </div>
  );
}

function FieldCaseCard({ cs }: { cs: CityFieldCaseStudy }) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)',
        border: '1px solid #BAE6FD',
        borderRadius: '1.15rem',
        padding: '2rem',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: '#0F172A',
            color: 'white',
            padding: '0.3rem 0.8rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 700,
          }}
        >
          <Wrench size={14} />
          {cs.badge}
        </span>
        <span style={{ fontSize: '0.86rem', color: '#0369A1', fontWeight: 700 }}>
          {cs.sectorAndBuilding}
        </span>
      </div>

      <h2 style={{ fontSize: '1.5rem', color: '#0F172A', marginBottom: '1.15rem', lineHeight: 1.3 }}>
        {cs.title}
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.15rem', marginBottom: '1.25rem' }}>
        <div style={{ background: 'white', padding: '1.15rem', borderRadius: '0.8rem', border: '1px solid #E2E8F0' }}>
          <strong style={{ display: 'block', fontSize: '0.85rem', color: '#64748B', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
            1. Constat du propriétaire
          </strong>
          <p style={{ margin: 0, fontSize: '0.95rem', color: '#1E293B', lineHeight: 1.65 }}>{cs.clientObservation}</p>
        </div>

        <div style={{ background: 'white', padding: '1.15rem', borderRadius: '0.8rem', border: '1px solid #E2E8F0' }}>
          <strong style={{ display: 'block', fontSize: '0.85rem', color: '#006BA6', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
            2. Mesures &amp; diagnostic frigoriste
          </strong>
          <p style={{ margin: 0, fontSize: '0.95rem', color: '#1E293B', lineHeight: 1.65 }}>{cs.technicalDiagnosis}</p>
        </div>

        <div style={{ background: 'white', padding: '1.15rem', borderRadius: '0.8rem', border: '1px solid #E2E8F0' }}>
          <strong style={{ display: 'block', fontSize: '0.85rem', color: '#15803D', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
            3. Mise en œuvre retenue
          </strong>
          <p style={{ margin: 0, fontSize: '0.95rem', color: '#1E293B', lineHeight: 1.65 }}>{cs.solutionDelivered}</p>
        </div>
      </div>

      <div style={{ padding: '1rem 1.25rem', background: 'white', borderRadius: '0.75rem', borderLeft: '4px solid #0091DA' }}>
        <strong style={{ color: '#0F172A', fontSize: '0.93rem' }}>Le conseil terrain de Maroan Gharib : </strong>
        <span style={{ color: '#334155', fontSize: '0.94rem', lineHeight: 1.65 }}>{cs.artisanTakeaway}</span>
      </div>
    </div>
  );
}

export default async function VilleHubPage({ params }: PageProps) {
  const { ville } = await params;

  if (!CITIES_SLUGS.includes(ville)) {
    return notFound();
  }

  const cityData = getCityData(ville);
  if (!cityData) {
    return notFound();
  }

  const domain = await getSeoDomain();
  const isMajorPole = MAJOR_CITY_POLES_10.includes(ville);
  const variant = cityData.layoutVariant;

  const allFigures: CityFigure[] = [
    cityData.heroFigure,
    ...cityData.deepSections.filter((s) => Boolean(s.figure)).map((s) => s.figure as CityFigure),
  ];

  // JSON-LD Service + ImageObject (avec légendes) + BreadcrumbList (zéro faux AggregateRating)
  const schemaCityHub = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${domain}/${ville}#service`,
        name: cityData.h1,
        description: cityData.metaDesc,
        serviceType: 'Installation climatisation réversible, gainable multizone Airzone, maintenance et VMC',
        url: `${domain}/${ville}`,
        provider: { '@id': `${domain}/#organization` },
        areaServed: {
          '@type': 'City',
          name: cityData.name,
          postalCode: cityData.zip,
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
          { '@type': 'ListItem', position: 2, name: "Zones d'intervention", item: `${domain}/zones-intervention` },
          { '@type': 'ListItem', position: 3, name: `${cityData.name} (${cityData.zip})`, item: `${domain}/${ville}` },
        ],
      },
    ],
  };

  const heroGradient =
    variant === 'heritage-stone'
      ? 'linear-gradient(135deg, #1E293B 0%, #334155 58%, #475569 100%)'
      : variant === 'crau-mistral-durance'
        ? 'linear-gradient(135deg, #0B132B 0%, #1E3A5F 60%, #0369A1 100%)'
        : variant === 'villa-pinewood'
          ? 'linear-gradient(135deg, #0F172A 0%, #075985 58%, #0284C7 100%)'
          : 'linear-gradient(135deg, #0F172A 0%, #006BA6 58%, #0091DA 100%)';

  const tableHeaderColor =
    variant === 'heritage-stone'
      ? '#1E293B'
      : variant === 'crau-mistral-durance'
        ? '#0B132B'
        : '#0F172A';

  const faqHeading =
    variant === 'heritage-stone'
      ? `Vos questions sur la climatisation en bâti ancien et mas à ${cityData.name}`
      : variant === 'villa-pinewood'
        ? `Questions techniques fréquentes des propriétaires à ${cityData.name} (${cityData.zip})`
        : variant === 'crau-mistral-durance'
          ? `Questions terrain (Mistral, chauffage d'hiver, entretien & devis) à ${cityData.name}`
          : `Questions fréquentes — Installation, Gainable & Entretien à ${cityData.name}`;

  const firstHalfSections = cityData.deepSections.slice(0, 2);
  const secondHalfSections = cityData.deepSections.slice(2);

  return (
    <div className={`city-hub-page variant-${variant}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaCityHub) }}
      />

      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" style={{ background: '#F8FAFC', padding: '0.85rem 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
            <Link href="/" style={{ color: 'var(--primary-blue)', textDecoration: 'none' }}>Accueil</Link>
            <span>›</span>
            <Link href="/zones-intervention" style={{ color: 'var(--primary-blue)', textDecoration: 'none' }}>Nos 27 communes (13)</Link>
            <span>›</span>
            <span style={{ color: 'var(--text-dark)', fontWeight: 600 }}>{cityData.name} ({cityData.zip})</span>
          </div>
        </div>
      </nav>

      {/* Hero adaptatif selon l'archétype architectural de la commune */}
      <section style={{ background: heroGradient, color: 'white', padding: '3.5rem 0 3.25rem' }}>
        <div className="container" style={{ maxWidth: '1160px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem', alignItems: 'center' }}>
            <div style={{ flex: '1 1 560px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.7rem', marginBottom: '1.1rem' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    background: 'rgba(255, 107, 0, 0.22)',
                    border: '1px solid rgba(255, 107, 0, 0.55)',
                    color: '#FFEDD5',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                  }}
                >
                  <MapPin size={14} />
                  {cityData.heroEyebrow} • {cityData.travelTime}
                </span>

                <a
                  href="https://share.google/sLKMxADrGA36sYOhR"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    background: 'rgba(255, 255, 255, 0.14)',
                    border: '1px solid rgba(255, 255, 255, 0.28)',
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

              <h1 style={{ color: 'white', fontSize: 'clamp(1.9rem, 4.1vw, 2.85rem)', marginBottom: '1.15rem', lineHeight: 1.2 }}>
                {cityData.h1}
              </h1>

              <p style={{ fontSize: '1.08rem', color: 'rgba(255,255,255,0.95)', marginBottom: '0.95rem', lineHeight: 1.75 }}>
                {cityData.intro}
              </p>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.86)', marginBottom: '1.75rem', lineHeight: 1.72 }}>
                {cityData.introSecond}
              </p>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.4rem' }}>
                <Link
                  href="/devis-installation-climatisation"
                  className="btn"
                  style={{
                    background: '#FF6B00',
                    color: 'white',
                    border: 'none',
                    padding: '0.92rem 1.55rem',
                    fontSize: '0.99rem',
                    fontWeight: 700,
                  }}
                >
                  Étude &amp; Devis Gratuit à Domicile
                </Link>
                <Link
                  href="/reservation-en-ligne"
                  className="btn"
                  style={{
                    background: '#48BB78',
                    color: 'white',
                    border: 'none',
                    padding: '0.92rem 1.55rem',
                    fontSize: '0.99rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Calendar size={17} />
                  Entretien en ligne (dès 156 € TTC)
                </Link>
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
                    padding: '0.92rem 1.35rem',
                    fontSize: '0.99rem',
                    fontWeight: 700,
                  }}
                >
                  <Phone size={17} style={{ color: '#0091DA' }} />
                  04 13 41 49 01
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <GainableVerifiedBadge compact nofollow />
                <span style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.88)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ShieldCheck size={16} style={{ color: '#48BB78' }} />
                  Capacité fluides frigorigènes &amp; Décennale • Atelier à Miramas
                </span>
              </div>
            </div>

            {/* Figure Héro avec alt + légende visible propre à la ville */}
            <div style={{ flex: '1 1 430px' }}>
              <EditorialFigure figure={cityData.heroFigure} priority darkCaption />
            </div>
          </div>

          {/* Bandeau de repères techniques locaux propres à la commune */}
          {cityData.keyMetrics.length > 0 && (
            <div
              style={{
                marginTop: '2.25rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '0.9rem',
              }}
            >
              {cityData.keyMetrics.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(15, 23, 42, 0.48)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: '0.8rem',
                    padding: '0.9rem 1.1rem',
                  }}
                >
                  <span style={{ display: 'block', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#BAE6FD', marginBottom: '0.25rem', fontWeight: 700 }}>
                    {m.label}
                  </span>
                  <strong style={{ fontSize: '0.96rem', color: 'white', lineHeight: 1.4, display: 'block' }}>
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Synthèse locale & Liens vers sous-pages dédiées (textes 100 % spécifiques sur chacun des 10 pôles) */}
      <section style={{ background: '#F8FAFC', padding: '2.5rem 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div
            style={{
              background: variant === 'heritage-stone' ? '#FFFBEB' : '#EFF6FF',
              borderLeft: variant === 'heritage-stone' ? '5px solid #D97706' : '5px solid #0091DA',
              padding: '1.45rem 1.7rem',
              borderRadius: '0.85rem',
              marginBottom: isMajorPole && cityData.subpageHooks ? '1.65rem' : 0,
            }}
          >
            <p style={{ margin: 0, fontSize: '1.01rem', lineHeight: 1.75, color: '#0F172A' }}>
              <strong>Synthèse terrain — {cityData.name} ({cityData.zip}) :</strong> {cityData.summaryCapsule}
            </p>
          </div>

          {isMajorPole && cityData.subpageHooks && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
              <Link
                href={`/${ville}/gainable`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.45rem',
                  background: 'white',
                  borderRadius: '0.9rem',
                  border: '1px solid #BAE6FD',
                  textDecoration: 'none',
                  color: '#0F172A',
                  boxShadow: '0 4px 10px rgba(0, 145, 218, 0.06)',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', color: '#0091DA' }}>
                    Étude Aéraulique &amp; Zoning — {cityData.name}
                  </span>
                  <h2 style={{ fontSize: '1.2rem', margin: '0.35rem 0 0.5rem', color: '#0F172A' }}>
                    {cityData.subpageHooks.gainableTitle}
                  </h2>
                  <p style={{ fontSize: '0.92rem', color: '#475569', margin: '0 0 0.9rem', lineHeight: 1.6 }}>
                    {cityData.subpageHooks.gainableSummary}
                  </p>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#0091DA', fontWeight: 700, fontSize: '0.9rem' }}>
                  Lire le guide Gainable {cityData.name} <ArrowRight size={15} />
                </span>
              </Link>

              <Link
                href={`/${ville}/entretien`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.45rem',
                  background: 'white',
                  borderRadius: '0.9rem',
                  border: '1px solid #BBF7D0',
                  textDecoration: 'none',
                  color: '#0F172A',
                  boxShadow: '0 4px 10px rgba(72, 187, 120, 0.08)',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', color: '#15803D' }}>
                    Maintenance &amp; Décret 2020-912 — {cityData.name}
                  </span>
                  <h2 style={{ fontSize: '1.2rem', margin: '0.35rem 0 0.5rem', color: '#0F172A' }}>
                    {cityData.subpageHooks.entretienTitle}
                  </h2>
                  <p style={{ fontSize: '0.92rem', color: '#475569', margin: '0 0 0.9rem', lineHeight: 1.6 }}>
                    {cityData.subpageHooks.entretienSummary}
                  </p>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#15803D', fontWeight: 700, fontSize: '0.9rem' }}>
                  Consulter le protocole Entretien {cityData.name} <ArrowRight size={15} />
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Corps Éditorial à Rythme Différencié selon l'Archétype de la Ville */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3.75rem' }}>
            {/* Archétype Urban Pole : Tableau Quartiers d'entrée -> Sections profondes -> Étude de cas */}
            {variant === 'urban-pole' && (
              <>
                <LocalDataTableBlock table={cityData.localTable} accentColor={tableHeaderColor} />
                {cityData.deepSections.map((sec, idx) => (
                  <DeepSectionRenderer key={idx} sec={sec} index={idx} />
                ))}
                <FieldCaseCard cs={cityData.fieldCaseStudy} />
              </>
            )}

            {/* Archétype Heritage Stone : Chapitres Patrimoine -> Tableau Bâti Ancien au centre -> Suite Chapitres -> Cas Terrain */}
            {variant === 'heritage-stone' && (
              <>
                {firstHalfSections.map((sec, idx) => (
                  <DeepSectionRenderer key={idx} sec={sec} index={idx} />
                ))}
                <LocalDataTableBlock table={cityData.localTable} accentColor={tableHeaderColor} />
                {secondHalfSections.map((sec, idx) => (
                  <DeepSectionRenderer key={idx + 2} sec={sec} index={idx + 2} />
                ))}
                <FieldCaseCard cs={cityData.fieldCaseStudy} />
              </>
            )}

            {/* Archétype Villa Pinewood : Chapitre 1 (Inertie/Villas) -> Tableau Dimensionnement -> Chapitre 2 -> Cas Terrain -> Suite Chapitres */}
            {variant === 'villa-pinewood' && (
              <>
                {cityData.deepSections[0] && <DeepSectionRenderer sec={cityData.deepSections[0]} index={0} />}
                <LocalDataTableBlock table={cityData.localTable} accentColor={tableHeaderColor} />
                {cityData.deepSections[1] && <DeepSectionRenderer sec={cityData.deepSections[1]} index={1} />}
                <FieldCaseCard cs={cityData.fieldCaseStudy} />
                {cityData.deepSections.slice(2).map((sec, idx) => (
                  <DeepSectionRenderer key={idx + 2} sec={sec} index={idx + 2} />
                ))}
              </>
            )}

            {/* Archétype Crau Mistral Durance : Cas Terrain & Climat en amont -> Chapitres Techniques -> Tableau -> Fin */}
            {variant === 'crau-mistral-durance' && (
              <>
                {firstHalfSections.map((sec, idx) => (
                  <DeepSectionRenderer key={idx} sec={sec} index={idx} />
                ))}
                <FieldCaseCard cs={cityData.fieldCaseStudy} />
                <LocalDataTableBlock table={cityData.localTable} accentColor={tableHeaderColor} />
                {secondHalfSections.map((sec, idx) => (
                  <DeepSectionRenderer key={idx + 2} sec={sec} index={idx + 2} />
                ))}
              </>
            )}

            {/* Bloc Avis Google Vérifié (uniquement l'avis réel de la commune s'il existe, sinon bandeau vérifié sans doublon) */}
            {cityData.verifiedLocalReview ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '1.75rem',
                  alignItems: 'center',
                  padding: '2rem',
                  background: '#F8FAFC',
                  borderRadius: '1.1rem',
                  border: '1px solid #E2E8F0',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', gap: '0.18rem' }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={18} fill="#FBBC04" color="#FBBC04" />
                      ))}
                    </div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#006BA6', background: '#E0F2FE', padding: '0.22rem 0.65rem', borderRadius: '999px' }}>
                      Avis client vérifié à {cityData.name}
                    </span>
                  </div>
                  <p style={{ fontSize: '1.02rem', fontStyle: 'italic', color: '#0F172A', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                    &ldquo;{cityData.verifiedLocalReview.text}&rdquo;
                  </p>
                  <strong style={{ fontSize: '0.92rem', color: '#0F172A' }}>{cityData.verifiedLocalReview.author}</strong>
                  <span style={{ fontSize: '0.84rem', color: '#64748B', marginLeft: '0.5rem' }}>
                    — {cityData.verifiedLocalReview.context}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <GainableVerifiedBadge nofollow />
                  <a
                    href="https://share.google/sLKMxADrGA36sYOhR"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0091DA', textDecoration: 'underline' }}
                  >
                    Consulter l&apos;ensemble de nos +215 avis 5★ sur Google Business ↗
                  </a>
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1.25rem',
                  padding: '1.6rem 2rem',
                  background: '#F8FAFC',
                  borderRadius: '1rem',
                  border: '1px solid #E2E8F0',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={17} fill="#FBBC04" color="#FBBC04" />
                    ))}
                    <strong style={{ color: '#0F172A', fontSize: '0.96rem' }}>5,0 / 5 sur plus de 215 avis clients vérifiés</strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569' }}>
                    Entreprise artisanale basée à Miramas (SIREN 909 266 256) • Interventions sans sous-traitance sur {cityData.name} ({cityData.zip}).
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <GainableVerifiedBadge compact nofollow />
                  <a
                    href="https://share.google/sLKMxADrGA36sYOhR"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0091DA', textDecoration: 'underline' }}
                  >
                    Lire les avis Google ↗
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ approfondie propre à la commune */}
      <section className="section-padding" style={{ background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
        <div className="container" style={{ maxWidth: '920px' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.85rem', color: '#0F172A', marginBottom: '2.1rem', lineHeight: 1.3 }}>
            {faqHeading}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cityData.faq.map((item, idx) => (
              <div key={idx} style={{ background: 'white', padding: '1.5rem 1.65rem', borderRadius: '0.85rem', border: '1px solid #E2E8F0' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#006BA6', marginBottom: '0.55rem', lineHeight: 1.4 }}>{item.q}</h3>
                <p style={{ color: '#334155', margin: 0, lineHeight: 1.75, fontSize: '0.98rem' }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maillage Sémantique : Dossiers d'artisan pertinents & Communes limitrophes */}
      <section style={{ background: 'white', padding: '3rem 0', borderTop: '1px solid #E2E8F0' }}>
        <div className="container" style={{ maxWidth: '1080px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.16rem', color: '#0F172A', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={19} style={{ color: '#0091DA' }} />
                Dossiers techniques liés à votre habitat à {cityData.name}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {cityData.relatedGuides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/blog/${g.slug}`}
                      style={{
                        display: 'block',
                        padding: '0.82rem 1rem',
                        background: '#F8FAFC',
                        borderRadius: '0.65rem',
                        border: '1px solid #E2E8F0',
                        color: '#006BA6',
                        fontWeight: 600,
                        textDecoration: 'none',
                        fontSize: '0.93rem',
                      }}
                    >
                      {g.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1.16rem', color: '#0F172A', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={19} style={{ color: '#FF6B00' }} />
                Secteurs voisins couverts depuis Miramas
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {cityData.nearbyCommunes.map((nc) => (
                  <li key={nc.slug}>
                    <Link
                      href={`/${nc.slug}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.82rem 1rem',
                        background: '#F8FAFC',
                        borderRadius: '0.65rem',
                        border: '1px solid #E2E8F0',
                        color: '#0F172A',
                        textDecoration: 'none',
                        fontSize: '0.92rem',
                      }}
                    >
                      <strong style={{ color: '#0091DA' }}>{nc.name}</strong>
                      <span style={{ color: '#64748B', fontSize: '0.83rem' }}>{nc.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final personnalisé */}
      <section className="section-padding" style={{ background: '#0F172A', textAlign: 'center', color: 'white' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.95rem', color: 'white', lineHeight: 1.3 }}>{cityData.ctaTitle}</h2>
          <p style={{ fontSize: '1.06rem', marginBottom: '2rem', color: 'rgba(255,255,255,0.88)', lineHeight: 1.7 }}>
            {cityData.ctaSubtitle}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              href="/devis-installation-climatisation"
              className="btn btn-primary"
              style={{ background: '#FF6B00', border: 'none', padding: '1rem 1.9rem', fontSize: '1.04rem', fontWeight: 700 }}
            >
              Demander ma Visite Technique Gratuite
            </Link>
            <Link
              href="/reservation-en-ligne"
              className="btn"
              style={{ background: '#48BB78', color: 'white', border: 'none', padding: '1rem 1.9rem', fontSize: '1.04rem', fontWeight: 700 }}
            >
              Réserver un Entretien ou Diagnostic en Ligne
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
