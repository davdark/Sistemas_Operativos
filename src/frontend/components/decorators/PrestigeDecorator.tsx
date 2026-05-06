import React, { ReactNode } from 'react';

interface PrestigeDecoratorProps {
  level: number;
  children: ReactNode;
}

export const PrestigeDecorator: React.FC<PrestigeDecoratorProps> = ({ level, children }) => {
  if (level === 0) return <>{children}</>;

  let glowColor = 'transparent';
  if (level === 1) glowColor = 'rgba(255, 215, 0, 0.5)'; // Gold
  if (level === 2) glowColor = 'rgba(255, 0, 0, 0.5)';   // Red
  if (level >= 3) glowColor = 'rgba(128, 0, 128, 0.5)';  // Purple

  return (
    <div className="decorator-prestige" style={{ boxShadow: `0 0 10px ${glowColor}`, borderRadius: '8px' }}>
      {children}
    </div>
  );
};
