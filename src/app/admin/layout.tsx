'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Target,
  Search,
  Megaphone,
  ClipboardList,
  Calendar,
  Users,
  CreditCard,
  TrendingUp,
  Share2,
  HeartHandshake,
  Bot,
  Settings,
  FileText,
  Inbox,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  Calculator,
} from 'lucide-react';
import styles from './admin.module.css';

const NAV_GROUPS = [
  {
    label: 'Pilotage & Stratégie',
    items: [
      { href: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, exact: true },
      { href: '/admin/crm-bilan-compta', label: 'CRM Bilan Compta', icon: Calculator },
      { href: '/admin/objectifs', label: 'Objectifs commerciaux', icon: Target },
      { href: '/admin/etude-marche', label: 'Étude de marché', icon: Search },
      { href: '/admin/rentabilite', label: 'Rentabilité', icon: TrendingUp },
    ],
  },
  {
    label: 'Acquisition & Campagnes',
    items: [
      { href: '/admin/google-ads', label: 'Google Ads', icon: Megaphone },
      { href: '/admin/sources', label: "Sources d'acquisition", icon: Share2 },
      { href: '/admin/assistant-ia', label: 'Assistant IA', icon: Bot },
    ],
  },
  {
    label: 'Opérations & Clients',
    items: [
      { href: '/admin/reservations', label: 'Réservations', icon: ClipboardList },
      { href: '/admin/calendrier', label: 'Calendrier', icon: Calendar },
      { href: '/admin/paiements', label: 'Paiements', icon: CreditCard },
      { href: '/admin/clients', label: 'Clients', icon: Users },
      { href: '/admin/fidelisation', label: 'Fidélisation', icon: HeartHandshake },
    ],
  },
  {
    label: 'Contenu & Système',
    items: [
      { href: '/admin/leads', label: 'Leads formulaire (129)', icon: Inbox },
      { href: '/admin/blog', label: 'Blog CMS GEO', icon: FileText },
      { href: '/admin/parametres', label: 'Paramètres et intégrations', icon: Settings },
    ],
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>('Administrateur');

  const isLoginPage = pathname === '/admin/login';
  const isFullScreenCrmPage = pathname === '/admin/crm-bilan-compta';

  useEffect(() => {
    if (isLoginPage) return;
    fetch('/api/admin/auth/me')
      .then((res) => {
        if (res.status === 401) {
          router.replace(`/admin/login?next=${encodeURIComponent(pathname || '/admin')}`);
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.email) setAdminEmail(data.email);
      })
      .catch(() => {});
  }, [pathname, isLoginPage, router]);

  if (isLoginPage || isFullScreenCrmPage) {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  return (
    <div className={styles.adminContainer}>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            zIndex: 35,
          }}
        />
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.brandRow}>
            <h2 className={styles.brandTitle}>AirGEnergie</h2>
            <span className={styles.adminBadge}>ADMIN</span>
          </div>
          <div className={styles.brandSubtitle}>Acquisition Manager</div>
        </div>

        <nav className={styles.sidebarNav}>
          {NAV_GROUPS.map((group) => (
            <React.Fragment key={group.label}>
              <div className={styles.navGroupLabel}>{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </React.Fragment>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userChip} title={adminEmail}>
            🔒 {adminEmail}
          </div>
          <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={16} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={styles.mainWrapper}>
        <header className={styles.topBar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Ouvrir le menu"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className={styles.statusPills}>
              <span className={styles.pillOk}>
                <ShieldCheck size={14} /> Objectif Jan–Avr 2027 : 20 000 € TTC (4 × 5 000 €)
              </span>
              <span className={styles.pillWarn}>
                🛡️ Garde-fou Ads : Validation manuelle obligatoire (0 € engagé sans accord)
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <Link
              href="/devis-installation-climatisation"
              target="_blank"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#065F46',
                padding: '0.4rem 0.75rem',
                borderRadius: '0.5rem',
                border: '1px solid #A7F3D0',
                background: '#ECFDF5',
              }}
            >
              Landing Devis Clim <ExternalLink size={13} />
            </Link>
            <Link
              href="/reservation-en-ligne"
              target="_blank"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#0091DA',
                padding: '0.4rem 0.75rem',
                borderRadius: '0.5rem',
                border: '1px solid #BAE6FD',
                background: '#F0F9FF',
              }}
            >
              Page Entretien <ExternalLink size={13} />
            </Link>
          </div>
        </header>

        <main className={styles.mainContent}>{children}</main>
      </div>
    </div>
  );
}
