'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Euro,
  Target,
  ShoppingBag,
  CheckCircle2,
  Megaphone,
  Clock,
  TrendingUp,
  Filter,
  RefreshCw,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

interface DashboardResponse {
  filters: {
    from: string;
    to: string;
    prevFrom: string;
    prevTo: string;
    filterService: string;
    filterChannel: string;
    filterCity: string;
    filterCampaign: string;
  };
  kpis: {
    revenueTTC: number;
    revenueHT: number;
    grossTTC: number;
    refundedTTC: number;
    stripeFeesEur: number;
    netCollectedEur: number;
    periodTargetTTC: number;
    goalAchievementPct: number;
    totalBookingsCount: number;
    paidBookingsCount: number;
    abandonedCheckoutsCount: number;
    avgBasketTTC: number;
    adSpendEur: number;
    impressions: number;
    clicks: number;
    cpcEur: number;
    ctrPct: number;
    costPerPaidBookingEur: number;
    conversionRatePct: number;
    checkoutCompletionPct: number;
    roas: number | null;
    estimatedNetProfitEur: number;
    interventionHours: number;
    mobilizedHours: number;
    revenueTTCPerInterventionHour: number;
    revenueHTPerMobilizedHour: number;
    thisMonthRealTTC: number;
    forecastEndOfMonthTTC: number;
  };
  previousKpis: {
    revenueTTC: number;
    paidBookingsCount: number;
    avgBasketTTC: number;
    estimatedNetProfitEur: number;
  };
  breakdownByService: Array<{ serviceId: string; name: string; count: number; paidCount: number; revenueTTC: number }>;
  breakdownByChannel: Array<{ channel: string; total: number; paid: number; revenueTTC: number }>;
  breakdownByCity: Array<{ city: string; paid: number; revenueTTC: number }>;
  breakdownByMonth: Array<{ month: string; paid: number; abandoned: number; revenueTTC: number }>;
  funnelCounts: Record<string, number>;
  filterOptions: {
    services: Array<{ id: string; name: string; price: number }>;
    cities: string[];
    campaigns: string[];
  };
  integrations: {
    stripeLive: boolean;
    googleCalendar: boolean;
    progbat: boolean;
    resend: boolean;
    openai: boolean;
    oauthConnections: Array<{ provider: string; status: string }>;
  };
}

const fmtEur = (n: number | null | undefined) =>
  typeof n === 'number'
    ? n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'
    : '—';

const CHANNEL_LABELS: Record<string, string> = {
  google_ads: 'Google Ads (Payant)',
  google_business_profile: 'Fiche Google (GBP)',
  seo_organic: 'Référencement naturel (SEO)',
  ai_search: 'Moteurs IA (ChatGPT/Perplexity)',
  returning_customer: 'Anciens clients (Fidélisation)',
  social: 'Réseaux sociaux',
  direct: 'Visite directe',
  organic_or_direct_historical: 'Organique / Direct (Historique Stripe)',
  other: 'Autres sources',
};

export default function AcquisitionDashboardPage() {
  const [from, setFrom] = useState('2026-07-01');
  const [to, setTo] = useState('2026-12-31');
  const [serviceId, setServiceId] = useState('all');
  const [channel, setChannel] = useState('all');
  const [city, setCity] = useState('all');
  const [campaign, setCampaign] = useState('all');
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ from, to, serviceId, channel, city, campaign });
      const res = await fetch(`/api/admin/overview?${qs.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, [from, to, serviceId, channel, city, campaign]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const k = data?.kpis;
  const prev = data?.previousKpis;

  const renderDelta = (currVal: number, prevVal: number) => {
    if (!prevVal && !currVal) return <span style={{ fontSize: '0.73rem', color: '#94A3B8' }}>= vs période préc.</span>;
    if (!prevVal && currVal > 0) {
      return (
        <span style={{ fontSize: '0.73rem', color: '#059669', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
          <ArrowUpRight size={13} /> Nouveau vs période préc.
        </span>
      );
    }
    const pct = Math.round(((currVal - prevVal) / prevVal) * 100);
    const up = pct >= 0;
    return (
      <span
        style={{
          fontSize: '0.73rem',
          color: up ? '#059669' : '#DC2626',
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2px',
        }}
      >
        {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
        {up ? `+${pct} %` : `${pct} %`} vs période préc.
      </span>
    );
  };

  return (
    <div>
      {/* En-tête Exécutif */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Tableau de bord — Acquisition &amp; Rentabilité
          </h1>
          <p style={{ fontSize: '0.9rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Calculs temps réel basés exclusivement sur les encaissements effectifs Stripe Live, Google Calendar et vos coûts opérationnels.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              setFrom('2027-01-01');
              setTo('2027-04-30');
            }}
            style={{
              padding: '0.55rem 0.9rem',
              borderRadius: '0.55rem',
              border: '1px solid #0091DA',
              background: from === '2027-01-01' ? '#0091DA' : '#FFFFFF',
              color: from === '2027-01-01' ? '#FFFFFF' : '#0091DA',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            🎯 Objectif Jan–Avr 2027
          </button>
          <button
            type="button"
            onClick={() => {
              setFrom('2026-07-01');
              setTo('2026-12-31');
            }}
            style={{
              padding: '0.55rem 0.9rem',
              borderRadius: '0.55rem',
              border: '1px solid #CBD5E1',
              background: from === '2026-07-01' ? '#0F172A' : '#FFFFFF',
              color: from === '2026-07-01' ? '#FFFFFF' : '#334155',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            📊 Historique Réel 2026
          </button>
          <button
            type="button"
            onClick={loadData}
            style={{
              padding: '0.55rem 0.9rem',
              borderRadius: '0.55rem',
              border: '1px solid #CBD5E1',
              background: '#FFFFFF',
              color: '#0F172A',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <RefreshCw size={14} /> Actualiser
          </button>
        </div>
      </div>

      {/* Barre de Filtres Multi-critères */}
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '0.9rem',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
          gap: '0.85rem',
          alignItems: 'end',
        }}
      >
        <div>
          <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.3rem' }}>
            <Filter size={11} /> Du
          </label>
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.84rem' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.3rem' }}>
            Au
          </label>
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.84rem' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.3rem' }}>
            Prestation
          </label>
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.84rem', background: '#FFF' }}
          >
            <option value="all">Toutes les prestations</option>
            {data?.filterOptions.services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.price} €)
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.3rem' }}>
            Source d&apos;acquisition
          </label>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.84rem', background: '#FFF' }}
          >
            <option value="all">Toutes les sources</option>
            {Object.entries(CHANNEL_LABELS).map(([kVal, lbl]) => (
              <option key={kVal} value={kVal}>
                {lbl}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.3rem' }}>
            Commune (13)
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.84rem', background: '#FFF' }}
          >
            <option value="all">Toutes les communes</option>
            {data?.filterOptions.cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.3rem' }}>
            Campagne UTM / Ads
          </label>
          <select
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontSize: '0.84rem', background: '#FFF' }}
          >
            <option value="all">Toutes les campagnes</option>
            {data?.filterOptions.campaigns.map((cp) => (
              <option key={cp} value={cp}>
                {cp}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading || !k ? (
        <div style={{ background: '#FFF', padding: '3rem', borderRadius: '1rem', textAlign: 'center', color: '#64748B', fontWeight: 600 }}>
          Chargement des indicateurs réels...
        </div>
      ) : (
        <>
          {/* BANDEAU 1 : Chiffre d'affaires, Encaissement & Objectifs (KPIs 1 à 5 + 20) */}
          <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569', marginBottom: '0.6rem' }}>
            1. Chiffre d&apos;Affaires Réel &amp; Réalisation d&apos;Objectif
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <KpiCard
              title="CA TTC (Net de remboursements)"
              value={fmtEur(k.revenueTTC)}
              sub={`CA HT : ${fmtEur(k.revenueHT)} • Brut : ${fmtEur(k.grossTTC)}`}
              badge="RÉEL STRIPE"
              badgeType="real"
              icon={<Euro size={18} color="#0091DA" />}
              footer={prev ? renderDelta(k.revenueTTC, prev.revenueTTC) : null}
            />
            <KpiCard
              title="CA Net Encaissé (Compte bancaire)"
              value={fmtEur(k.netCollectedEur)}
              sub={`Frais Stripe : -${fmtEur(k.stripeFeesEur)} • Remboursé : -${fmtEur(k.refundedTTC)}`}
              badge="RÉEL STRIPE"
              badgeType="real"
              icon={<CheckCircle2 size={18} color="#10B981" />}
            />
            <KpiCard
              title="Objectif Période & Réalisation"
              value={`${k.goalAchievementPct} %`}
              sub={`Objectif cible : ${fmtEur(k.periodTargetTTC)}`}
              badge="OBJECTIF"
              badgeType="goal"
              icon={<Target size={18} color="#006BA6" />}
              progress={Math.min(100, k.goalAchievementPct)}
            />
            <KpiCard
              title="Prévision Fin de Mois Courant"
              value={fmtEur(k.forecastEndOfMonthTTC)}
              sub={`Encaissé mois en cours : ${fmtEur(k.thisMonthRealTTC)}`}
              badge="PROJECTION"
              badgeType="estimate"
              icon={<TrendingUp size={18} color="#D97706" />}
            />
          </div>

          {/* BANDEAU 2 : Réservations, Panier Moyen & Conversion (KPIs 6, 7, 8, 14) */}
          <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569', marginBottom: '0.6rem' }}>
            2. Volume de Réservations, Panier Moyen Réel &amp; Conversion
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <KpiCard
              title="Sessions de Réservation Initiées"
              value={String(k.totalBookingsCount)}
              sub={`${k.abandonedCheckoutsCount} abandons Checkout à relancer/optimiser`}
              badge="RÉEL"
              badgeType="real"
              icon={<ShoppingBag size={18} color="#475569" />}
            />
            <KpiCard
              title="Réservations Effectivement Payées"
              value={String(k.paidBookingsCount)}
              sub={`Il faut ~25 payées/mois pour atteindre 5 000 €`}
              badge="RÉEL STRIPE"
              badgeType="real"
              icon={<CheckCircle2 size={18} color="#10B981" />}
              footer={prev ? renderDelta(k.paidBookingsCount, prev.paidBookingsCount) : null}
            />
            <KpiCard
              title="Panier Moyen Réel Appliqué"
              value={fmtEur(k.avgBasketTTC)}
              sub={`Soit ${fmtEur(k.avgBasketTTC / 1.2)} HT (zéro tarif fixe)`}
              badge="RÉEL"
              badgeType="real"
              icon={<Euro size={18} color="#0091DA" />}
              footer={prev ? renderDelta(k.avgBasketTTC, prev.avgBasketTTC) : null}
            />
            <KpiCard
              title="Taux de Conversion / Finalisation"
              value={`${k.conversionRatePct} %`}
              sub={`Finalisation Stripe Checkout : ${k.checkoutCompletionPct} %`}
              badge="RÉEL"
              badgeType="real"
              icon={<TrendingUp size={18} color="#0091DA" />}
            />
          </div>

          {/* BANDEAU 3 : Performance Publicitaire Google Ads (KPIs 9 à 13 + 15) */}
          <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569', marginBottom: '0.6rem' }}>
            3. Pilotage Google Ads (Enveloppe initiale : 2 000 €)
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <KpiCard
              title="Dépenses Publicitaires"
              value={fmtEur(k.adSpendEur)}
              sub="Plafond initial : 2 000,00 €"
              badge={k.adSpendEur > 0 ? 'RÉEL ADS' : '0 € DÉPENSÉ'}
              badgeType="real"
              icon={<Megaphone size={18} color="#0091DA" />}
            />
            <KpiCard
              title="Impressions & Clics"
              value={`${k.impressions.toLocaleString('fr-FR')} / ${k.clicks.toLocaleString('fr-FR')}`}
              sub={`CTR moyen : ${k.ctrPct} %`}
              badge="GOOGLE ADS"
              badgeType="real"
            />
            <KpiCard
              title="CPC Moyen"
              value={fmtEur(k.cpcEur)}
              sub={`CTR : ${k.ctrPct} %`}
              badge="GOOGLE ADS"
              badgeType="real"
            />
            <KpiCard
              title="Coût / Réservation Payée"
              value={k.adSpendEur > 0 ? fmtEur(k.costPerPaidBookingEur) : '0,00 €'}
              sub="CPA réel sur réservations payées"
              badge="CPA"
              badgeType="real"
            />
            <KpiCard
              title="ROAS (Retour sur Dépense)"
              value={k.roas !== null ? `${k.roas}×` : 'N/A (0 € Ads)'}
              sub="Cible basse saison : ≥ 10×"
              badge="ROAS"
              badgeType="goal"
            />
          </div>

          {/* BANDEAU 4 : Rentabilité & Productivité Horaire Terrain (KPIs 16, 17, 18) */}
          <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569', marginBottom: '0.6rem' }}>
            4. Rentabilité Opérationnelle &amp; Valeur Horaire Terrain
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <KpiCard
              title="Rentabilité Nette Estimée (Marge HT)"
              value={fmtEur(k.estimatedNetProfitEur)}
              sub="Après MO, trajet Miramas, carburant, conso., frais Stripe & Ads"
              badge="MODÈLE COÛTS"
              badgeType="estimate"
              icon={<TrendingUp size={18} color="#10B981" />}
              footer={prev ? renderDelta(k.estimatedNetProfitEur, prev.estimatedNetProfitEur) : null}
            />
            <KpiCard
              title="Heures d'Intervention Terrain"
              value={`${k.interventionHours} h`}
              sub={`Total mobilisé (avec trajets A/R) : ${k.mobilizedHours} h`}
              badge="DURÉES RÉELLES"
              badgeType="real"
              icon={<Clock size={18} color="#0091DA" />}
            />
            <KpiCard
              title="Chiffre d'Affaires par Heure"
              value={`${fmtEur(k.revenueTTCPerInterventionHour)} / h`}
              sub={`Soit ${fmtEur(k.revenueHTPerMobilizedHour)} HT / h trajet inclus`}
              badge="PRODUCTIVITÉ"
              badgeType="real"
              icon={<Euro size={18} color="#059669" />}
            />
          </div>

          {/* Alerte CRO Opportunité immédiate identifiée sur les vraies données */}
          {k.abandonedCheckoutsCount > k.paidBookingsCount && (
            <div
              style={{
                background: '#FFFBEB',
                border: '1px solid #FDE68A',
                borderLeft: '4px solid #F59E0B',
                borderRadius: '0.85rem',
                padding: '1rem 1.25rem',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', maxWidth: '880px' }}>
                <AlertTriangle size={20} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.86rem', color: '#78350F', lineHeight: 1.5 }}>
                  <strong>Gisement immédiat détecté sur vos données réelles :</strong> {k.abandonedCheckoutsCount} sessions Stripe Checkout non finalisées contre {k.paidBookingsCount} payées ({k.checkoutCompletionPct} % de complétion). Apple Pay / Google Pay mobile et la présélection directe par URL viennent d&apos;être activés pour maximiser la conversion de vos futurs clics Google Ads.
                </div>
              </div>
              <Link
                href="/admin/assistant-ia"
                style={{
                  padding: '0.5rem 0.95rem',
                  borderRadius: '0.5rem',
                  background: '#D97706',
                  color: '#FFF',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                }}
              >
                Voir recommandations IA →
              </Link>
            </div>
          )}

          {/* Tableaux de répartition : Prestations & Communes & Sources */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {/* Par prestation réelle */}
            <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
              <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.9rem' }}>
                Chiffre d&apos;affaires réel par prestation
              </h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #E2E8F0', color: '#64748B', textAlign: 'left' }}>
                    <th style={{ padding: '0.5rem 0' }}>Prestation</th>
                    <th style={{ padding: '0.5rem 0', textAlign: 'center' }}>Payées / Essais</th>
                    <th style={{ padding: '0.5rem 0', textAlign: 'right' }}>CA TTC Net</th>
                  </tr>
                </thead>
                <tbody>
                  {data.breakdownByService.length === 0 ? (
                    <tr>
                      <td colSpan={3} style={{ padding: '1.25rem 0', textAlign: 'center', color: '#94A3B8' }}>
                        Aucune donnée sur cette période.
                      </td>
                    </tr>
                  ) : (
                    data.breakdownByService.map((s) => (
                      <tr key={s.serviceId} style={{ borderBottom: '1px solid #F1F5F9' }}>
                        <td style={{ padding: '0.6rem 0', fontWeight: 600, color: '#0F172A' }}>{s.name}</td>
                        <td style={{ padding: '0.6rem 0', textAlign: 'center', color: '#475569' }}>
                          <strong>{s.paidCount}</strong> / {s.count}
                        </td>
                        <td style={{ padding: '0.6rem 0', textAlign: 'right', fontWeight: 700, color: '#0091DA' }}>
                          {fmtEur(s.revenueTTC)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Par commune & source */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.9rem' }}>
                  Répartition géographique (Bouches-du-Rhône — 13)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {data.breakdownByCity.length === 0 ? (
                    <div style={{ color: '#94A3B8', fontSize: '0.84rem' }}>Aucune réservation payée sur la sélection.</div>
                  ) : (
                    data.breakdownByCity.map((c) => (
                      <div key={c.city} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                        <span style={{ fontWeight: 600, color: '#1E293B' }}>📍 {c.city} ({c.paid} interv.)</span>
                        <span style={{ fontWeight: 700, color: '#0F172A' }}>{fmtEur(c.revenueTTC)}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.9rem' }}>
                  Parcours de conversion (9 étapes trackées)
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', fontSize: '0.78rem' }}>
                  {[
                    { n: '5', label: 'Début paiement', val: data.funnelCounts[5] || 0 },
                    { n: '6/7', label: 'Payées & Validées', val: data.funnelCounts[6] || 0 },
                    { n: '8', label: 'Réalisées', val: data.funnelCounts[8] || 0 },
                  ].map((st) => (
                    <div key={st.n} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.6rem', padding: '0.65rem' }}>
                      <div style={{ color: '#64748B', fontWeight: 600 }}>Étape {st.n}</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A' }}>{st.val}</div>
                      <div style={{ color: '#475569' }}>{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function KpiCard({
  title,
  value,
  sub,
  badge,
  badgeType,
  icon,
  progress,
  footer,
}: {
  title: string;
  value: string;
  sub: string;
  badge: string;
  badgeType: 'real' | 'estimate' | 'goal';
  icon?: React.ReactNode;
  progress?: number;
  footer?: React.ReactNode;
}) {
  const badgeStyles =
    badgeType === 'real'
      ? { bg: '#ECFDF5', color: '#065F46', border: '#A7F3D0' }
      : badgeType === 'estimate'
      ? { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' }
      : { bg: '#EFF6FF', color: '#1E40AF', border: '#BFDBFE' };

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: badgeType === 'estimate' ? '1.5px dashed #FCD34D' : '1px solid #E2E8F0',
        borderRadius: '0.95rem',
        padding: '1.15rem 1.2rem',
        boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.5rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', lineHeight: 1.3 }}>{title}</span>
        <span
          style={{
            fontSize: '0.63rem',
            fontWeight: 800,
            padding: '0.15rem 0.45rem',
            borderRadius: '999px',
            background: badgeStyles.bg,
            color: badgeStyles.color,
            border: `1px solid ${badgeStyles.border}`,
            whiteSpace: 'nowrap',
          }}
        >
          {badge}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {icon}
        <span style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
          {value}
        </span>
      </div>

      {typeof progress === 'number' && (
        <div style={{ width: '100%', height: '7px', background: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${Math.max(2, Math.min(100, progress))}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #0091DA 0%, #10B981 100%)',
            }}
          />
        </div>
      )}

      <div style={{ fontSize: '0.76rem', color: '#64748B', lineHeight: 1.35 }}>{sub}</div>
      {footer && <div>{footer}</div>}
    </div>
  );
}
