import React from 'react';

interface KillerStatsProps {
  speed:        number;
  terrorRadius: number;
  height:       string;
  dlc:          string;
  number:       number;
}

export function KillerStats({ speed, terrorRadius, height, dlc, number }: KillerStatsProps) {
  return (
    <div className="killer-stats">
      <div className="killer-stats__row">
        <StatBadge icon="💨" label="Velocidad" value={`${speed} m/s`} />
        <StatBadge icon="🔊" label="Radio Terror" value={`${terrorRadius} m`} />
        <StatBadge icon="📏" label="Altura" value={height} />
      </div>
      <div className="killer-stats__dlc">
        <span className="killer-stats__label">DLC</span>
        <span className="killer-stats__value">{dlc}</span>
      </div>
    </div>
  );
}

function StatBadge({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="stat-badge">
      <span className="stat-badge__icon">{icon}</span>
      <span className="stat-badge__label">{label}</span>
      <span className="stat-badge__value">{value}</span>
    </div>
  );
}
