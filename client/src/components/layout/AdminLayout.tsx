import { NavLink, Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, Users, Trophy, Calendar, UserCheck, LogOut, ChevronLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const sidebarLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/players', icon: Users, label: 'Players' },
  { to: '/admin/matches', icon: Trophy, label: 'Matches' },
  { to: '/admin/fixtures', icon: Calendar, label: 'Fixtures' },
  { to: '/admin/coaches', icon: UserCheck, label: 'Coaches' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-dark-100 border-r border-white/5 flex flex-col fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-white/5">
          <div className="w-8 h-8 rounded-full bg-rm-gold/15 border border-rm-gold/30 flex items-center justify-center">
            <span className="text-rm-gold font-display text-sm">RM</span>
          </div>
          <div>
            <div className="font-display text-sm tracking-widest text-white">ADMIN</div>
            <div className="text-white/30 text-[10px] tracking-widest">PANEL</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {sidebarLinks.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-rm-gold/15 text-rm-gold border border-rm-gold/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4 space-y-2 border-t border-white/5 pt-4">
          <Link to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all">
            <ChevronLeft size={16} /> Back to Site
          </Link>
          <div className="flex items-center gap-3 px-4 py-2.5">
            <div className="w-7 h-7 rounded-full bg-rm-blue/30 border border-rm-blue/50 flex items-center justify-center text-xs text-rm-blue-200 font-semibold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/80 text-xs font-medium truncate">{user?.name}</p>
              <p className="text-white/30 text-[10px]">Administrator</p>
            </div>
            <button onClick={() => logout()} className="text-white/30 hover:text-white transition-colors">
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 min-h-screen bg-dark">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
