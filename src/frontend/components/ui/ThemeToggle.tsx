import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Toggle Theme to ${theme === 'light' ? 'dark' : 'light'}`}
      style={{
        background: 'none',
        border: '1px solid var(--color-fog)',
        color: 'var(--color-fog)',
        padding: '4px 8px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '1.2rem'
      }}
    >
      {theme === 'light' ? '💀' : '☀️'}
    </button>
  );
};
