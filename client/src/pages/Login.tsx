import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { LoginForm } from '@/types';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function Login() {
  const { login, isLoggingIn } = useAuth();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: LoginForm) => {
    const res = await login(data).catch(() => null);
    if (res?.data?.user) {
      navigate(res.data.user.role === 'ADMIN' ? '/admin' : '/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-rm-blue/20 via-dark to-dark" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-rm-gold/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="glass-card border border-white/10 p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-full bg-rm-gold/10 border border-rm-gold/30 flex items-center justify-center mb-4">
              <span className="font-display text-rm-gold text-2xl">RM</span>
            </div>
            <h1 className="font-display text-3xl text-white tracking-widest">SIGN IN</h1>
            <p className="text-white/40 text-sm mt-1">Real Madrid CF Platform</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-white/60 text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="admin@realmadrid.com"
                  className="form-input pl-11"
                  autoComplete="email"
                />
              </div>
              {errors.email && <p className="text-rm-red text-xs mt-1.5">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-white/60 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="form-input pl-11 pr-12"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="text-rm-red text-xs mt-1.5">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={isLoggingIn} className="btn-primary w-full disabled:opacity-60">
              {isLoggingIn ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-dark/20 border-t-dark animate-spin" />
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 rounded-xl bg-white/3 border border-white/5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-2">Demo Credentials</p>
            <div className="space-y-1 text-xs text-white/40">
              <p>Admin: <span className="text-rm-gold">admin@realmadrid.com</span> / <span className="text-white/60">Admin@1234</span></p>
              <p>Fan: <span className="text-rm-gold">fan@realmadrid.com</span> / <span className="text-white/60">Fan@12345</span></p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
