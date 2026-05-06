import React from 'react';

interface Creator {
  handle: string;
  platform: 'YouTube' | 'Twitch';
  url: string;
  language: 'en' | 'es';
}

export const CreatorCard: React.FC<{ creator: Creator }> = ({ creator }) => {
  const badgeColor = creator.platform === 'YouTube' ? '#FF0000' : '#9146FF';

  return (
    <a href={creator.url} target="_blank" rel="noopener noreferrer" className="creator-card">
      <div className="creator-handle">{creator.handle}</div>
      <div className="creator-platform" style={{ color: badgeColor }}>
        {creator.platform}
      </div>
    </a>
  );
};
