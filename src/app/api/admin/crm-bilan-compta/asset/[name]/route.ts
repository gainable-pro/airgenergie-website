import { NextRequest, NextResponse } from 'next/server';
import { applyRefreshedAdminCookies, verifyAdminRequest } from '@/lib/admin-auth';
import {
  CRM_BILAN_APP_JS,
  CRM_BILAN_INDEX_HTML,
  CRM_BILAN_STYLES_CSS,
} from '@/lib/crm-bilan-assets/bundle';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return new NextResponse('Non autorisé', { status: 401 });
  }

  const { name } = await context.params;
  let body: string | null = null;
  let contentType = 'text/plain; charset=utf-8';

  if (name === 'index.html' || name === 'app') {
    body = CRM_BILAN_INDEX_HTML;
    contentType = 'text/html; charset=utf-8';
  } else if (name === 'styles.css') {
    body = CRM_BILAN_STYLES_CSS;
    contentType = 'text/css; charset=utf-8';
  } else if (name === 'app.js') {
    body = CRM_BILAN_APP_JS;
    contentType = 'application/javascript; charset=utf-8';
  }

  if (body === null) {
    return new NextResponse('404 Not Found', { status: 404 });
  }

  const res = new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });

  return applyRefreshedAdminCookies(res, ctx);
}
