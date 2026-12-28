import { NextRequest, NextResponse } from 'next/server';
import { applyRefreshedAdminCookies, verifyAdminRequest } from '@/lib/admin-auth';

const PROGBAT_API_URL = (process.env.PROGBAT_API_URL || 'https://api.progbat.com/v2').replace(/\/+$/, '');

async function progbatJson(endpoint: string) {
  const token = process.env.PROGBAT_API_TOKEN || process.env.PROGBAT_API_KEY || '';
  const res = await fetch(`${PROGBAT_API_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    const txt = await res.text();
    const err = new Error(txt || `ProGBat HTTP ${res.status}`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string[] }> }
) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  const { slug } = await context.params;
  const [resource, rawId, subAction] = slug || [];
  const id = String(rawId || '').replace(/[^0-9]/g, '');

  if (!resource || !id) {
    return NextResponse.json({ error: 'Paramètre invalide' }, { status: 400 });
  }

  try {
    // 1. PDF officiel d'une facture : /api/admin/crm-bilan-compta/progbat/bill/:id/pdf
    if (resource === 'bill' && subAction === 'pdf') {
      const token = process.env.PROGBAT_API_TOKEN || process.env.PROGBAT_API_KEY || '';
      const upstream = await fetch(`${PROGBAT_API_URL}/company/bills/${id}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!upstream.ok) {
        const errTxt = await upstream.text();
        return NextResponse.json({ error: errTxt }, { status: upstream.status });
      }
      const buf = Buffer.from(await upstream.arrayBuffer());
      const pdfRes = new NextResponse(buf, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `inline; filename="facture-${id}.pdf"`,
          'Cache-Control': 'private, no-store',
        },
      });
      return applyRefreshedAdminCookies(pdfRes, ctx);
    }

    // 2. Détail facture : /api/admin/crm-bilan-compta/progbat/bill/:id
    if (resource === 'bill') {
      const detail = await progbatJson(`/company/bills/${id}`);
      return applyRefreshedAdminCookies(NextResponse.json(detail), ctx);
    }

    // 3. Détail devis + synthèse : /api/admin/crm-bilan-compta/progbat/quote/:id
    if (resource === 'quote') {
      const [detail, synthesis] = await Promise.all([
        progbatJson(`/company/quotes/${id}`),
        progbatJson(`/company/quotes/${id}/synthesis`).catch(() => null),
      ]);
      return applyRefreshedAdminCookies(NextResponse.json({ detail, synthesis }), ctx);
    }

    // 4. Détail facture fournisseur : /api/admin/crm-bilan-compta/progbat/supplier-bill/:id
    if (resource === 'supplier-bill') {
      const detail = await progbatJson(`/company/supplier-bills/${id}`);
      return applyRefreshedAdminCookies(NextResponse.json(detail), ctx);
    }

    // 5. Détail tiers : /api/admin/crm-bilan-compta/progbat/third/:id
    if (resource === 'third') {
      const [third, addresses, contacts] = await Promise.all([
        progbatJson(`/company/thirds/${id}`),
        progbatJson(`/company/thirds/${id}/addresses`).catch(() => []),
        progbatJson(`/company/thirds/${id}/contacts`).catch(() => []),
      ]);
      return applyRefreshedAdminCookies(NextResponse.json({ third, addresses, contacts }), ctx);
    }

    return NextResponse.json({ error: 'Route ProGBat inconnue' }, { status: 404 });
  } catch (err) {
    const status = (err as { status?: number })?.status || 500;
    const message = err instanceof Error ? err.message : 'Erreur serveur ProGBat';
    return NextResponse.json({ error: message }, { status });
  }
}
