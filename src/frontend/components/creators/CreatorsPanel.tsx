import React from 'react';

type Platform = 'YouTube' | 'Twitch';

interface Creator {
  handle:   string;
  platform: Platform[];
  urls:     Partial<Record<Platform, string>>;
  language: 'en' | 'es';
}

const CREATORS: Creator[] = [
  {
    handle: 'Otzdarva', platform: ['YouTube', 'Twitch'],
    urls: { YouTube: 'https://www.youtube.com/@notOtzdarva', Twitch: 'https://www.twitch.tv/otzdarva' },
    language: 'en',
  },
  {
    handle: 'Hens', platform: ['YouTube', 'Twitch'],
    urls: { YouTube: 'https://www.youtube.com/@hens333', Twitch: 'https://www.twitch.tv/hens' },
    language: 'en',
  },
  {
    handle: 'Mintskull', platform: ['YouTube', 'Twitch'],
    urls: { YouTube: 'https://www.youtube.com/@Mintskull', Twitch: 'https://www.twitch.tv/mintskullyt' },
    language: 'en',
  },
  {
    handle: 'SefirotKS', platform: ['YouTube', 'Twitch'],
    urls: { YouTube: 'https://www.youtube.com/@SefirotKSYoutube', Twitch: 'https://www.twitch.tv/SefirotKS' },
    language: 'es',
  },
  {
    handle: 'Otakufan DBD', platform: ['YouTube', 'Twitch'],
    urls: { YouTube: 'https://www.youtube.com/@otakufansitegameplays', Twitch: 'https://www.twitch.tv/otakufansite' },
    language: 'es',
  },
  {
    handle: 'Yearsofgames', platform: ['YouTube'],
    urls: { YouTube: 'https://www.youtube.com/@Yearsofgames' },
    language: 'es',
  },
];

function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <div className="creator-card">
      <span className="creator-handle">{creator.handle}</span>
      <div className="creator-links">
        {creator.platform.map((p) => (
          <a
            key={p}
            href={creator.urls[p]}
            target="_blank"
            rel="noopener noreferrer"
            className={`platform-badge platform-badge--${p.toLowerCase()}`}
          >
            {p === 'YouTube' ? '▶ YouTube' : '🟣 Twitch'}
          </a>
        ))}
      </div>
    </div>
  );
}

export const CreatorsPanel: React.FC = () => {
  const englishCreators = CREATORS.filter(c => c.language === 'en');
  const spanishCreators = CREATORS.filter(c => c.language === 'es');

  return (
    <div className="creators-panel">
      <h3 className="font-serif">🇬🇧 English Content Creators</h3>
      <div className="creators-grid">
        {englishCreators.map(c => (
          <CreatorCard key={c.handle} creator={c} />
        ))}
      </div>
      
      <hr style={{ borderColor: 'var(--color-blood)', margin: '2rem 0' }} />
      
      <h3 className="font-serif">🇪🇸 Creadores en Castellano</h3>
      <div className="creators-grid">
        {spanishCreators.map(c => (
          <CreatorCard key={c.handle} creator={c} />
        ))}
      </div>
    </div>
  );
};
