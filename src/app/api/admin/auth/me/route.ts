import { NextResponse } from 'next/server';
import { applyRefreshedAdminCookies, verifyAdminRequest } from '@/lib/admin-auth';

export async function GET() {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  const res = NextResponse.json({
    authenticated: true,
    email: ctx.user.email,
    name: ctx.user.user_metadata?.full_name || 'Maroan Gharib',
  });
  return applyRefreshedAdminCookies(res, ctx);
}
