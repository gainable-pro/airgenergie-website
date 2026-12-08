'use client';

import React, { useEffect, useState } from 'react';
import { Copy, Check, ExternalLink, MapPin } from 'lucide-react';
import { STRIPE_CATALOG } from '@/lib/stripe-catalog';

const GBP_UTM_URL =
  'https://www.airgenergie.fr/reservation-en-ligne?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile';

const CHANNEL_NAMES: Record<string, string> = {
  google_ads: 'Google Ads (Acquisition payante)',
  google_business_profile: 'Fiche Google Business Profile (Organique)',
  seo_organic: 'Référencement naturel (SEO)',
  ai_search: 'Moteurs IA (ChatGPT / Perplexity / Gemini)',
  returning_customer: 'Anciens clients (Fidélisation)',
  social: 'Réseaux sociaux',
  direct: 'Visites directes',
  organic_or_direct_historical: 'Organique / Direct (Historique Stripe)',
  other: 'Autres sources',
};

export default function AdminSourcesGbpPage() {
  const [channels, setChannels] = useState<Array<{ channel: string; total: number; paid: number; revenueTTC: number }>>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api/admin/overview?from=2026-01-01&to=2027-12-31')
      .then((r) => r.json())
      .then((j) => setChannels(j.breakdownByChannel || []))
      .catch(() => {});
  }, []);

  const copyUrl = () => {
    navigator.clipboard.writeText(GBP_UTM_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const catalogEntries = Object.entries(STRIPE_CATALOG).filter(
    ([k, v]) => k !== 'VRV_COUPON_ID' && typeof v === 'object' && 'price' in v && v.price > 0
  ) as Array<[string, { name: string; price: number; category: string }]>;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          Sources d&apos;Acquisition &amp; Fiche d&apos;Établissement Google (GBP)
        </h1>
        <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
          Attribution distincte entre Google Ads, votre Fiche Google Business Profile, le SEO local 13, les moteurs IA, les réseaux sociaux, vos anciens clients et le trafic direct.
        </p>
      </div>

      {/* Tableau comparatif des sources */}
      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem', marginBottom: '1.75rem' }}>
        <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.9rem' }}>
          Performance réelle par Source d&apos;Acquisition
        </h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#475569' }}>
            <tr>
              <th style={{ padding: '0.7rem' }}>Source identifiée</th>
              <th style={{ padding: '0.7rem', textAlign: 'center' }}>Sessions Checkout</th>
              <th style={{ padding: '0.7rem', textAlign: 'center' }}>Réservations Payées</th>
              <th style={{ padding: '0.7rem', textAlign: 'right' }}>Chiffre d&apos;affaires TTC</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((c) => (
              <tr key={c.channel} style={{ borderBottom: '1px solid #F1F5F9' }}>
                <td style={{ padding: '0.7rem', fontWeight: 700, color: '#0F172A' }}>
                  {CHANNEL_NAMES[c.channel] || c.channel}
                </td>
                <td style={{ padding: '0.7rem', textAlign: 'center' }}>{c.total}</td>
                <td style={{ padding: '0.7rem', textAlign: 'center', fontWeight: 700, color: '#059669' }}>{c.paid}</td>
                <td style={{ padding: '0.7rem', textAlign: 'right', fontWeight: 800, color: '#0091DA' }}>
                  {c.revenueTTC.toFixed(2)} €
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Module Fiche d'Établissement Google Business Profile */}
      <div style={{ background: '#FFF', border: '1.5px solid #BAE6FD', borderRadius: '1rem', padding: '1.4rem', marginBottom: '1.75rem' }}>
        <h2 style={{ fontSize: '1.12rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MapPin size={20} color="#0091DA" /> Intégration Fiche d&apos;Établissement Google (Air G Énergie — Miramas)
        </h2>
        <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '1rem' }}>
          Lien officiel de prise de rendez-vous tracké à renseigner dans le champ <strong>« Réservation / Liens de prise de rendez-vous »</strong> de votre fiche Google Business Profile :
        </p>

        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap', background: '#F8FAFC', border: '1px solid #CBD5E1', padding: '0.75rem 1rem', borderRadius: '0.75rem', marginBottom: '1.25rem' }}>
          <code style={{ flex: 1, fontSize: '0.82rem', color: '#0C4A6E', fontWeight: 700, wordBreak: 'break-all' }}>
            {GBP_UTM_URL}
          </code>
          <button
            type="button"
            onClick={copyUrl}
            style={{
              padding: '0.5rem 0.9rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: copied ? '#10B981' : '#0091DA',
              color: '#FFF',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copié !' : 'Copier le lien tracké'}
          </button>
          <a
            href={GBP_UTM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0091DA', fontWeight: 700, fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '3px' }}
          >
            Tester <ExternalLink size={13} />
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', fontSize: '0.83rem' }}>
          <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '0.75rem', border: '1px solid #E2E8F0' }}>
            <strong style={{ color: '#0F172A', display: 'block', marginBottom: '0.4rem' }}>
              ✅ Ce que permet votre catégorie CVC sur Google :
            </strong>
            <ul style={{ paddingLeft: '1.1rem', color: '#334155', lineHeight: 1.55, margin: 0 }}>
              <li><strong>Lien de prise de rendez-vous gratuit :</strong> OUI (redirige sans commission vers votre tunnel Stripe).</li>
              <li><strong>Affichage des prestations &amp; tarifs TTC fixes :</strong> OUI via la rubrique « Modifier les services ».</li>
              <li><strong>Statistiques API officielles :</strong> OUI via <em>Business Profile Performance API</em> (appels, clics site, itinéraires, RDV).</li>
              <li><strong>Bouton Reserve with Google natif :</strong> Requiert un partenaire tiers payant — non recommandé face au lien direct gratuit 0 % commission.</li>
            </ul>
          </div>

          <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '0.75rem', border: '1px solid #E2E8F0' }}>
            <strong style={{ color: '#0F172A', display: 'block', marginBottom: '0.4rem' }}>
              📋 Étapes manuelles rapides dans Google Business Profile :
            </strong>
            <ol style={{ paddingLeft: '1.1rem', color: '#334155', lineHeight: 1.55, margin: 0 }}>
              <li>Ouvrir <em>business.google.com</em> sur le profil <strong>Air G Énergie</strong>.</li>
              <li>Cliquer sur <strong>Réservations</strong> → coller le lien UTM ci-dessus.</li>
              <li>Cliquer sur <strong>Modifier les services</strong> → recopier les tarifs exacts `STRIPE_CATALOG` ci-dessous.</li>
              <li>Publier 1 Google Post mensuel (Jan–Avr) pointant vers ce même lien tracké.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Catalogue 1:1 aligné STRIPE_CATALOG pour GBP */}
      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.75rem' }}>
          Référentiel Tarifs Réels `STRIPE_CATALOG` à afficher à l&apos;identique sur votre Fiche Google
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.6rem', fontSize: '0.82rem' }}>
          {catalogEntries.map(([id, item]) => (
            <div key={id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0.85rem', background: '#F8FAFC', borderRadius: '0.55rem', border: '1px solid #E2E8F0' }}>
              <span style={{ fontWeight: 600, color: '#1E293B' }}>{item.name}</span>
              <strong style={{ color: '#0091DA', whiteSpace: 'nowrap', marginLeft: '0.5rem' }}>{item.price} € TTC</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
