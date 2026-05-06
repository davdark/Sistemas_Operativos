import React, { useState } from 'react';
import { useLocale } from '../../context/I18nContext';
import { useKillerDetail } from '../../hooks/useKillerDetail';

interface Props {
  killerId: string;
  onClose: () => void;
}
import { KillerStats } from './KillerStats';

export const KillerDetailPanel: React.FC<Props> = ({ killerId, onClose }) => {
  const { t } = useLocale();
  const [activeTab, setActiveTab] = useState<'lore' | 'strategy'>('lore');
  
  const { data: killer, isLoading } = useKillerDetail(killerId);

  if (isLoading) return <div className="spinner"></div>;
  if (!killer) return <div>Error loading killer</div>;

  return (
    <div className="detail-container">
      <button className="close-btn" onClick={onClose}>&times;</button>
      
      <header className="detail-header">
        <h2 className="font-serif">{killer.displayName}</h2>
        <p className="real-name">{killer.realName}</p>
        <KillerStats 
          speed={killer.speed}
          terrorRadius={killer.terrorRadius}
          height={killer.height}
          dlc={killer.dlc}
          number={killer.number}
        />
      </header>

      <nav className="tabs-container">
        <button 
          onClick={() => setActiveTab('lore')}
          className={`tab-btn ${activeTab === 'lore' ? 'active' : ''}`}
          aria-label="Lore"
        >
          {t('panel.tab.lore')}
        </button>
        <button 
          onClick={() => setActiveTab('strategy')}
          className={`tab-btn ${activeTab === 'strategy' ? 'active' : ''}`}
          aria-label="Strategy"
        >
          {t('panel.tab.strategy')}
        </button>
      </nav>

      <section className="tab-content">
        {activeTab === 'lore' ? (
          <p className="lore-text" data-testid="lore-text">{killer.lore}</p>
        ) : (
          <ul className="strategy-list" data-testid="strategy-list">
            {killer.strategy.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
