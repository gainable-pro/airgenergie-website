import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerGrid}`}>

                {/* Company Info */}
                <div className={styles.col}>
                    <h3 className={styles.colTitle}>Air G Énergie</h3>
                    <p className={styles.description}>
                        Expert frigoriste certifié &amp; Expert Vérifié Gainable.fr à Miramas et dans les Bouches-du-Rhône.
                        Installation, entretien Cerfa et dépannage.
                    </p>
                    <div className={styles.contactInfo}>
                        <div className={styles.contactItem}>
                            <MapPin size={18} className={styles.icon} />
                            <span>3 rue du Pourra, Les Bastides de Bauquières, 13140 Miramas</span>
                        </div>
                        <div className={styles.contactItem}>
                            <Phone size={18} className={styles.icon} />
                            <span>04 13 41 49 01</span>
                        </div>
                        <div className={styles.contactItem}>
                            <Mail size={18} className={styles.icon} />
                            <span>contact@airgenergie.fr</span>
                        </div>
                    </div>
                </div>

                {/* Services Links */}
                <div className={styles.col}>
                    <h3 className={styles.colTitle}>Services</h3>
                    <ul className={styles.linkList}>
                        <li><Link href="/climatisation">Climatisation Réversible</Link></li>
                        <li><Link href="/gainable">Systèmes Gainables</Link></li>
                        <li><Link href="/pompe-a-chaleur">Pompes à Chaleur</Link></li>
                        <li><Link href="/entretien">Entretien & SAV</Link></li>
                        <li><Link href="/reservation-en-ligne" style={{ color: '#38BDF8', fontWeight: 600 }}>Réservation en Ligne</Link></li>
                        <li><Link href="/reservation-en-ligne/vrv">Entretien VRV / DRV Tertiaire (-20%)</Link></li>
                        <li><Link href="/blog">Guides &amp; Conseils d&apos;Artisan</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>

                {/* Zones Links */}
                <div className={styles.col}>
                    <h3 className={styles.colTitle}>Zones d&apos;Intervention</h3>
                    <ul className={styles.linkList}>
                        <li><Link href="/miramas">Climatisation Miramas</Link></li>
                        <li><Link href="/salon-de-provence">Climatisation Salon-de-Provence</Link></li>
                        <li><Link href="/istres">Climatisation Istres</Link></li>
                        <li><Link href="/pelissanne">Climatisation Pélissanne</Link></li>
                        <li><Link href="/aix-en-provence">Climatisation Aix-en-Provence</Link></li>
                        <li><Link href="/zones-intervention">Nos 27 communes (13)</Link></li>
                    </ul>
                </div>

                {/* Working Hours */}
                <div className={styles.col}>
                    <h3 className={styles.colTitle}>Horaires</h3>
                    <ul className={styles.hoursList}>
                        <li><Clock size={16} /> Lun - Ven: 8h00 - 18h00</li>
                        <li><Clock size={16} /> Samedi: Sur Rendez-vous</li>
                        <li><Phone size={16} /> 04 13 41 49 01</li>
                    </ul>
                </div>
            </div>

            <div className={styles.copyright}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <p>
                        &copy; {currentYear} Air G Énergie SARL (SIREN 909 266 256). Tous droits réservés.{' '}
                        <Link href="/mentions-legales" style={{ textDecoration: 'underline', color: 'inherit', marginLeft: '0.5rem' }}>
                            Mentions légales &amp; RGPD
                        </Link>
                    </p>
                    <p style={{ opacity: 0.85, fontSize: '0.8rem' }}>
                        Expert Vérifié <a href="https://www.gainable.fr/pro/climatisation-pompe-a-chaleur-miramas-air-g-energie-8907" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'inherit' }}>Gainable.fr - Profil officiel Air G Énergie</a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
