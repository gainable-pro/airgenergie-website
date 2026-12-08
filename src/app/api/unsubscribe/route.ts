import { NextRequest, NextResponse } from 'next/server';
import { createAnonServerClient } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token');
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  if (!token || !uuidRegex.test(token)) {
    return new NextResponse(
      `<!doctype html><html lang="fr"><head><meta charset="utf-8"/><title>Désinscription — Air G Énergie</title></head>
       <body style="font-family:sans-serif;max-width:520px;margin:60px auto;padding:24px;text-align:center;">
         <h1 style="color:#0F172A;">Lien de désinscription invalide</h1>
         <p style="color:#475569;">Vous pouvez également nous écrire à contact@airgenergie.fr pour toute demande RGPD.</p>
       </body></html>`,
      { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }

  const supabase = createAnonServerClient();
  const { data } = await supabase.rpc('am_public_unsubscribe', { p_token: token });

  return new NextResponse(
    `<!doctype html><html lang="fr"><head><meta charset="utf-8"/><meta name="robots" content="noindex"/><title>Désinscription confirmée — Air G Énergie</title></head>
     <body style="font-family:sans-serif;max-width:520px;margin:60px auto;padding:32px;text-align:center;background:#F8FAFC;border-radius:16px;border:1px solid #E2E8F0;">
       <div style="font-size:42px;margin-bottom:12px;">✅</div>
       <h1 style="color:#0F172A;font-size:22px;">${data ? 'Désinscription enregistrée' : 'Préférence déjà prise en compte'}</h1>
       <p style="color:#475569;line-height:1.6;">Vous ne recevrez plus de rappels commerciaux d'entretien de la part d'<strong>Air G Énergie</strong>.</p>
       <a href="https://www.airgenergie.fr" style="display:inline-block;margin-top:16px;color:#0091DA;font-weight:700;text-decoration:none;">← Retour sur airgenergie.fr</a>
     </body></html>`,
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

export async function POST(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token');
  if (!token) return NextResponse.json({ ok: false }, { status: 400 });
  const supabase = createAnonServerClient();
  const { data } = await supabase.rpc('am_public_unsubscribe', { p_token: token });
  return NextResponse.json({ ok: Boolean(data) });
}
