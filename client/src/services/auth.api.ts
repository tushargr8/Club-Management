import { api } from './axios';
import type { ApiResponse, User, LoginForm, RegisterForm } from '@/types';

export const authApi = {
  login: async (data: LoginForm) => {
    const res = await api.post<ApiResponse<{ user: User; accessToken: string }>>('/auth/login', data);
    return res.data;
  },

  register: async (data: RegisterForm) => {
    const res = await api.post<ApiResponse<{ user: User; accessToken: string }>>('/auth/register', data);
    return res.data;
  },

  logout: async () => {
    const res = await api.post<ApiResponse>('/auth/logout');
    return res.data;
  },

  refresh: async () => {
    const res = await api.post<ApiResponse<{ accessToken: string }>>('/auth/refresh');
    return res.data;
  },

  getMe: async () => {
    const res = await api.get<ApiResponse<User>>('/auth/me');
    return res.data;
  },
};
