import { useQuery } from '@tanstack/react-query';
import { useLocale } from '../context/I18nContext';
import { KillerDetailDTO } from '../../infrastructure/http/dtos/KillerDTOs';

export function useKillerDetail(killerId: string | null) {
  const { locale } = useLocale();

  return useQuery({
    // RULE 2: locale forma parte de la cache key — cambiar locale = nueva fetch
    queryKey: ['killer-detail', killerId, locale],
    queryFn: async () => {
      if (!killerId) return null;
      const res = await fetch(`/api/v1/killers/${killerId}?locale=${locale}`);
      if (!res.ok) throw new Error(`Killer ${killerId} not found`);
      return res.json() as Promise<KillerDetailDTO>;
    },
    enabled: !!killerId,
    staleTime: 1000 * 60 * 5,
  });
}
