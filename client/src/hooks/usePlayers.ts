import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { playersApi } from '@/services/players.api';
import type { Player } from '@/types';
import { toast } from 'sonner';

interface UsePlayersParams {
  page?: number;
  limit?: number;
  search?: string;
  position?: string;
}

export const usePlayers = (params: UsePlayersParams = {}) => {
  return useQuery({
    queryKey: ['players', params],
    queryFn: () => playersApi.getAll(params),
    placeholderData: keepPreviousData,
    staleTime: 2 * 60 * 1000,
    select: (res) => ({ players: res.data || [], pagination: res.pagination }),
  });
};

export const usePlayer = (id: number) => {
  return useQuery({
    queryKey: ['players', id],
    queryFn: () => playersApi.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data,
  });
};

export const usePlayerStats = (id: number) => {
  return useQuery({
    queryKey: ['players', id, 'stats'],
    queryFn: () => playersApi.getStats(id),
    enabled: !!id,
    select: (res) => res.data || [],
  });
};

export const useCreatePlayer = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Player>) => playersApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['players'] });
      toast.success('Player created successfully!');
    },
    onError: () => toast.error('Failed to create player'),
  });
};

export const useUpdatePlayer = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Player> }) => playersApi.update(id, data),
    onMutate: async ({ id, data }) => {
      await qc.cancelQueries({ queryKey: ['players', id] });
      const prev = qc.getQueryData(['players', id]);
      qc.setQueryData(['players', id], (old: { data?: Player }) => ({
        ...old,
        data: { ...old?.data, ...data },
      }));
      return { prev };
    },
    onError: (_err, { id }, ctx) => {
      qc.setQueryData(['players', id], ctx?.prev);
      toast.error('Failed to update player');
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['players'] });
      toast.success('Player updated!');
    },
  });
};

export const useDeletePlayer = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => playersApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['players'] });
      toast.success('Player deleted');
    },
    onError: () => toast.error('Failed to delete player'),
  });
};
