import { api } from './axios';
import type { ApiResponse, Match } from '@/types';

interface MatchesParams {
  page?: number;
  limit?: number;
  result?: string;
  competition?: string;
}

export const matchesApi = {
  getAll: async (params: MatchesParams = {}) => {
    const res = await api.get<ApiResponse<Match[]>>('/matches', { params });
    return res.data;
  },

  getById: async (id: number) => {
    const res = await api.get<ApiResponse<Match>>(`/matches/${id}`);
    return res.data;
  },

  create: async (data: Partial<Match>) => {
    const res = await api.post<ApiResponse<Match>>('/matches', data);
    return res.data;
  },

  update: async (id: number, data: Partial<Match>) => {
    const res = await api.put<ApiResponse<Match>>(`/matches/${id}`, data);
    return res.data;
  },

  delete: async (id: number) => {
    const res = await api.delete<ApiResponse>(`/matches/${id}`);
    return res.data;
  },
};
