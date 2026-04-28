import { api } from './axios';
import type { ApiResponse, Player, PlayerStat } from '@/types';

interface PlayersParams {
  page?: number;
  limit?: number;
  search?: string;
  position?: string;
}

export const playersApi = {
  getAll: async (params: PlayersParams = {}) => {
    const res = await api.get<ApiResponse<Player[]>>('/players', { params });
    return res.data;
  },

  getById: async (id: number) => {
    const res = await api.get<ApiResponse<Player>>(`/players/${id}`);
    return res.data;
  },

  getStats: async (id: number) => {
    const res = await api.get<ApiResponse<PlayerStat[]>>(`/players/${id}/stats`);
    return res.data;
  },

  create: async (data: Partial<Player>) => {
    const res = await api.post<ApiResponse<Player>>('/players', data);
    return res.data;
  },

  update: async (id: number, data: Partial<Player>) => {
    const res = await api.put<ApiResponse<Player>>(`/players/${id}`, data);
    return res.data;
  },

  delete: async (id: number) => {
    const res = await api.delete<ApiResponse>(`/players/${id}`);
    return res.data;
  },
};
