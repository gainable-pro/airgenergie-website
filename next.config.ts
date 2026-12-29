import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },

  // ─────────────────────────────────────────────────────────────────
  // Redirections 301 — Migration transparente des URLs génériques Wix
  // Les anciennes communes hors-zone et /drv-cta sont traitées en HTTP 410 Gone par src/proxy.ts
  // ─────────────────────────────────────────────────────────────────
  async redirects() {
    return [
      { source: '/booking', destination: '/reservation-en-ligne', permanent: true },
      { source: '/book-online', destination: '/reservation-en-ligne', permanent: true },
      { source: '/reservation-en-ligne/preventive', destination: '/reservation-en-ligne/entretien-climatisation-preventive', permanent: true },
      { source: '/member-profiles', destination: '/', permanent: true },
      { source: '/member-profiles/:path*', destination: '/', permanent: true },
      { source: '/pompe-a-chaleur-air-eau', destination: '/pompe-a-chaleur', permanent: true },
      { source: '/climatisation-reversible', destination: '/climatisation', permanent: true },
      { source: '/climatisation-gainable', destination: '/gainable', permanent: true },
      { source: '/entretien-climatisation', destination: '/entretien', permanent: true },
      { source: '/depannage', destination: '/entretien', permanent: true },
      { source: '/depannage/:path*', destination: '/entretien', permanent: true },
      { source: '/sav', destination: '/entretien', permanent: true },
      { source: '/maintenance', destination: '/entretien', permanent: true },
      { source: '/a-propos', destination: '/', permanent: true },
      { source: '/qui-sommes-nous', destination: '/', permanent: true },
      { source: '/about', destination: '/', permanent: true },
      { source: '/zone-intervention', destination: '/zones-intervention', permanent: true },
      { source: '/zones', destination: '/zones-intervention', permanent: true },
      { source: '/post/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/services', destination: '/climatisation', permanent: true },
      { source: '/plomberie-sanitaire', destination: '/contact', permanent: true },
      { source: '/depannage-plomberie', destination: '/contact', permanent: true },
      { source: '/contacter-air-energie', destination: '/contact', permanent: true },
      { source: '/interventions-realisations', destination: '/zones-intervention', permanent: true },

      // Anciennes URLs Wix pointant vers nos communes actives (1 seul saut direct)
      { source: '/installation-climatisation-miramas', destination: '/miramas', permanent: true },
      { source: '/pompe-a-chaleur-miramas', destination: '/miramas', permanent: true },
      { source: '/installation-climatisation/saint-chamas', destination: '/saint-chamas', permanent: true },
      { source: '/installation-climatisation/lambesc', destination: '/lambesc', permanent: true },
      { source: '/installation-climatisation/velaux', destination: '/velaux', permanent: true },
      { source: '/installation-climatisation/senas', destination: '/senas', permanent: true },
      { source: '/installation-climatisation/mouries', destination: '/mouries', permanent: true },
      { source: '/installation-climatisation/eygalieres', destination: '/eygalieres', permanent: true },
      { source: '/installation-climatisation/gainable-grans', destination: '/grans', permanent: true },
      { source: '/installation-climatisation/eco-expert-heiwa-lancon-provence', destination: '/lancon-provence', permanent: true },
      { source: '/pompe-a-chaleur/saint-remy-de-provence-daikin', destination: '/saint-remy-de-provence', permanent: true },

      // Services / Forfaits Wix
      { source: '/service-page/entretien-de-climatisation-gainable', destination: '/reservation-en-ligne/gainable', permanent: true },
      { source: '/service-page/entretien-de-climatisation-cassette', destination: '/reservation-en-ligne/cassette', permanent: true },
      { source: '/service-page/tri-split-entretien-de-climatisation', destination: '/reservation-en-ligne/tri-split', permanent: true },
      { source: '/service-page/entretien-pompe-air-eau-1', destination: '/reservation-en-ligne/pac-air-eau', permanent: true },
      { source: '/service-page/entretien-pompe-a-chaleur-air-eau-1', destination: '/reservation-en-ligne/pac-air-eau', permanent: true },
      { source: '/service-page/diagnostic-rapport-de-panne', destination: '/reservation-en-ligne/diagnostic', permanent: true },
      { source: '/service-page/:path*', destination: '/reservation-en-ligne', permanent: true },
    ];
  },
};

export default nextConfig;
