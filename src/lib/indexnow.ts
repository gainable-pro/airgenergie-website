import { CANONICAL_DOMAIN } from './seo-url';

export const INDEXNOW_KEY = '4e8a9c2f7b1d6e305a4c8f1b9d2e703a';

export async function submitUrlsToIndexNow(urls: string[]): Promise<boolean> {
    if (!urls || urls.length === 0) return false;
    const host = new URL(CANONICAL_DOMAIN).host;
    const cleanUrls = Array.from(new Set(urls.filter((u) => u.startsWith(`https://${host}`)))).slice(0, 10000);
    if (cleanUrls.length === 0) return false;

    try {
        const res = await fetch('https://api.indexnow.org/indexnow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify({
                host,
                key: INDEXNOW_KEY,
                keyLocation: `${CANONICAL_DOMAIN}/${INDEXNOW_KEY}.txt`,
                urlList: cleanUrls,
            }),
        });
        return res.ok || res.status === 202;
    } catch (err) {
        console.error('[IndexNow] Failed to submit URLs:', err);
        return false;
    }
}
