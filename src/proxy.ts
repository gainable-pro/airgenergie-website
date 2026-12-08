import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const REDIRECTS: Record<string, string> = {
  '/book-online': '/reservation-en-ligne',
  '/installation-climatisation/fontvieille-': '/fontvieille/climatisation',
  '/installation-climatisation/fontvieille': '/fontvieille/climatisation',
  '/installation-climatisation/velaux': '/velaux/climatisation',
  '/installation-climatisation/gainable-grans': '/grans/gainable',
  '/installation-climatisation/senas': '/senas/climatisation',
  '/installation-climatisation/la-grande-motte': '/zones-intervention',
  '/installation-climatisation/daikin-la-grand-motte': '/zones-intervention',
  '/installation-climatisation/saint-chamas': '/saint-chamas/climatisation',
  '/service-page/diagnostic-rapport-de-panne': '/reservation-en-ligne/diagnostic',
  '/service-page/tri-split-entretien-de-climatisation': '/reservation-en-ligne/tri-split',
  '/pompe-a-chaleur-miramas': '/miramas/pompe-a-chaleur',
  '/contacter-air-energie': '/contact',
  '/depannage-plomberie': '/contact',
  '/pompe-a-chaleur/saint-remy-de-provence-daikin': '/saint-remy-de-provence/pompe-a-chaleur',
  '/installation-climatisation/cabannes': '/cabannes/climatisation',
  '/installation-climatisation-miramas': '/miramas/climatisation',
  '/plomberie-sanitaire': '/contact',
  '/interventions-realisations': '/zones-intervention',
  '/installation-climatisation/mouries': '/mouries/climatisation',
  '/installation-climatisation/eygalieres': '/eygalieres/climatisation',
};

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

  // 2. Redirections SEO 301 historiques
  if (REDIRECTS[pathname]) {
    const target = REDIRECTS[pathname];
    const url = new URL(target, request.url);
    url.search = request.nextUrl.search; // Préserver les UTM / GCLID éventuels !
    return NextResponse.redirect(url, 301);
  }

  // 3. Aperçu multi-domaine local (?domain=fr ou ?domain=com)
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
