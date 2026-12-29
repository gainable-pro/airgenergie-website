export const CANONICAL_DOMAIN = 'https://www.airgenergie.fr';

export async function getSeoDomain(): Promise<string> {
    return CANONICAL_DOMAIN;
}

export async function getSeoAlternates(path: string) {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const normalizedPath = cleanPath === '/' ? '/' : cleanPath;

    // Domaine canonique unique (site monolingue français : pas de balises hreflang redondantes)
    return {
        canonical: `${CANONICAL_DOMAIN}${normalizedPath}`,
    };
}

