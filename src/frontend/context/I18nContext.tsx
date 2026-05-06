import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Locale } from '../../domain/value-objects/ValueObjects';

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

// UI Chrome strings only
const MESSAGES: Record<Locale, Record<string, string>> = {
  en: {
    'nav.title': 'The Fog',
    'nav.subtitle': 'Killer Encyclopedia',
    'panel.tab.lore': 'Lore',
    'panel.tab.strategy': 'Strategy',
    'lang.toggle.label': 'Switch to Spanish'
  },
  es: {
    'nav.title': 'The Fog',
    'nav.subtitle': 'Enciclopedia de Asesinos',
    'panel.tab.lore': 'Historia',
    'panel.tab.strategy': 'Estrategia',
    'lang.toggle.label': 'Cambiar a Inglés'
  }
};

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    return (localStorage.getItem('fog-locale') as Locale) || 'en';
  });

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem('fog-locale', l);
  };

  const t = (key: string) => MESSAGES[locale][key] || key;

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useLocale must be used within I18nProvider');
  return context;
};
