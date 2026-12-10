import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';
import { CITIES_SLUGS, SERVICES_SLUGS, unslugify, formatServiceName } from '@/lib/seo-data';
import { getCityData } from '@/data/cities';
import { getSeoVariations } from '@/lib/spintax';
import { getSeoAlternates, getSeoDomain } from '@/lib/seo-url';

interface PageProps {
    params: Promise<{ ville: string; service: string }>;
}

export const revalidate = 86400;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { ville, service } = await params;

    if (!CITIES_SLUGS.includes(ville) || !SERVICES_SLUGS.includes(service)) {
        return { title: "Air G Énergie" };
    }

    const cityData = getCityData(ville);
    const cityName = cityData?.name || unslugify(ville);
    const serviceName = formatServiceName(service);
    const spine = getSeoVariations(ville, service);

    const alternates = await getSeoAlternates(`/${ville}/${service}`);

    const titleMap: Record<string, string> = {
        'entretien': `Entretien Clim ${cityName} dès 156€ | Air G Énergie`,
        'climatisation': `Installateur Clim ${cityName} RGE | Air G Énergie`,
        'pompe-a-chaleur': `Pompe à Chaleur ${cityName} RGE | Air G Énergie`,
        'gainable': `Clim Gainable ${cityName} Airzone | Air G Énergie`,
        'drv-cta': `Clim Pro VRV/DRV ${cityName} | Air G Énergie`,
    };
    const customTitle = titleMap[service] || `${serviceName} ${cityName} | Air G Énergie`;

    const isEntretien = service === 'entretien';
    const customDesc = isEntretien
        ? `Entretien climatisation, gainable et PAC à ${cityName} dès 156€ TTC. Désinfection biocide, contrôle fluide et attestation Cerfa (Décret 2020-912). RDV en ligne sous 48h.`
        : `Installation et dépannage ${serviceName.toLowerCase()} à ${cityName} par Air G Énergie, artisan certifié RGE QualiPAC. Daikin, Mitsubishi, Airzone. Étude thermique & devis gratuit sous 48h.`;

    return {
        title: customTitle,
        description: customDesc,
        alternates,
        openGraph: {
            title: customTitle,
            description: customDesc,
            url: alternates.canonical,
            siteName: "Air G Énergie",
            locale: "fr_FR",
            type: "website",
        }
    };
}

export default async function DynamicSeoMatrixPage({ params }: PageProps) {
    const { ville, service } = await params;

    // Validate slugs to avoid rendering for invalid combinations
    if (!CITIES_SLUGS.includes(ville) || !SERVICES_SLUGS.includes(service)) {
        return notFound();
    }

    const cityData = getCityData(ville);
    const cityName = cityData?.name || unslugify(ville);
    const serviceName = formatServiceName(service);
    const spine = getSeoVariations(ville, service);

    const h1Map: Record<string, string> = {
        'entretien': `Entretien Climatisation & Pompe à Chaleur à ${cityName}`,
        'climatisation': `Installation Climatisation Réversible RGE à ${cityName}`,
        'pompe-a-chaleur': `Installation Pompe à Chaleur Air/Eau RGE à ${cityName}`,
        'gainable': `Installation Climatisation Gainable Airzone à ${cityName}`,
        'drv-cta': `Climatisation Tertiaire VRV / DRV & CTA à ${cityName}`,
    };
    const exactH1 = h1Map[service] || spine.heroTitle;

    const domain = await getSeoDomain();

    // Schema Service + BreadcrumbList + FAQPage (Siège réel Miramas via #organization, ville cible dans areaServed)
    const localFaqItems = service === 'entretien'
        ? [
            {
                q: `Quel est le prix d'un entretien de climatisation à ${cityName} ?`,
                a: `Chez Air G Énergie, l'entretien préventif mono-split à ${cityName} est à 156 € TTC, le curatif vapeur 100 °C à 192 € TTC, le gainable à 220 € TTC et la pompe à chaleur Air/Eau à 270 € TTC, déplacement et attestation Cerfa (Décret 2020-912) inclus.`
            },
            {
                q: `Sous quel délai intervenez-vous pour entretenir une climatisation à ${cityName} ?`,
                a: `Basés à Miramas (Bouches-du-Rhône), nos techniciens frigoristes certifiés interviennent sous 48h à ${cityName}. Vous pouvez réserver votre créneau directement en ligne sur www.airgenergie.fr/reservation-en-ligne.`
            },
            {
                q: `Remettez-vous une attestation d'entretien officielle à ${cityName} ?`,
                a: `Oui. Chaque visite d'entretien à ${cityName} donne lieu à la remise immédiate de l'attestation officielle conforme au Décret n° 2020-912, exigée par les assurances et les constructeurs (Daikin, Mitsubishi Electric, Toshiba, Hitachi, Atlantic).`
            },
            ...(cityData?.faq?.slice(0, 2) || [])
        ]
        : [
            {
                q: `Qui choisir pour installer une climatisation ou PAC RGE à ${cityName} ?`,
                a: `Air G Énergie (SARL, SIREN 909 266 256, basée à Miramas) est un artisan frigoriste certifié RGE QualiPAC et titulaire de l'attestation de capacité fluides frigorigènes. Nous intervenons à ${cityName} pour l'étude thermique gratuite, la pose et la mise en service sans sous-traitance.`
            },
            ...(cityData?.faq?.slice(0, 4) || [])
        ];

    const schemaCityService = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                "name": `${exactH1} — Air G Énergie`,
                "serviceType": serviceName,
                "url": `${domain}/${ville}/${service}`,
                "provider": { "@id": `${domain}/#organization` },
                "areaServed": {
                    "@type": "City",
                    "name": cityName
                }
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": domain },
                    { "@type": "ListItem", "position": 2, "name": cityName, "item": `${domain}/${ville}` },
                    { "@type": "ListItem", "position": 3, "name": serviceName, "item": `${domain}/${ville}/${service}` }
                ]
            },
            ...(localFaqItems.length > 0 ? [{
                "@type": "FAQPage",
                "mainEntity": localFaqItems.map((item) => ({
                    "@type": "Question",
                    "name": item.q,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": item.a
                    }
                }))
            }] : [])
        ]
    };

    return (
        <div className="city-service-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaCityService) }}
            />

            {/* Breadcrumbs */}
            <nav style={{ background: '#F8FAFC', padding: '1rem 0', borderBottom: '1px solid #E2E8F0' }}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                        <Link href="/" style={{ color: 'var(--primary-blue)', textDecoration: 'none' }}>Accueil</Link>
                        <span>›</span>
                        <Link href={`/${ville}`} style={{ color: 'var(--primary-blue)', textDecoration: 'none' }}>{cityName}</Link>
                        <span>›</span>
                        <span style={{ color: 'var(--text-dark)', fontWeight: '500' }}>{serviceName}</span>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section style={{
                position: 'relative',
                minHeight: '400px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    opacity: 0.1,
                    backgroundImage: 'url(/images/hero-technician-ac.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }} />
                <div className="container" style={{
                    position: 'relative',
                    padding: '4rem 0',
                    zIndex: 1
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#FF6B00' }}>
                        <MapPin size={20} />
                        <span style={{ textTransform: 'uppercase', fontWeight: 'bold', fontSize: '0.9rem' }}>Zone d'intervention : {cityName}</span>
                    </div>
                    <h1 style={{ color: 'white', fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', marginBottom: '1.5rem', maxWidth: '800px', lineHeight: '1.2' }}>
                        {exactH1}
                    </h1>
                    <p style={{ maxWidth: '700px', fontSize: '1.125rem', color: 'rgba(255,255,255,0.95)', marginBottom: '2rem', lineHeight: '1.7' }}>
                        {spine.heroSubtitle}
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {service === 'entretien' ? (
                            <Link href="/reservation-en-ligne" className="btn" style={{ background: '#FF6B00', color: 'white', border: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 14px rgba(255, 107, 0, 0.4)' }}>
                                📅 Réserver en ligne (dès 156€)
                            </Link>
                        ) : null}
                        <a href="tel:0413414901" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: service === 'entretien' ? 'rgba(255,255,255,0.15)' : '#FF6B00', border: 'none' }}>
                            <Phone size={20} />
                            04 13 41 49 01
                        </a>
                        <Link href="/contact" className="btn" style={{ background: 'white', color: 'var(--primary-blue)', border: 'none' }}>
                            Demander un Devis
                        </Link>
                    </div>
                </div>
            </section>

            {/* Spintax + GEO Citable Content Section */}
            <section className="section-padding" style={{ background: 'white' }}>
                <div className="container" style={{ maxWidth: '900px' }}>
                    {/* Bloc Réponse Directe GEO (55 mots — citable tel quel par ChatGPT / AI Overviews) */}
                    <div style={{ padding: '1.5rem 1.75rem', background: '#EFF6FF', borderRadius: '0.85rem', borderLeft: '5px solid #0091DA', marginBottom: '2rem' }}>
                        <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: '1.75', color: '#0F172A' }}>
                            {service === 'entretien' ? (
                                <>
                                    <strong>En bref :</strong> Pour l&apos;entretien de votre climatisation ou pompe à chaleur à <strong>{cityName}</strong>, <strong>Air G Énergie</strong> (artisan frigoriste certifié RGE QualiPAC à Miramas, SIREN 909 266 256) intervient sous <strong>48h</strong> dès <strong>156 € TTC</strong> (nettoyage biocide ou vapeur 100 °C, contrôle fluide frigorigène et remise immédiate de l&apos;<strong>attestation Cerfa Décret n° 2020-912</strong>).
                                </>
                            ) : (
                                <>
                                    <strong>En bref :</strong> Pour votre projet de <strong>{serviceName.toLowerCase()}</strong> à <strong>{cityName}</strong>, <strong>Air G Énergie</strong> (artisan certifié <strong>RGE QualiPAC</strong> à Miramas, garantie décennale) réalise votre étude thermique gratuite sous 48h et pose sans sous-traitance les gammes Daikin, Mitsubishi Electric, Hitachi et Airzone, éligibles aux aides MaPrimeRénov&apos; et CEE.
                                </>
                            )}
                        </p>
                    </div>

                    <div style={{ padding: '2rem', background: '#F8FAFC', borderRadius: '1rem', borderLeft: '5px solid var(--primary-blue)' }}>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Expertise Locale sur {cityName}</h2>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-gray)', marginBottom: '1.5rem' }}>
                            {cityData ? (service === 'entretien' ? `${cityData.intro} ${cityData.txt_maintenance}` : `${cityData.intro} ${cityData.txt_install}`) : spine.geoContext}
                        </p>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            {spine.benefits.map((benefit, idx) => (
                                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                    <CheckCircle size={24} style={{ color: 'var(--primary-blue)', flexShrink: 0 }} />
                                    <p style={{ color: 'var(--text-dark)', fontWeight: '500', margin: 0 }}>{benefit}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bloc Tarifs Entretien & Réservation Directe (Enrichit le contenu utile + maillage fort vers /reservation-en-ligne) */}
                    <div style={{ marginTop: '2.5rem', padding: '2rem', background: '#F0F9FF', borderRadius: '1rem', border: '1px solid #BAE6FD' }}>
                        <h2 style={{ fontSize: '1.5rem', color: '#0F172A', fontWeight: '800', marginBottom: '0.75rem' }}>
                            Tarifs d&apos;entretien &amp; dépannage à {cityName} (TTC — Attestation Cerfa incluse)
                        </h2>
                        <p style={{ fontSize: '0.98rem', color: '#334155', lineHeight: '1.7', marginBottom: '1.25rem' }}>
                            Conformément au <strong>décret n° 2020-912</strong>, l&apos;entretien des systèmes thermodynamiques de 4 à 70 kW est obligatoire au moins tous les 2 ans. Nos frigoristes certifiés RGE QualiPAC basés à Miramas interviennent sous 48h à <strong>{cityName}</strong> à tarifs transparents :
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.65rem', fontSize: '0.92rem', color: '#0F172A' }}>
                            <li>• <Link href="/reservation-en-ligne/preventive" style={{ color: '#0077B6', fontWeight: '700' }}>Entretien Mono-Split préventif</Link> : <strong>156 € TTC</strong></li>
                            <li>• <Link href="/reservation-en-ligne/curative" style={{ color: '#0077B6', fontWeight: '700' }}>Curatif vapeur 100°C</Link> : <strong>192 € TTC</strong></li>
                            <li>• <Link href="/reservation-en-ligne/gainable" style={{ color: '#0077B6', fontWeight: '700' }}>Entretien Gainable &amp; Airzone</Link> : <strong>220 € TTC</strong></li>
                            <li>• <Link href="/reservation-en-ligne/double-split" style={{ color: '#0077B6', fontWeight: '700' }}>Entretien Bi-Split</Link> : <strong>270 € TTC</strong></li>
                            <li>• <Link href="/reservation-en-ligne/pac-air-eau" style={{ color: '#0077B6', fontWeight: '700' }}>Entretien PAC Air/Eau</Link> : <strong>270 € TTC</strong></li>
                            <li>• <Link href="/reservation-en-ligne/entretien-vmc" style={{ color: '#0077B6', fontWeight: '700' }}>Entretien annuel VMC</Link> : <strong>230 € TTC</strong></li>
                        </ul>
                        <Link href="/reservation-en-ligne" className="btn btn-primary" style={{ background: '#48BB78', border: 'none', fontWeight: '700' }}>
                            Réserver un créneau en ligne à {cityName} →
                        </Link>
                    </div>

                    {/* FAQ Locale Visible (alignée avec FAQPage JSON-LD) */}
                    {localFaqItems.length > 0 && (
                        <div style={{ marginTop: '2.5rem' }}>
                            <h2 style={{ fontSize: '1.6rem', color: '#0F172A', fontWeight: '800', marginBottom: '1.25rem' }}>
                                Questions fréquentes — {serviceName} à {cityName}
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {localFaqItems.map((item, idx) => (
                                    <div key={idx} style={{ padding: '1.25rem 1.5rem', background: '#F8FAFC', borderRadius: '0.75rem', border: '1px solid #E2E8F0' }}>
                                        <h3 style={{ fontSize: '1.08rem', color: '#0F172A', fontWeight: '700', marginBottom: '0.5rem' }}>{item.q}</h3>
                                        <p style={{ fontSize: '0.96rem', color: '#475569', lineHeight: '1.7', margin: 0 }}>{item.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Maillage Interne Local (Services & Guide Décret 2020-912) */}
                    <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: '#F8FAFC', borderRadius: '0.85rem', border: '1px solid #E2E8F0' }}>
                        <h3 style={{ fontSize: '1.1rem', color: '#0F172A', fontWeight: '700', marginBottom: '0.85rem' }}>
                            Nos autres prestations à {cityName} &amp; guides utiles
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', fontSize: '0.9rem' }}>
                            <Link href={`/${ville}`} style={{ padding: '0.45rem 0.85rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: '600' }}>Hub {cityName}</Link>
                            {service !== 'entretien' && <Link href={`/${ville}/entretien`} style={{ padding: '0.45rem 0.85rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: '600' }}>Entretien Clim {cityName}</Link>}
                            {service !== 'climatisation' && <Link href={`/${ville}/climatisation`} style={{ padding: '0.45rem 0.85rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: '600' }}>Installation Clim {cityName}</Link>}
                            {service !== 'gainable' && <Link href={`/${ville}/gainable`} style={{ padding: '0.45rem 0.85rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: '600' }}>Gainable Airzone {cityName}</Link>}
                            {service !== 'pompe-a-chaleur' && <Link href={`/${ville}/pompe-a-chaleur`} style={{ padding: '0.45rem 0.85rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: '600' }}>Pompe à Chaleur {cityName}</Link>}
                            <Link href="/blog/decret-2020-912-entretien-climatisation-obligatoire-cerfa" style={{ padding: '0.45rem 0.85rem', background: 'white', border: '1px solid #CBD5E1', borderRadius: '999px', color: '#0077B6', textDecoration: 'none', fontWeight: '600' }}>Guide Décret 2020-912 &amp; Cerfa</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Callout */}
            <section className="section-padding" style={{ background: 'var(--bg-light)', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>{spine.trustCallout}</h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-gray)', marginBottom: '2rem' }}>
                        Notre équipe de techniciens frigoristes certifiés est prête à intervenir.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        {service === 'entretien' ? (
                            <Link href="/reservation-en-ligne" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem', background: '#FF6B00', border: 'none', boxShadow: '0 4px 14px rgba(255, 107, 0, 0.4)' }}>
                                📅 Réserver mon entretien à {cityName} (dès 156€)
                            </Link>
                        ) : null}
                        <Link href="/contact" className="btn" style={{ fontSize: '1.1rem', padding: '1rem 2rem', background: service === 'entretien' ? '#FFFFFF' : 'var(--primary-blue)', color: service === 'entretien' ? 'var(--text-dark)' : 'white', border: service === 'entretien' ? '1px solid #CBD5E1' : 'none' }}>
                            Demander un devis gratuit
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
