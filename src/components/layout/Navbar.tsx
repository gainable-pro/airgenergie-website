'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Calendar, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navInner}`}>

                {/* Logo */}
                <Link href="/" className={styles.logoLink} onClick={closeMenu}>
                    <Image src="/logo.png" alt="AIR G Energie" width={162} height={45} priority style={{ height: 'auto' }} />
                </Link>

                {/* Desktop Navigation Links */}
                <div className={styles.navLinks}>
                    <Link href="/climatisation">Climatisation</Link>
                    <Link href="/gainable">Gainable</Link>
                    <Link href="/pompe-a-chaleur">Pompe à Chaleur</Link>
                    <Link href="/entretien">Entretien</Link>
                    <Link href="/blog">Guides &amp; Conseils</Link>
                    <Link href="/contact">Contact</Link>
                </div>

                {/* Harmonized CTA Group (Desktop) */}
                <div className={styles.ctaGroup}>
                    <a href="tel:0413414901" className={styles.phoneLink} title="Appeler Air G Énergie">
                        <span className={styles.phoneIconWrap}>
                            <Phone size={14} />
                        </span>
                        <span>04 13 41 49 01</span>
                    </a>
                    <Link
                        href="/contact"
                        className={`btn btn-surface ${styles.navCtaSecondary}`}
                    >
                        Devis Gratuit
                    </Link>
                    <Link
                        href="/reservation-en-ligne"
                        className={`btn btn-primary ${styles.navCtaPrimary}`}
                    >
                        <Calendar size={15} />
                        Réserver un entretien
                    </Link>
                </div>

                {/* Hamburger Button */}
                <button className={styles.hamburger} onClick={toggleMenu} aria-label="Menu">
                    {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}>
                <Link href="/climatisation" onClick={closeMenu}>Climatisation</Link>
                <Link href="/gainable" onClick={closeMenu}>Gainable</Link>
                <Link href="/pompe-a-chaleur" onClick={closeMenu}>Pompe à Chaleur</Link>
                <Link href="/entretien" onClick={closeMenu}>Entretien</Link>
                <Link href="/blog" onClick={closeMenu}>Blog</Link>
                <Link href="/contact" onClick={closeMenu}>Contact</Link>

                <div className={styles.mobileCtaStack}>
                    <Link
                        href="/reservation-en-ligne"
                        onClick={closeMenu}
                        className="btn btn-primary"
                        style={{ width: '100%', color: 'white', borderBottom: 'none' }}
                    >
                        <Calendar size={17} />
                        Réserver un entretien en ligne
                    </Link>
                    <Link
                        href="/contact"
                        onClick={closeMenu}
                        className="btn btn-surface"
                        style={{ width: '100%', borderBottom: 'none' }}
                    >
                        Formulaire Devis Gratuit
                    </Link>
                    <a href="tel:0413414901" className={styles.mobilePhoneBtn}>
                        <Phone size={18} /> 04 13 41 49 01
                    </a>
                </div>
            </div>
        </nav>
    );
}
