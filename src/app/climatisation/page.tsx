import ZigZagSection from '../../components/ui/ZigZagSection';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, CheckCircle, Award, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { getSeoAlternates } from '@/lib/seo-url';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';
import styles from '@/components/ui/ServicePage.module.css';

export async function generateMetadata(): Promise<Metadata> {
    const alternates = await getSeoAlternates('/climatisation');
    return {
        title: "Climatisation Réversible Bouches-du-Rhône (13) | Pose & Prix",
        description: "Installation climatisation réversible (split, multi-split, console, gainable) dans les Bouches-du-Rhône. Expert Certifié, devis gratuit. Entretien dès 156€ TTC.",
        alternates,
    };
}

export default function ClimatisationPage() {
    return (
        <div>
            {/* Hero Service — Design 2 colonnes illustré, texte SEO 100% préservé */}
            <section className={styles.serviceHero}>
                <div className="container">
                    <div className={styles.heroGrid}>
                        <div>
                            <span className={styles.eyebrow}>
                                <ShieldCheck size={15} />
                                Climatisation Réversible &bull; Bouches-du-Rhône (13)
                            </span>
                            <h1 className={styles.heroTitle}>Installation de Climatisation Réversible en Bouches-du-Rhône</h1>
                            <p className={styles.heroLead}>
                                Profitez de votre logement toute l&apos;année, été comme hiver. Pose et entretien par un expert frigoriste certifié &amp; Expert Vérifié Gainable.fr intervenant sous 48h.
                            </p>
                            <div className={styles.ctaGroup}>
                                <Link href="/contact" className="btn btn-primary">
                                    Obtenir mon devis gratuit
                                </Link>
                                <Link href="/reservation-en-ligne" className="btn btn-surface">
                                    <Calendar size={17} />
                                    Entretien Clim (dès 156&nbsp;€&nbsp;TTC)
                                </Link>
                            </div>
                            <div className={styles.trustRow}>
                                <span className={styles.trustBadge}>
                                    <CheckCircle size={16} style={{ color: 'var(--success)' }} />
                                    Étude thermique gratuite sous 24h
                                </span>
                                <span className={styles.trustBadge}>
                                    <Award size={16} style={{ color: 'var(--primary-blue)' }} />
                                    Daikin &bull; Mitsubishi &bull; Toshiba &bull; Atlantic
                                </span>
                            </div>
                            <div style={{ marginTop: '1rem' }}>
                                <GainableVerifiedBadge compact />
                            </div>
                        </div>

                        <div className={styles.heroVisualCard}>
                            <Image
                                src="/images/ac-unit.png"
                                alt="Installation de climatisation réversible murale dans un salon lumineux"
                                fill
                                priority
                                sizes="(max-width: 992px) 100vw, 520px"
                                style={{ objectFit: 'cover' }}
                            />
                            <div className={styles.heroVisualCaption}>
                                <div>
                                    <div className={styles.captionTitle}>Split Mural, Console, Multi-Split &amp; Gainable</div>
                                    <div className={styles.captionSub}>Expert Certifié &amp; Garantie Décennale sur tout le 13</div>
                                </div>
                                <span className={styles.captionTag}>A+++ Inverter</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction Section - Why Reversible AC */}
            <section className="section-padding" style={{ background: 'white' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <h2 className="text-center" style={{ marginBottom: '2rem' }}>Pourquoi choisir la climatisation réversible en Provence ?</h2>

                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--text-gray)' }}>
                            Avec des étés qui dépassent régulièrement les 35°C à <Link href="/miramas" style={{ color: 'var(--primary-blue)', textDecoration: 'underline' }}>Miramas</Link>, <Link href="/salon-de-provence" style={{ color: 'var(--primary-blue)', textDecoration: 'underline' }}>Salon-de-Provence</Link> ou <Link href="/istres" style={{ color: 'var(--primary-blue)', textDecoration: 'underline' }}>Istres</Link>, la climatisation n&apos;est plus un luxe mais une nécessité pour votre confort quotidien. Mais pourquoi se limiter au rafraîchissement quand vous pouvez aussi chauffer votre logement en hiver ?
                        </p>

                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem', color: 'var(--text-gray)' }}>
                            La <strong>climatisation réversible</strong> (aussi appelée <Link href="/pompe-a-chaleur" style={{ color: 'var(--primary-blue)', textDecoration: 'underline' }}>pompe à chaleur air-air</Link>) est une solution 2-en-1 qui rafraîchit l&apos;été et chauffe l&apos;hiver. Avec un coefficient de performance (COP) pouvant atteindre 4, elle produit 4 fois plus d&apos;énergie qu&apos;elle n&apos;en consomme. Résultat : <strong>jusqu&apos;à 60% d&apos;économies</strong> par rapport à des radiateurs électriques classiques.
                        </p>

                        <div style={{
                            background: 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)',
                            padding: '2rem',
                            borderRadius: '1rem',
                            color: 'white',
                            marginBottom: '1rem'
                        }}>
                            <h3 style={{ color: 'white', marginBottom: '1rem' }}>Les avantages de la climatisation réversible</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start' }}>
                                    <span style={{ marginRight: '0.75rem', fontSize: '1.2rem' }}>✓</span>
                                    <span><strong>Confort été/hiver</strong> : Une seule installation pour toute l&apos;année</span>
                                </li>
                                <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start' }}>
                                    <span style={{ marginRight: '0.75rem', fontSize: '1.2rem' }}>✓</span>
                                    <span><strong>Économies d&apos;énergie</strong> : Jusqu&apos;à 60% de réduction sur votre facture de chauffage</span>
                                </li>
                                <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start' }}>
                                    <span style={{ marginRight: '0.75rem', fontSize: '1.2rem' }}>✓</span>
                                    <span><strong>Installation rapide</strong> : Généralement 1 journée pour un split mural</span>
                                </li>
                                <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start' }}>
                                    <span style={{ marginRight: '0.75rem', fontSize: '1.2rem' }}>✓</span>
                                    <span><strong>Adaptation aux canicules provençales</strong> : Fraîcheur stable même lors des nuits tropicales à plus de 25°C</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start' }}>
                                    <span style={{ marginRight: '0.75rem', fontSize: '1.2rem' }}>✓</span>
                                    <span><strong>Silencieux</strong> : Mode nuit à partir de 19 dB (moins qu&apos;un chuchotement)</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Guide: Which AC for your home — Cartes illustrées avec photos + texte SEO 100% préservé */}
            <section className="section-padding" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
                <div className="container">
                    <h2 className="text-center" style={{ marginBottom: '2.5rem' }}>Quelle climatisation pour votre logement ?</h2>

                    <div className={styles.photoGrid3}>
                        <div className={styles.illustratedCard}>
                            <div className={styles.cardImgWrap}>
                                <Image
                                    src="/images/real-split-mural-daikin.jpg"
                                    alt="Unité murale Daikin installée par Air G Énergie"
                                    fill
                                    sizes="(max-width: 992px) 100vw, 360px"
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.cardBody}>
                                <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>Appartement (50-80m²)</h3>
                                <p style={{ marginBottom: '0.75rem', color: 'var(--text-gray)' }}>
                                    <strong>Solution recommandée :</strong> Split mural ou console
                                </p>
                                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: 0 }}>
                                    Installation simple et rapide. Idéal pour climatiser 1 à 2 pièces principales (salon + chambre). Budget indicatif : 2 500€ à 4 500€ TTC installé.
                                </p>
                            </div>
                        </div>

                        <div className={styles.illustratedCard}>
                            <div className={styles.cardImgWrap}>
                                <Image
                                    src="/images/real-outdoor-units-daikin.jpg"
                                    alt="Groupes extérieurs Daikin R32 installés en façade en Provence"
                                    fill
                                    sizes="(max-width: 992px) 100vw, 360px"
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.cardBody}>
                                <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>Maison (100-150m²)</h3>
                                <p style={{ marginBottom: '0.75rem', color: 'var(--text-gray)' }}>
                                    <strong>Solution recommandée :</strong> Multi-split ou gainable
                                </p>
                                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: 0 }}>
                                    Multi-split pour 3-4 pièces avec un seul groupe extérieur. <Link href="/gainable" style={{ color: 'var(--primary-blue)', textDecoration: 'underline' }}>Gainable</Link> pour une solution invisible. Budget : 6 000€ à 12 000€ TTC.
                                </p>
                            </div>
                        </div>

                        <div className={styles.illustratedCard}>
                            <div className={styles.cardImgWrap}>
                                <Image
                                    src="/images/gainable-vents.png"
                                    alt="Climatisation gainable invisible avec grilles linéaires au plafond"
                                    fill
                                    sizes="(max-width: 992px) 100vw, 360px"
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.cardBody}>
                                <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>Grande maison (150m²+)</h3>
                                <p style={{ marginBottom: '0.75rem', color: 'var(--text-gray)' }}>
                                    <strong>Solution recommandée :</strong> Gainable avec zoning
                                </p>
                                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: 0 }}>
                                    Système centralisé avec contrôle pièce par pièce. Confort optimal et esthétique préservée. Budget : 10 000€ à 18 000€ TTC selon configuration.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                        <p style={{ fontSize: '1.05rem', color: 'var(--text-gray)', marginBottom: '1.5rem' }}>
                            <strong>Besoin d&apos;un conseil personnalisé ?</strong> Nos techniciens se déplacent gratuitement pour étudier votre projet.
                        </p>
                        <Link href="/contact" className="btn btn-primary">
                            Demander une visite technique gratuite
                        </Link>
                    </div>
                </div>
            </section>

            {/* 1. Split Mural - The Standard Choice */}
            <ZigZagSection
                title="Le Split Mural : L'efficacité immédiate"
                description="Idéal pour équiper une chambre ou un salon sans gros travaux. Le mural s'installe vite et vous offre une fraîcheur instantanée de jour comme de nuit."
                imagePlacement="left"
                imageSrc="/images/split-mural.png"
                imageAlt="Climatisation split mural dans salon moderne"
                features={[
                    "Installation rapide (souvent 1 jour)",
                    "Silencieux (mode nuit ultra-discret)",
                    "Pilotage via télécommande ou Wifi",
                    "Filtres purificateurs d'air inclus"
                ]}
            />

            {/* 2. Console - Discreet like a radiator */}
            <ZigZagSection
                title="La Console : Discrétion façon radiateur"
                description="Vous n'aimez pas voir un appareil en hauteur ? La console basse se pose comme un radiateur classique, s'intégrant parfaitement sous une fenêtre ou dans des combles."
                imagePlacement="right"
                imageSrc="/images/console-ac.png"
                imageAlt="Climatisation console au sol"
                features={[
                    "Flux d'air double (haut/bas) pour un confort homogène",
                    "Parfait pour remplacer des radiateurs électriques",
                    "Design compact et intégration facile",
                    "Performance énergétique élevée (A++)"
                ]}
            />

            {/* 3. Cassette 1 voie - For larger spaces */}
            <ZigZagSection
                title="La Cassette : Pour les grands volumes"
                description="Souvent réservée aux bureaux ou aux très grands séjours avec faux-plafond. Elle libère totalement vos murs pour votre décoration."
                imagePlacement="left"
                imageSrc="/images/cassette-ac.png"
                imageAlt="Climatisation cassette plafond 4 voies"
                features={[
                    "Distribution de l'air à 360° ou 4 voies",
                    "Intégration plafond (gain de place)",
                    "Idéal pour les surfaces ouvertes / Open Space"
                ]}
            />

            {/* 4. Multi-Split - One unit for all */}
            <ZigZagSection
                title="Multi-Split : Tout une maison, un seul moteur"
                description="Équipez 2, 3, 4 ou 5 pièces avec un seul groupe extérieur. Vous préservez l'esthétique de votre façade tout en climatisant l'ensemble de votre foyer."
                imagePlacement="right"
                imageSrc="/images/real-outdoor-units-daikin.jpg"
                imageAlt="Système multi-split avec unités intérieures et extérieures"
                features={[
                    "1 Groupe Extérieur = jusqu'à 5 unités intérieures",
                    "Contrôle individuel de la température par pièce",
                    "Économies d'énergie globales",
                    "Moins d'encombrement sur la terrasse/balcon"
                ]}
            />

            {/* Professional Installation Section */}
            <section className="section-padding" style={{ background: 'white', borderTop: '1px solid #E2E8F0' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <h2 className="text-center" style={{ marginBottom: '2rem' }}>Installation professionnelle : l&apos;importance du dimensionnement</h2>

                        <p style={{ fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--text-gray)' }}>
                            Une climatisation mal dimensionnée peut consommer jusqu&apos;à 30% d&apos;énergie en plus et tomber en panne prématurément. C&apos;est pourquoi chez <strong>AIR G Energie</strong>, nous réalisons systématiquement une <strong>étude thermique gratuite</strong> avant toute installation.
                        </p>

                        <div className={styles.photoGrid3} style={{ marginBottom: '2rem' }}>
                            <div className={styles.infoCard}>
                                <h3 style={{ color: 'var(--primary-blue)', fontSize: '1.2rem', marginBottom: '0.75rem' }}>🏆 Expert Certifié &amp; Gainable.fr</h3>
                                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: 0 }}>
                                    Entreprise titulaire de l&apos;attestation de capacité fluides frigorigènes et reconnue Expert Vérifié Gainable.fr.
                                </p>
                            </div>

                            <div className={styles.infoCard}>
                                <h3 style={{ color: 'var(--primary-blue)', fontSize: '1.2rem', marginBottom: '0.75rem' }}>🛡️ Garantie Décennale</h3>
                                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: 0 }}>
                                    Toutes nos installations sont couvertes par une garantie décennale. Votre investissement est protégé pendant 10 ans.
                                </p>
                            </div>

                            <div className={styles.infoCard}>
                                <h3 style={{ color: 'var(--primary-blue)', fontSize: '1.2rem', marginBottom: '0.75rem' }}>⭐ Marques Premium</h3>
                                <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: 0 }}>
                                    Nous travaillons exclusivement avec des marques reconnues : Daikin, Mitsubishi Electric, Toshiba, Atlantic. Fiabilité garantie.
                                </p>
                            </div>
                        </div>

                        <div style={{ background: '#FFF7ED', padding: '1.5rem', borderRadius: '0.75rem', borderLeft: '4px solid #F59E0B' }}>
                            <h3 style={{ color: '#92400E', marginBottom: '0.75rem' }}>💡 Le saviez-vous ?</h3>
                            <p style={{ color: '#78350F', marginBottom: 0 }}>
                                Une climatisation bien dimensionnée et installée par un professionnel qualifié peut durer <strong>15 à 20 ans</strong>. L&apos;économie réalisée sur votre facture d&apos;énergie permet généralement de rentabiliser l&apos;investissement en <strong>3 à 5 ans</strong>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section — Tous les 6 blocs FAQ SEO conservés à 100% */}
            <section className="section-padding" style={{ backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
                <div className="container">
                    <h2 className="text-center" style={{ marginBottom: '2.5rem' }}>Questions fréquentes sur la climatisation</h2>

                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <div className={styles.faqCard}>
                            <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>Combien coûte une climatisation réversible ?</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.7', marginBottom: 0 }}>
                                Le prix varie selon la configuration réelle du bâti : <strong>2 500€ à 4 500€ TTC</strong> pour un split mural simple, <strong>6 000€ à 12 000€ TTC</strong> pour un multi-split 3-4 pièces, et <strong>10 000€ à 20 000€ TTC</strong> pour une climatisation gainable complète avec régulation multizone Airzone. Ces ordres de grandeur incluent le matériel, le dimensionnement, la pose frigorifique dans les règles de l&apos;art et la mise en service contrôlée.
                            </p>
                        </div>

                        <div className={styles.faqCard}>
                            <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>Quelle puissance pour ma surface ?</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.7', marginBottom: 0 }}>
                                En règle générale, comptez <strong>100 watts par m²</strong> pour une pièce bien isolée (soit 2,5 kW pour 25m²). Mais attention : ce calcul est approximatif. L&apos;orientation, l&apos;isolation, la hauteur sous plafond et le nombre de fenêtres influencent fortement le dimensionnement. C&apos;est pourquoi nous réalisons toujours une visite technique gratuite pour calculer précisément vos besoins.
                            </p>
                        </div>

                        <div className={styles.faqCard}>
                            <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>L&apos;entretien de la climatisation est-il obligatoire ?</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.7', marginBottom: 0 }}>
                                Oui. Conformément au <strong>décret n° 2020-912</strong>, l&apos;entretien périodique est obligatoire au moins tous les 2 ans pour les climatisations réversibles de 4 kW à 70 kW (et recommandé chaque année en Provence, car nettoyer les filtres ne suffit pas à décrasser la turbine et l&apos;échangeur). Chez Air G Énergie, le forfait <Link href="/reservation-en-ligne/entretien-climatisation-preventive" style={{ color: 'var(--primary-blue)', textDecoration: 'underline', fontWeight: '600' }}>entretien mono-split démarre à 156 € TTC</Link> (ou <Link href="/reservation-en-ligne/curative" style={{ color: 'var(--primary-blue)', textDecoration: 'underline', fontWeight: '600' }}>192 € TTC en curatif vapeur 100°C</Link>), attestation Cerfa incluse. <Link href="/reservation-en-ligne" style={{ color: 'var(--primary-blue)', textDecoration: 'underline', fontWeight: '700' }}>Réservez votre créneau sous 48h en ligne →</Link>
                            </p>
                        </div>

                        <div className={styles.faqCard}>
                            <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>Pourquoi ma maison bien isolée reste-t-elle chaude le soir en été ?</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.7', marginBottom: 0 }}>
                                L&apos;isolation thermique (y compris RT 2012 et RE 2020) ralentit les échanges de chaleur dans les deux sens : lors des canicules prolongées en Provence, la chaleur accumulée par les vitrages et les murs ressort en soirée par <strong>déphasage et inertie thermique</strong>. Associée à des protections solaires extérieures, une climatisation Inverter A+++ bien dimensionnée maintient 24 à 25°C stables pour bien dormir sans surconsommer. <Link href="/blog/maison-isolee-chaude-soir-inertie-thermique-canicule-provence" style={{ color: 'var(--primary-blue)', textDecoration: 'underline', fontWeight: '600' }}>Lire notre dossier complet →</Link>
                            </p>
                        </div>

                        <div className={styles.faqCard}>
                            <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>Quel est le délai pour installer une climatisation ?</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.7', marginBottom: 0 }}>
                                Après la visite technique et l&apos;acceptation du devis, comptez <strong>1 à 2 semaines</strong> en période normale (hors haute saison). En mai-juin-juillet, les délais peuvent s&apos;allonger à 3-4 semaines en raison de la forte demande. <strong>Conseil :</strong> anticipez votre projet dès le printemps pour profiter de votre climatisation dès les premières chaleurs. L&apos;installation elle-même prend généralement 1 journée pour un split simple, 2 jours pour un multi-split.
                            </p>
                        </div>

                        <div className={styles.faqCard}>
                            <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.75rem' }}>La climatisation est-elle bruyante ?</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.7', marginBottom: 0 }}>
                                Les climatisations modernes sont extrêmement silencieuses. Les unités intérieures descendent à <strong>19-22 dB en mode nuit</strong> (moins qu&apos;un chuchotement). Les groupes extérieurs sont plus audibles (45-55 dB) mais nous les positionnons stratégiquement pour minimiser les nuisances. Nous respectons scrupuleusement la réglementation acoustique et privilégions les emplacements éloignés des chambres et des voisins.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Installation Process */}
            <section className="section-padding" style={{ backgroundColor: 'white', borderTop: '1px solid #E2E8F0' }}>
                <div className="container">
                    <h2 className="text-center">Comment se passe l&apos;installation ?</h2>
                    <div className={styles.photoGrid3} style={{ marginTop: '2.5rem' }}>
                        <div className={styles.infoCard}>
                            <span style={{ fontSize: '2.5rem', color: 'var(--primary-blue)', fontWeight: 800, opacity: 0.25, lineHeight: 1, display: 'block', marginBottom: '0.5rem' }}>1</span>
                            <h3 style={{ marginBottom: '0.5rem' }}>Visite Technique</h3>
                            <p style={{ color: 'var(--text-gray)', marginBottom: 0 }}>Nous venons chez vous vérifier la faisabilité et les métrés pour un devis précis sans surprise.</p>
                        </div>
                        <div className={styles.infoCard}>
                            <span style={{ fontSize: '2.5rem', color: 'var(--primary-blue)', fontWeight: 800, opacity: 0.25, lineHeight: 1, display: 'block', marginBottom: '0.5rem' }}>2</span>
                            <h3 style={{ marginBottom: '0.5rem' }}>Installation Propre</h3>
                            <p style={{ color: 'var(--text-gray)', marginBottom: 0 }}>Nos techniciens protègent votre intérieur. Les perçages sont aspirés. Le chantier est laissé impeccable.</p>
                        </div>
                        <div className={styles.infoCard}>
                            <span style={{ fontSize: '2.5rem', color: 'var(--primary-blue)', fontWeight: 800, opacity: 0.25, lineHeight: 1, display: 'block', marginBottom: '0.5rem' }}>3</span>
                            <h3 style={{ marginBottom: '0.5rem' }}>Mise en Service</h3>
                            <p style={{ color: 'var(--text-gray)', marginBottom: 0 }}>Tests d&apos;étanchéité, explications de la télécommande et configuration du Wifi si souhaité.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="text-center section-padding" style={{ background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
                <Link href="/contact" className="btn btn-primary" style={{ padding: '0.95rem 2rem', fontSize: '1.05rem' }}>
                    Demander mon rendez-vous
                </Link>
            </section>
        </div>
    );
}
