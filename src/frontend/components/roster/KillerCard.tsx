import React from 'react';
import { KillerListItemDTO } from '../../../infrastructure/http/dtos/KillerDTOs';
import { TierBadge } from '../ui/TierBadge';
import { DifficultyBadge } from '../ui/DifficultyBadge';
import { useLocale } from '../../context/I18nContext';

export const KillerCard: React.FC<{ killer: KillerListItemDTO; onClick: (id: string) => void }> = ({ killer, onClick }) => {
  const { locale } = useLocale();

  return (
    <article className="killer-card" onClick={() => onClick(killer.id)}>
      <div className="killer-portrait-wrapper">
        <img
          src={killer.portraitUrl}
          alt={killer.name}
          className="killer-portrait"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/assets/portrait-unknown.webp';
          }}
        />
        <div className="killer-portrait-overlay" aria-hidden="true" />
      </div>
      <div className="killer-info">
        <span className="killer-name">{killer.displayName}</span>
        <div className="killer-card__badges">
          <TierBadge tier={killer.tier as any} />
          <DifficultyBadge difficulty={killer.difficulty as any} locale={locale} />
        </div>
      </div>
    </article>
  );
};
