import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/players', label: 'Players' },
  { to: '/matches', label: 'Matches' },
  { to: '/fixtures', label: 'Fixtures' },
  { to: '/coaches', label: 'Coaches' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-dark/95 backdrop-blur-xl border-b border-white/5 shadow-xl' : 'bg-transparent'
        }`}
      >
        <nav className="section-container flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-rm-gold/10 border border-rm-gold/30 flex items-center justify-center group-hover:bg-rm-gold/20 transition-colors">
              <span className="text-rm-gold font-display text-lg">RM</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-xl tracking-widest text-white">REAL MADRID</span>
              <p className="text-white/40 text-xs tracking-widest -mt-1">CLUB DE FÚTBOL</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-rm-gold bg-rm-gold/10'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            {isAdmin && (
              <Link to="/admin" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-rm-gold bg-rm-gold/10 hover:bg-rm-gold/20 transition-colors">
                <Shield size={14} />
                Admin
              </Link>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                  <User size={14} className="text-rm-gold" />
                  <span className="text-sm text-white/80 max-w-[100px] truncate">{user?.name}</span>
                </div>
                <button
                  onClick={() => logout()}
                  className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all"
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm px-5 py-2.5">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-dark/98 backdrop-blur-xl border-b border-white/10 lg:hidden"
          >
            <div className="section-container py-6 flex flex-col gap-2">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive ? 'text-rm-gold bg-rm-gold/10' : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-rm-gold bg-rm-gold/10 font-medium flex items-center gap-2">
                  <Shield size={16} /> Admin Dashboard
                </Link>
              )}
              {!isAuthenticated && (
                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-primary mt-2">
                  Sign In
                </Link>
              )}
              {isAuthenticated && (
                <button onClick={() => { logout(); setMobileOpen(false); }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl text-white/60 hover:text-white">
                  <LogOut size={16} /> Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
