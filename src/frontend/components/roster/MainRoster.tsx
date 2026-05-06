import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocale } from '../../context/I18nContext';
import { KillerCard } from './KillerCard';
import { KillerDetailPanel } from './KillerDetailPanel';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle } from '../ui/ThemeToggle';
import { CreatorsPanel } from '../creators/CreatorsPanel';

export const MainRoster: React.FC = () => {
  const { locale, t } = useLocale();
  const [selectedKillerId, setSelectedKillerId] = useState<string | null>(null);

  const { data: roster, isLoading } = useQuery({
    queryKey: ['killer-roster', locale],
    queryFn: async () => {
      const res = await fetch(`/api/v1/killers?locale=${locale}`);
      if (!res.ok) throw new Error('API Error');
      const json = await res.json();
      return json.data;
    }
  });

  return (
    <div className="main-roster-layout">
      <header className="main-header">
        <div className="branding">
          <h1>{t('nav.title')}</h1>
          <p className="subtitle">{t('nav.subtitle')}</p>
        </div>
        <div className="controls">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </header>

      <main className="main-content">
        <section className="roster-section">
          {isLoading ? (
            <div className="loading-overlay">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="roster-grid">
              {roster?.map((killer: any) => (
                <KillerCard key={killer.id} killer={killer} onClick={setSelectedKillerId} />
              ))}
            </div>
          )}
          <CreatorsPanel />
        </section>

        {selectedKillerId && (
          <aside className="detail-section">
            <KillerDetailPanel killerId={selectedKillerId} onClose={() => setSelectedKillerId(null)} />
          </aside>
        )}
      </main>
    </div>
  );
};
