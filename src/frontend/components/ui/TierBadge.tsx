import React from 'react';

const TIER_CONFIG = {
  S: { color: '#FFD700', bg: 'rgba(255,215,0,0.12)',  label: 'S', glow: '0 0 8px rgba(255,215,0,0.4)' },
  A: { color: '#FF6B35', bg: 'rgba(255,107,53,0.12)', label: 'A', glow: '0 0 8px rgba(255,107,53,0.4)' },
  B: { color: '#C0C0C0', bg: 'rgba(192,192,192,0.12)',label: 'B', glow: 'none' },
  C: { color: '#87CEEB', bg: 'rgba(135,206,235,0.10)',label: 'C', glow: 'none' },
  D: { color: '#808080', bg: 'rgba(128,128,128,0.10)',label: 'D', glow: 'none' },
} as const;

export function TierBadge({ tier }: { tier: keyof typeof TIER_CONFIG }) {
  const cfg = TIER_CONFIG[tier];
  if (!cfg) return null;
  return (
    <span
      className="tier-badge"
      style={{
        color: cfg.color,
        background: cfg.bg,
        border: `1px solid ${cfg.color}44`,
        boxShadow: cfg.glow,
      }}
      title={`Tier ${tier}`}
    >
      {cfg.label}
    </span>
  );
}
