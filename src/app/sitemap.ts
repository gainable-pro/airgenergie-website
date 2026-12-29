import { MetadataRoute } from 'next';
import { CITIES_SLUGS, MAJOR_CITY_POLES_10, SERVICES_SLUGS } from '@/lib/seo-data';
import { CANONICAL_DOMAIN } from '@/lib/seo-url';
import { getPublishedPosts } from '@/lib/blog-public';

export const revalidate = 3600;

// Dates réelles différenciées par strate éditoriale (évite un timestamp unique artificiel)
const PILLAR_LAST_MOD = new Date('2026-12-28T18:30:00Z');
const BOOKING_LAST_MOD = new Date('2026-12-15T09:00:00Z');
const CITY_HUB_LAST_MOD = new Date('2026-12-28T19:00:00Z');
const CITY_SUBPAGE_LAST_MOD = new Date('2026-12-28T19:15:00Z');
const LEGAL_LAST_MOD = new Date('2026-11-01T08:00:00Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = CANONICAL_DOMAIN;

    // 1. Pages piliers statiques (12 URLs — /drv-cta retiré en 410, /mentions-legales inclus)
    const routes: MetadataRoute.Sitemap = [
        { route: '/', freq: 'weekly' as const, priority: 1.0, mod: PILLAR_LAST_MOD },
        { route: '/devis-installation-climatisation', freq: 'weekly' as const, priority: 0.97, mod: PILLAR_LAST_MOD },
        { route: '/reservation-en-ligne', freq: 'weekly' as const, priority: 0.96, mod: PILLAR_LAST_MOD },
        { route: '/gainable', freq: 'monthly' as const, priority: 0.94, mod: PILLAR_LAST_MOD },
        { route: '/climatisation', freq: 'monthly' as const, priority: 0.92, mod: PILLAR_LAST_MOD },
        { route: '/entretien', freq: 'monthly' as const, priority: 0.9, mod: PILLAR_LAST_MOD },
        { route: '/pompe-a-chaleur', freq: 'monthly' as const, priority: 0.88, mod: PILLAR_LAST_MOD },
        { route: '/zones-intervention', freq: 'monthly' as const, priority: 0.86, mod: CITY_HUB_LAST_MOD },
        { route: '/blog', freq: 'weekly' as const, priority: 0.86, mod: PILLAR_LAST_MOD },
        { route: '/contact', freq: 'monthly' as const, priority: 0.8, mod: PILLAR_LAST_MOD },
        { route: '/mentions-legales', freq: 'yearly' as const, priority: 0.4, mod: LEGAL_LAST_MOD },
    ].map(({ route, freq, priority, mod }) => ({
        url: `${baseUrl}${route}`,
        lastModified: mod,
        changeFrequency: freq,
        priority,
    }));

    // 2. Catalogue complet de réservation en ligne (14 URLs canoniques sans doublon)
    const serviceDetailRoutes: MetadataRoute.Sitemap = [
        'entretien-climatisation-preventive',
        'curative',
        'double-split',
        'tri-split',
        'gainable',
        'console',
        'cassette',
        'vrv',
        'thermodynamique',
        'pac-air-eau',
        'reprogrammation-thermostat',
        'entretien-vmc',
        'diagnostic',
        'devis',
    ].map((service) => ({
        url: `${baseUrl}/reservation-en-ligne/${service}`,
        lastModified: BOOKING_LAST_MOD,
        changeFrequency: 'monthly' as const,
        priority: service === 'entretien-climatisation-preventive' ? 0.95 : 0.88,
    }));

    // 3. Dossiers artisans du Blog (11 URLs canoniques : 5 historiques + 6 nouveaux)
    let blogRoutes: MetadataRoute.Sitemap = [];
    try {
        const posts = await getPublishedPosts();
        blogRoutes = posts.map((post) => ({
            url: `${baseUrl}/blog/${post.slug}`,
            lastModified: new Date(post.updated_at || post.published_at || post.created_at),
            changeFrequency: 'monthly' as const,
            priority: 0.84,
        }));
    } catch {
        blogRoutes = [];
    }

    // 4. Les 27 communes actives 100 % sur mesure (27 URLs)
    const hubRoutes: MetadataRoute.Sitemap = CITIES_SLUGS.map((ville) => ({
        url: `${baseUrl}/${ville}`,
        lastModified: CITY_HUB_LAST_MOD,
        changeFrequency: 'monthly' as const,
        priority: (MAJOR_CITY_POLES_10 as readonly string[]).includes(ville) ? 0.88 : 0.82,
    }));

    // 5. Les 20 sous-pages spécialisées (gainable & entretien) UNIQUEMENT sur les 10 pôles majeurs
    const matrixRoutes: MetadataRoute.Sitemap = MAJOR_CITY_POLES_10.flatMap((ville) =>
        SERVICES_SLUGS.map((service) => ({
            url: `${baseUrl}/${ville}/${service}`,
            lastModified: CITY_SUBPAGE_LAST_MOD,
            changeFrequency: 'monthly' as const,
            priority: service === 'gainable' ? 0.85 : 0.83,
        }))
    );

    return [...routes, ...serviceDetailRoutes, ...blogRoutes, ...hubRoutes, ...matrixRoutes];
}
