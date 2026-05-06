import React, { ReactNode } from 'react';

interface StatusEffectDecoratorProps {
  effects: string[];
  children: ReactNode;
}

export const StatusEffectDecorator: React.FC<StatusEffectDecoratorProps> = ({ effects, children }) => {
  if (!effects || effects.length === 0) return <>{children}</>;

  return (
    <div className="decorator-status-effect" style={{ position: 'relative' }}>
      {children}
      <div className="status-icons" style={{ position: 'absolute', top: '-10px', right: '-10px', display: 'flex', gap: '4px' }}>
        {effects.map(effect => (
          <span key={effect} title={effect} style={{ background: 'var(--color-blood)', borderRadius: '50%', padding: '4px', fontSize: '10px' }}>
            🩸
          </span>
        ))}
      </div>
    </div>
  );
};
