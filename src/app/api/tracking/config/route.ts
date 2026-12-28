import { NextResponse } from 'next/server';
import { createAnonServerClient } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

function sanitizeTagId(raw: unknown, prefixPattern: RegExp): string {
  const val = String(raw || '').trim();
  return prefixPattern.test(val) ? val : '';
}

export async function GET() {
  let dbGtm = '';
  let dbGa4 = '';
  let dbAwTag = '';
  let dbAwConvLabel = '';
  let dbMetaPixel = '';

  try {
    const client = createAnonServerClient();
    const { data: cacheRow } = await client
      .from('am_crm_cache')
      .select('payload')
      .eq('cache_key', 'public_pixel_config')
      .maybeSingle();

    const p = (cacheRow?.payload || {}) as Record<string, unknown>;
    dbGtm = sanitizeTagId(p.gtmId, /^GTM-[A-Z0-9]+$/i);
    dbGa4 = sanitizeTagId(p.ga4Id, /^G-[A-Z0-9]+$/i);
    dbAwTag = sanitizeTagId(p.googleAdsTagId, /^AW-[0-9]+$/i);
    dbAwConvLabel = String(p.googleAdsDevisLabel || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
    dbMetaPixel = sanitizeTagId(p.metaPixelId, /^[0-9]{10,20}$/);
  } catch {
    // Fallback sur variables d'environnement publiques
  }

  return NextResponse.json(
    {
      gtmId: dbGtm || sanitizeTagId(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/i),
      ga4Id: dbGa4 || sanitizeTagId(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]+$/i),
      googleAdsTagId: dbAwTag || sanitizeTagId(process.env.NEXT_PUBLIC_GOOGLE_ADS_TAG_ID, /^AW-[0-9]+$/i),
      googleAdsDevisLabel: dbAwConvLabel || String(process.env.NEXT_PUBLIC_GOOGLE_ADS_DEVIS_LABEL || '').trim(),
      metaPixelId: dbMetaPixel || sanitizeTagId(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^[0-9]{10,20}$/),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    }
  );
}
