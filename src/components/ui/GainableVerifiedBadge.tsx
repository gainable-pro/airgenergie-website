import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

export const GAINABLE_PRO_URL =
  'https://www.gainable.fr/pro/climatisation-pompe-a-chaleur-miramas-air-g-energie-8907';

interface GainableVerifiedBadgeProps {
  compact?: boolean;
  nofollow?: boolean;
}

export default function GainableVerifiedBadge({ compact = false, nofollow = false }: GainableVerifiedBadgeProps) {
  return (
    <a
      href={GAINABLE_PRO_URL}
      target="_blank"
      rel={nofollow ? 'nofollow noopener noreferrer' : 'noopener noreferrer'}
      title="Voir le profil officiel Air G Énergie — Expert Vérifié sur Gainable.fr"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '0.55rem' : '0.85rem',
        background: '#FFFFFF',
        border: '1px solid #E2E8F0',
        borderRadius: compact ? '0.75rem' : '0.95rem',
        padding: compact ? '0.35rem 0.75rem' : '0.55rem 1rem',
        boxShadow: '0 4px 12px -2px rgba(15, 23, 42, 0.06)',
        textDecoration: 'none',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
      }}
    >
      <Image
        src="/images/badge-expert-verifie-gainable.jpg"
        alt="Expert Vérifié Réseau Gainable.fr — Air G Énergie Miramas"
        width={compact ? 142 : 178}
        height={compact ? 52 : 65}
        style={{ height: 'auto', display: 'block', borderRadius: '0.25rem' }}
      />
      {!compact && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.82rem',
            fontWeight: 700,
            color: 'var(--primary-blue)',
            paddingLeft: '0.75rem',
            borderLeft: '1px solid #E2E8F0',
            whiteSpace: 'nowrap',
          }}
        >
          Profil vérifié
          <ExternalLink size={14} />
        </span>
      )}
    </a>
  );
}
