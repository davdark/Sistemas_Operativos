import React from 'react';
import { useLocale } from '../../context/I18nContext';
import { useQueryClient } from '@tanstack/react-query';

export const LanguageToggle: React.FC = () => {
  const { locale, setLocale } = useLocale();
  const queryClient = useQueryClient();

  const handleChange = (newLocale: 'en' | 'es') => {
    setLocale(newLocale);
    // React Query keys include 'locale', so re-fetching happens automatically.
    // Manual invalidation as extra safety or per specific spec if needed.
    queryClient.invalidateQueries({ queryKey: ['killer-detail'] });
    queryClient.invalidateQueries({ queryKey: ['killer-strategy'] });
  };

  return (
    <button
      className="lang-toggle"
      onClick={() => handleChange(locale === 'en' ? 'es' : 'en')}
      aria-label={locale === 'en' ? 'Cambiar a Español' : 'Switch to English'}
    >
      {locale === 'en' ? '🇬🇧 EN' : '🇪🇸 ES'}
    </button>
  );
};
