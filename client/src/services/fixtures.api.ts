import { api } from './axios';
import type { ApiResponse, Fixture } from '@/types';

interface FixturesParams {
  month?: number;
  year?: number;
  status?: string;
}

export const fixturesApi = {
  getAll: async (params: FixturesParams = {}) => {
    const res = await api.get<ApiResponse<Fixture[]>>('/fixtures', { params });
    return res.data;
  },

  getById: async (id: number) => {
    const res = await api.get<ApiResponse<Fixture>>(`/fixtures/${id}`);
    return res.data;
  },

  create: async (data: Partial<Fixture>) => {
    const res = await api.post<ApiResponse<Fixture>>('/fixtures', data);
    return res.data;
  },

  update: async (id: number, data: Partial<Fixture>) => {
    const res = await api.put<ApiResponse<Fixture>>(`/fixtures/${id}`, data);
    return res.data;
  },
};
