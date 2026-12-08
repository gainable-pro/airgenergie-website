import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { pushDemandToGainableAirGEnergie } from '@/lib/gainable-sync';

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

        // Verify API Key exists (it might be missing in dev env)
        if (!process.env.RESEND_API_KEY) {
            console.error('RESEND_API_KEY is missing');
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
        }

        const resend = new Resend(process.env.RESEND_API_KEY);

        const data = await resend.emails.send({
            from: 'Air G Énergie <onboarding@resend.dev>',
            to: ['contact@airgenergie.fr'],
            subject: `Nouveau Contact: ${nom} (${service})`,
            html: `
                <h1>Nouvelle demande de contact</h1>
                <p><strong>Nom:</strong> ${nom}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Téléphone:</strong> ${telephone}</p>
                <p><strong>Ville:</strong> ${ville}</p>
                <p><strong>Service:</strong> ${service}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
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
