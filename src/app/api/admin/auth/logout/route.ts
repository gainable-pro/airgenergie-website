import { NextResponse } from 'next/server';
import {
  ADMIN_ACCESS_COOKIE,
  ADMIN_REFRESH_COOKIE,
  logAdminAudit,
  verifyAdminRequest,
} from '@/lib/admin-auth';

export async function POST() {
  const ctx = await verifyAdminRequest();
  if (ctx) {
    await logAdminAudit(ctx.db, ctx.user.email || 'admin', 'ADMIN_LOGOUT', 'auth_session', ctx.user.id);
    await ctx.db.auth.signOut().catch(() => {});
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_ACCESS_COOKIE);
  response.cookies.delete(ADMIN_REFRESH_COOKIE);
  return response;
}
