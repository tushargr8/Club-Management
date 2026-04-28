import { api } from './axios';
import type { ApiResponse, Coach } from '@/types';

export const coachesApi = {
  getAll: async () => {
    const res = await api.get<ApiResponse<Coach[]>>('/coaches');
    return res.data;
  },

  getById: async (id: number) => {
    const res = await api.get<ApiResponse<Coach>>(`/coaches/${id}`);
    return res.data;
  },

  create: async (data: Partial<Coach>) => {
    const res = await api.post<ApiResponse<Coach>>('/coaches', data);
    return res.data;
  },

  update: async (id: number, data: Partial<Coach>) => {
    const res = await api.put<ApiResponse<Coach>>(`/coaches/${id}`, data);
    return res.data;
  },

  delete: async (id: number) => {
    const res = await api.delete<ApiResponse>(`/coaches/${id}`);
    return res.data;
  },
};
