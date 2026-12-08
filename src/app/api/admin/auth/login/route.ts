import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_ACCESS_COOKIE,
  ADMIN_REFRESH_COOKIE,
  createAnonServerClient,
  createAuthedAdminClient,
  getAllowedAdminEmail,
  logAdminAudit,
} from '@/lib/admin-auth';

// Rate limiting anti-bruteforce en mémoire par IP (max 6 essais / 10 min)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const now = Date.now();
  const entry = loginAttempts.get(ip);

  if (entry && entry.resetAt > now && entry.count >= 6) {
    return NextResponse.json(
      { error: 'Trop de tentatives de connexion. Réessayez dans 10 minutes.' },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'Adresse e-mail et mot de passe requis.' }, { status: 400 });
    }

    const allowedEmail = getAllowedAdminEmail();
    if (email !== allowedEmail) {
      const nextCount = (entry && entry.resetAt > now ? entry.count : 0) + 1;
      loginAttempts.set(ip, { count: nextCount, resetAt: now + 10 * 60 * 1000 });
      return NextResponse.json({ error: 'Identifiants administrateur invalides.' }, { status: 401 });
    }

    const supabase = createAnonServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data.session || !data.user) {
      const nextCount = (entry && entry.resetAt > now ? entry.count : 0) + 1;
      loginAttempts.set(ip, { count: nextCount, resetAt: now + 10 * 60 * 1000 });
      return NextResponse.json({ error: 'Identifiants administrateur invalides.' }, { status: 401 });
    }

    if (data.user.app_metadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Compte non autorisé pour l’administration.' }, { status: 403 });
    }

    loginAttempts.delete(ip);

    const authedDb = createAuthedAdminClient(data.session.access_token);
    await logAdminAudit(authedDb, email, 'ADMIN_LOGIN', 'auth_session', data.user.id, { ip });

    const isProd = process.env.NODE_ENV === 'production';
    const response = NextResponse.json({
      ok: true,
      user: {
        email: data.user.email,
        name: data.user.user_metadata?.full_name || 'Maroan Gharib',
      },
    });

    response.cookies.set(ADMIN_ACCESS_COOKIE, data.session.access_token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60,
    });
    response.cookies.set(ADMIN_REFRESH_COOKIE, data.session.refresh_token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 14,
    });

    return response;
  } catch (err) {
    console.error('[AdminLogin] Error:', err);
    return NextResponse.json({ error: 'Erreur interne lors de la connexion.' }, { status: 500 });
  }
}
