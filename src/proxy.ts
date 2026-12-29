import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { CITIES_SLUGS, MAJOR_CITY_POLES_10, REMOVED_LEGACY_CITIES } from '@/lib/seo-data';

const ACTIVE_SET = new Set(CITIES_SLUGS);
const MAJOR_POLES_SET = new Set(MAJOR_CITY_POLES_10);
const REMOVED_SET = new Set(REMOVED_LEGACY_CITIES);
const OLD_MATRIX_SERVICES = new Set(['climatisation', 'pompe-a-chaleur', 'gainable', 'entretien', 'drv-cta']);

const GONE_410_PATHS = new Set([
  '/drv-cta',
  '/installation-climatisation/fontvieille-',
  '/installation-climatisation/fontvieille',
  '/installation-climatisation/la-grande-motte',
  '/installation-climatisation/daikin-la-grand-motte',
  '/installation-climatisation/cabannes',
  '/installation-climatisation/jouques',
  '/pompe-a-chaleur/saint-victoret-heiwa',
  '/pompe-a-chaleur/molleges-daikin',
]);

// Redirections 301 historiques conservées uniquement vers nos pages actives canoniques (1 seul saut)
const REDIRECTS_301: Record<string, string> = {
  '/book-online': '/reservation-en-ligne',
  '/reservation-en-ligne/preventive': '/reservation-en-ligne/entretien-climatisation-preventive',
  '/service-page/diagnostic-rapport-de-panne': '/reservation-en-ligne/diagnostic',
  '/service-page/tri-split-entretien-de-climatisation': '/reservation-en-ligne/tri-split',
  '/contacter-air-energie': '/contact',
  '/depannage-plomberie': '/contact',
  '/plomberie-sanitaire': '/contact',
  '/interventions-realisations': '/zones-intervention',
  // Consolidation directe des anciennes URLs Wix vers les 27 communes conservées
  '/installation-climatisation-miramas': '/miramas',
  '/pompe-a-chaleur-miramas': '/miramas',
  '/installation-climatisation/velaux': '/velaux',
  '/installation-climatisation/gainable-grans': '/grans',
  '/installation-climatisation/senas': '/senas',
  '/installation-climatisation/saint-chamas': '/saint-chamas',
  '/installation-climatisation/lambesc': '/lambesc',
  '/installation-climatisation/mouries': '/mouries',
  '/installation-climatisation/eygalieres': '/eygalieres',
  '/installation-climatisation/eco-expert-heiwa-lancon-provence': '/lancon-provence',
  '/pompe-a-chaleur/saint-remy-de-provence-daikin': '/saint-remy-de-provence',
  '/pompe-a-chaleur/mallemort-mitsubishi': '/mallemort',
  '/installation-climatisation/mallemort': '/mallemort',
  '/pompe-a-chaleur/coudoux-heiwa': '/coudoux',
  '/pompe-a-chaleur/saint-martin-de-crau-daikin': '/saint-martin-de-crau',
  '/pages-sitemap.xml': '/sitemap.xml',
};

function respondGone410(): NextResponse {
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"/><meta name="robots" content="noindex, nofollow"/><title>Page retirée (410) | Air G Énergie</title></head><body style="font-family:system-ui,sans-serif;padding:3rem 1.5rem;max-width:640px;margin:0 auto;color:#0F172A"><h1>Cette page n'existe plus (410)</h1><p>Air G Énergie concentre ses interventions autour de Miramas, Salon-de-Provence, Istres, les Alpilles et le Pays d'Aix.</p><p><a href="/zones-intervention" style="color:#0091DA;font-weight:700">Consulter nos 27 communes d'intervention</a> • <a href="/reservation-en-ligne" style="color:#0091DA;font-weight:700">Réserver un entretien en ligne</a></p></body></html>`;
  return new NextResponse(html, {
    status: 410,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // 1. Protection stricte de /admin et /api/admin (hors routes de connexion)
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const isAuthEndpoint =
      pathname === '/admin/login' ||
      pathname.startsWith('/api/admin/auth/') ||
      pathname.startsWith('/api/admin/oauth/google/callback');

    const hasAdminCookie =
      Boolean(request.cookies.get('airg_am_access')?.value) ||
      Boolean(request.cookies.get('airg_am_refresh')?.value);

    if (!isAuthEndpoint && !hasAdminCookie) {
      if (pathname.startsWith('/api/admin')) {
        return NextResponse.json({ error: 'Authentification administrateur requise' }, { status: 401 });
      }
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      const redirectRes = NextResponse.redirect(loginUrl, 307);
      redirectRes.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
      return redirectRes;
    }

    const adminRes = NextResponse.next();
    adminRes.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return adminRes;
  }

  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  // 2. Suppression définitive HTTP 410 Gone (zéro redirection) pour /drv-cta et anciennes pages satellites retirées
  if (GONE_410_PATHS.has(cleanPath)) {
    return respondGone410();
  }

  const segments = cleanPath.split('/').filter(Boolean);

  // Anciennes routes /ville/[slug]...
  if (segments[0] === 'ville' && segments[1]) {
    const slug = segments[1];
    if (ACTIVE_SET.has(slug)) {
      const url = new URL(`/${slug}`, request.url);
      url.search = request.nextUrl.search;
      return NextResponse.redirect(url, 301);
    }
    return respondGone410();
  }

  // Routes /[ville] et /[ville]/[service]
  if (segments.length === 1 && REMOVED_SET.has(segments[0])) {
    return respondGone410();
  }

  if (segments.length === 2) {
    const [ville, service] = segments;

    // Toute sous-page /drv-cta ou commune retirée -> 410 Gone direct sans redirection
    if (service === 'drv-cta' && (ACTIVE_SET.has(ville) || REMOVED_SET.has(ville))) {
      return respondGone410();
    }
    if (REMOVED_SET.has(ville) && OLD_MATRIX_SERVICES.has(service)) {
      return respondGone410();
    }

    // Sur nos 27 communes conservées : consolidation 301 vers /[ville] des sous-pages fusionnées
    if (ACTIVE_SET.has(ville) && OLD_MATRIX_SERVICES.has(service)) {
      const isDedicatedSubpage = MAJOR_POLES_SET.has(ville) && (service === 'gainable' || service === 'entretien');
      if (!isDedicatedSubpage) {
        const url = new URL(`/${ville}`, request.url);
        url.search = request.nextUrl.search;
        return NextResponse.redirect(url, 301);
      }
    }
  }

  // 3. Redirections SEO 301 historiques propres
  if (REDIRECTS_301[cleanPath]) {
    const target = REDIRECTS_301[cleanPath];
    const url = new URL(target, request.url);
    url.search = request.nextUrl.search;
    return NextResponse.redirect(url, 301);
  }

  // Anciennes pages satellites Wix hors-zone (/installation-climatisation/... ou /pompe-a-chaleur/...) non mappées -> 410 Gone
  if (
    segments.length >= 2 &&
    (segments[0] === 'installation-climatisation' || segments[0] === 'pompe-a-chaleur')
  ) {
    return respondGone410();
  }

  // 4. Aperçu multi-domaine local (?domain=fr ou ?domain=com)
  const url = request.nextUrl;
  const domainParam = url.searchParams.get('domain');

  if (domainParam === 'fr' || domainParam === 'com') {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-domain-override', domainParam);
    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    response.cookies.set('domain_override', domainParam, { path: '/' });
    return response;
  }

  const cookieDomain = request.cookies.get('domain_override')?.value;
  if (cookieDomain === 'fr' || cookieDomain === 'com') {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-domain-override', cookieDomain);
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
