import { NextResponse } from 'next/server';
import { pushDemandToGainableAirGEnergie } from '@/lib/gainable-sync';
import { sendResendEmailSafe } from '@/lib/email';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { nom, email, telephone, ville, service, message, honeypot } = body;

        // Anti-spam honeypot
        if (honeypot) {
            console.warn('Spam attempt blocked by honeypot on API:', email);
            return NextResponse.json({ success: true, fake: true });
        }

        // Anti-spam pattern matching (typical bot behavior: random characters with no spaces)
        const isSpamPattern = (str: string) => str && str.length > 12 && !str.includes(' ');
        if (isSpamPattern(nom) || isSpamPattern(ville) || isSpamPattern(message)) {
            console.warn('Spam attempt blocked by pattern matching:', email);
            return NextResponse.json({ success: true, fake: true });
        }

        const data = await sendResendEmailSafe({
            from: 'Air G Énergie <contact@airgenergie.com>',
            to: ['contact@airgenergie.fr', 'airgenergie@gmail.com'],
            replyTo: email || 'contact@airgenergie.fr',
            subject: `📩 Nouvelle demande de contact : ${nom} (${service || 'Devis'} — ${ville || '13'})`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 20px; border-radius: 10px;">
                    <div style="background-color: #0091DA; color: white; padding: 18px 20px; border-radius: 8px 8px 0 0;">
                        <h1 style="margin: 0; font-size: 20px; color: white;">📩 Nouvelle demande de contact / devis</h1>
                    </div>
                    <div style="background-color: white; padding: 22px; border-radius: 0 0 8px 8px; border: 1px solid #e2e8f0; border-top: none; color: #1e293b; font-size: 14px; line-height: 1.7;">
                        <p><strong>Nom :</strong> ${nom}</p>
                        <p><strong>Téléphone :</strong> <a href="tel:${telephone}" style="color:#0091DA; font-weight:bold;">${telephone}</a></p>
                        <p><strong>Email :</strong> <a href="mailto:${email}" style="color:#0091DA;">${email}</a></p>
                        <p><strong>Ville :</strong> ${ville}</p>
                        <p><strong>Service :</strong> ${service}</p>
                        <p><strong>Message :</strong></p>
                        <div style="background:#f1f5f9; padding:12px 14px; border-radius:6px; white-space:pre-wrap;">${message || '(Aucun message précisé)'}</div>
                    </div>
                </div>
            `,
        });

        const receivedAt = new Date().toISOString();
        const resendId = (data as any)?.data?.id ? `resend_${(data as any).data.id}` : undefined;

        // Synchronisation temps réel vers le compte AIR G ENERGIE sur Gainable.fr
        await pushDemandToGainableAirGEnergie({
            externalId: resendId,
            receivedAt,
            sourceChannel: 'Air G Énergie • Demande par Mail',
            type: service || 'cvc',
            nom: nom || 'Client Air G Énergie',
            email,
            telephone,
            ville,
            projet: service ? `Demande ${String(service).toUpperCase()}` : 'Demande Contact Site',
            message,
        });

        // Sync with ProGBat as prospect/client in background
        import('@/lib/progbat').then(({ findOrCreateProgbatCustomer }) => {
            findOrCreateProgbatCustomer({
                name: nom,
                email,
                phone: telephone,
                city: ville,
                notes: `[Contact Web - ${service}] ${message}`,
            }).catch(err => console.warn('ProGBat contact sync warning:', err?.message));
        }).catch(() => {});

        return NextResponse.json(data);
    } catch (error) {
        console.error('Resend Error:', error);
        return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
}
