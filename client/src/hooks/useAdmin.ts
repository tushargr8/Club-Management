import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/services/admin.api';

export const useAdminStats = () => {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: () => adminApi.getStats(),
    staleTime: 60 * 1000,
    refetchInterval: 30 * 1000,
    select: (res) => res.data,
  });
};

export const useAdminActivity = () => {
  return useQuery({
    queryKey: ['admin', 'activity'],
    queryFn: () => adminApi.getActivity(),
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
    select: (res) => res.data || [],
  });
};
