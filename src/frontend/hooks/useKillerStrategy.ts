import { useQuery } from '@tanstack/react-query';
import { useLocale } from '../context/I18nContext';

export function useKillerStrategy(killerId: string | null) {
  const { locale } = useLocale();

  return useQuery({
    // RULE 2: locale en la key
    queryKey: ['killer-strategy', killerId, locale],
    queryFn: async () => {
      if (!killerId) return [];
      const res = await fetch(`/api/v1/killers/${killerId}/strategy?locale=${locale}`);
      if (!res.ok) return [];
      return res.json() as Promise<string[]>;
    },
    enabled: !!killerId,
  });
}
