import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/services/auth.api';
import { useAuthStore } from '@/store/authStore';
import type { LoginForm, RegisterForm } from '@/types';
import { toast } from 'sonner';

export const useAuth = () => {
  const { user, isAuthenticated, setAuth, clearAuth } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: (data: LoginForm) => authApi.login(data),
    onSuccess: (res) => {
      if (res.data?.user && res.data?.accessToken) {
        setAuth(res.data.user, res.data.accessToken);
        toast.success('Welcome back!');
      }
    },
    onError: () => toast.error('Invalid email or password'),
  });

  const registerMutation = useMutation({
    mutationFn: (data: RegisterForm) => authApi.register(data),
    onSuccess: (res) => {
      if (res.data?.user && res.data?.accessToken) {
        setAuth(res.data.user, res.data.accessToken);
        toast.success('Account created!');
      }
    },
    onError: () => toast.error('Registration failed. Try again.'),
  });

  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      clearAuth();
      toast.success('Logged out');
    },
  });

  return {
    user,
    isAuthenticated,
    isAdmin: user?.role === 'ADMIN',
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
  };
};

export const useMe = () => {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => authApi.getMe(),
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data,
  });
};
