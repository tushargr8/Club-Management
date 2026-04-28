import { api } from './axios';
import type { ApiResponse, AdminStats, ActivityItem } from '@/types';

export const adminApi = {
  getStats: async () => {
    const res = await api.get<ApiResponse<AdminStats>>('/admin/stats');
    return res.data;
  },

  getActivity: async () => {
    const res = await api.get<ApiResponse<ActivityItem[]>>('/admin/activity');
    return res.data;
  },

  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await api.post<ApiResponse<{ url: string }>>('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data?.url || '';
  },
};
