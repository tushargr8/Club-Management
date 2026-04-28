import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { coachesApi } from '@/services/coaches.api';
import type { Coach } from '@/types';
import { toast } from 'sonner';

export const useCoaches = () => {
  return useQuery({
    queryKey: ['coaches'],
    queryFn: () => coachesApi.getAll(),
    staleTime: 10 * 60 * 1000,
    select: (res) => res.data || [],
  });
};

export const useCoach = (id: number) => {
  return useQuery({
    queryKey: ['coaches', id],
    queryFn: () => coachesApi.getById(id),
    enabled: !!id,
    select: (res) => res.data,
  });
};

export const useCreateCoach = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Coach>) => coachesApi.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['coaches'] }); toast.success('Coach created!'); },
    onError: () => toast.error('Failed to create coach'),
  });
};

export const useUpdateCoach = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Coach> }) => coachesApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['coaches'] }); toast.success('Coach updated!'); },
    onError: () => toast.error('Failed to update coach'),
  });
};

export const useDeleteCoach = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => coachesApi.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['coaches'] }); toast.success('Coach deleted'); },
    onError: () => toast.error('Failed to delete coach'),
  });
};
