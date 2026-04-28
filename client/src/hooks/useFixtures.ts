import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fixturesApi } from '@/services/fixtures.api';
import type { Fixture } from '@/types';
import { toast } from 'sonner';

interface UseFixturesParams {
  month?: number;
  year?: number;
  status?: string;
}

export const useFixtures = (params: UseFixturesParams = {}) => {
  return useQuery({
    queryKey: ['fixtures', params],
    queryFn: () => fixturesApi.getAll(params),
    staleTime: 2 * 60 * 1000,
    select: (res) => res.data || [],
  });
};

export const useFixture = (id: number) => {
  return useQuery({
    queryKey: ['fixtures', id],
    queryFn: () => fixturesApi.getById(id),
    enabled: !!id,
    select: (res) => res.data,
  });
};

export const useCreateFixture = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Fixture>) => fixturesApi.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['fixtures'] }); toast.success('Fixture created!'); },
    onError: () => toast.error('Failed to create fixture'),
  });
};

export const useUpdateFixture = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Fixture> }) => fixturesApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['fixtures'] }); toast.success('Fixture updated!'); },
    onError: () => toast.error('Failed to update fixture'),
  });
};
