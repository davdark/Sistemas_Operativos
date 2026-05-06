import React from 'react';

const DIFFICULTY_CONFIG = {
  Easy:         { label: 'Fácil',    labelEn: 'Easy',         color: '#4CAF50', icon: '☠' },
  Intermediate: { label: 'Medio',    labelEn: 'Intermediate',  color: '#FF9800', icon: '☠☠' },
  Hard:         { label: 'Difícil',  labelEn: 'Hard',          color: '#f44336', icon: '☠☠☠' },
} as const;

export function DifficultyBadge({
  difficulty,
  locale,
}: {
  difficulty: keyof typeof DIFFICULTY_CONFIG;
  locale: 'en' | 'es';
}) {
  const cfg = DIFFICULTY_CONFIG[difficulty];
  if (!cfg) return null;
  return (
    <span
      className="difficulty-badge"
      style={{ color: cfg.color, borderColor: `${cfg.color}44` }}
      title={locale === 'es' ? cfg.label : cfg.labelEn}
    >
      <span className="difficulty-badge__skulls">{cfg.icon}</span>
      <span className="difficulty-badge__text">
        {locale === 'es' ? cfg.label : cfg.labelEn}
      </span>
    </span>
  );
}
