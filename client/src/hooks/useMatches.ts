import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { matchesApi } from '@/services/matches.api';
import type { Match } from '@/types';
import { toast } from 'sonner';

interface UseMatchesParams {
  page?: number;
  limit?: number;
  result?: string;
  competition?: string;
}

export const useMatches = (params: UseMatchesParams = {}) => {
  return useQuery({
    queryKey: ['matches', params],
    queryFn: () => matchesApi.getAll(params),
    placeholderData: keepPreviousData,
    staleTime: 2 * 60 * 1000,
    select: (res) => ({ matches: res.data || [], pagination: res.pagination }),
  });
};

export const useMatch = (id: number) => {
  return useQuery({
    queryKey: ['matches', id],
    queryFn: () => matchesApi.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data,
  });
};

export const useCreateMatch = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Match>) => matchesApi.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['matches'] }); toast.success('Match created!'); },
    onError: () => toast.error('Failed to create match'),
  });
};

export const useUpdateMatch = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Match> }) => matchesApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['matches'] }); toast.success('Match updated!'); },
    onError: () => toast.error('Failed to update match'),
  });
};

export const useDeleteMatch = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => matchesApi.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['matches'] }); toast.success('Match deleted'); },
    onError: () => toast.error('Failed to delete match'),
  });
};
