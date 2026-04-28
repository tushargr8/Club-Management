import { motion } from 'framer-motion';
import { Users, Trophy, Target, TrendingUp, Activity, Clock } from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { useAdminStats, useAdminActivity } from '@/hooks/useAdmin';
import { SectionLoader } from '@/components/shared/PageLoader';

const KpiCard = ({ icon: Icon, label, value, sub, color }: {
  icon: React.ElementType; label: string; value: string | number; sub?: string; color: string;
}) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
    className="glass-card border border-white/5 p-6 relative overflow-hidden">
    <div className={`absolute -top-4 -right-4 w-24 h-24 rounded-full ${color} opacity-10 blur-xl`} />
    <div className={`w-10 h-10 rounded-xl ${color} bg-opacity-20 flex items-center justify-center mb-4`} style={{ background: 'rgba(255,255,255,0.05)' }}>
      <Icon size={20} className={color.replace('bg-', 'text-')} />
    </div>
    <p className="text-white/40 text-xs uppercase tracking-widest font-medium mb-1">{label}</p>
    <p className="font-display text-4xl text-white tracking-wider">{value}</p>
    {sub && <p className="text-white/30 text-xs mt-1">{sub}</p>}
  </motion.div>
);

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: activity, isLoading: activityLoading } = useAdminActivity();

  if (statsLoading) return <SectionLoader />;

  const overview = stats?.overview;
  const topScorers = stats?.topScorers || [];
  const recentMatches = stats?.recentMatches || [];

  const lineData = recentMatches.map(m => ({
    name: m.opponent.substring(0, 6),
    goals: m.isHome ? m.scoreHome : m.scoreAway,
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl text-white tracking-widest">DASHBOARD</h1>
        <p className="text-white/30 text-sm mt-1">Real Madrid CF · Season 2024/25</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard icon={Users} label="Active Players" value={overview?.totalPlayers ?? 0} color="bg-rm-blue" />
        <KpiCard icon={Trophy} label="Matches Won" value={overview?.wins ?? 0} sub={`of ${overview?.totalMatches ?? 0} played`} color="bg-emerald-500" />
        <KpiCard icon={Target} label="Total Goals" value={overview?.totalGoals ?? 0} color="bg-rm-gold" />
        <KpiCard icon={TrendingUp} label="Win Rate" value={`${overview?.winRate ?? 0}%`} sub={`${overview?.losses ?? 0}L · ${overview?.draws ?? 0}D`} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Goals per Match Chart */}
        <div className="xl:col-span-2 glass-card border border-white/5 p-6">
          <h2 className="font-display text-xl text-white tracking-widest mb-6">GOALS PER MATCH</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(15,20,35,0.95)', border: '1px solid rgba(254,190,16,0.2)', borderRadius: 12, color: '#fff' }} />
              <Line type="monotone" dataKey="goals" stroke="#FEBE10" strokeWidth={2.5} dot={{ fill: '#FEBE10', strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: '#FEBE10' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Scorers */}
        <div className="glass-card border border-white/5 p-6">
          <h2 className="font-display text-xl text-white tracking-widest mb-6">TOP SCORERS</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topScorers.slice(0, 6)} layout="vertical">
              <XAxis type="number" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" width={80} tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(15,20,35,0.95)', border: '1px solid rgba(254,190,16,0.2)', borderRadius: 12, color: '#fff' }} />
              <Bar dataKey="goals" radius={[0, 4, 4, 0]}>
                {topScorers.slice(0, 6).map((_, i) => (
                  <Cell key={i} fill={i === 0 ? '#FEBE10' : i === 1 ? '#C8102E' : '#00529B'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card border border-white/5 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Activity size={18} className="text-rm-gold" />
          <h2 className="font-display text-xl text-white tracking-widest">RECENT ACTIVITY</h2>
        </div>
        {activityLoading ? <SectionLoader /> : (
          <div className="space-y-3">
            {(activity || []).slice(0, 8).map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/3 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0
                  ${item.type === 'player' ? 'bg-rm-blue/20 text-rm-blue-200'
                    : item.type === 'match' ? 'bg-rm-red/20 text-rm-red'
                    : 'bg-rm-gold/20 text-rm-gold'}`}>
                  {item.type === 'player' ? 'P' : item.type === 'match' ? 'M' : 'C'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white/80 text-sm font-medium truncate">{item.name}</p>
                  <p className="text-white/30 text-xs capitalize">{item.action} · {item.type}</p>
                </div>
                <div className="flex items-center gap-1 text-white/25 text-xs flex-shrink-0">
                  <Clock size={10} />
                  {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                </div>
              </motion.div>
            ))}
            {(!activity || activity.length === 0) && <p className="text-white/30 text-sm text-center py-4">No recent activity</p>}
          </div>
        )}
      </div>
    </div>
  );
}
