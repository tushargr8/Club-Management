import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Target, Award, Clock } from 'lucide-react';
import { format, differenceInYears } from 'date-fns';
import { usePlayer } from '@/hooks/usePlayers';
import { PositionBadge } from '@/components/shared/Badge';
import { PageLoader } from '@/components/shared/PageLoader';
import { ErrorState } from '@/components/shared/States';

const FALLBACK = 'https://ui-avatars.com/api/?background=00529B&color=FEBE10&bold=true&size=256&name=';

const StatCard = ({ icon: Icon, label, value, color = 'text-rm-gold' }: {
  icon: React.ElementType; label: string; value: string | number; color?: string;
}) => (
  <div className="glass-card border border-white/5 p-5 text-center">
    <Icon size={20} className={`${color} mx-auto mb-2`} />
    <p className={`font-display text-4xl ${color} mb-1`}>{value}</p>
    <p className="text-white/30 text-xs uppercase tracking-widest">{label}</p>
  </div>
);

export default function PlayerProfile() {
  const { id } = useParams<{ id: string }>();
  const { data: player, isLoading, isError, refetch } = usePlayer(Number(id));

  if (isLoading) return <PageLoader />;
  if (isError || !player) return <div className="pt-28"><ErrorState onRetry={() => refetch()} /></div>;

  const age = differenceInYears(new Date(), new Date(player.dateOfBirth));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <div className="relative min-h-[60vh] flex items-end overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-rm-blue/30 via-dark to-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(254,190,16,0.08)_0%,transparent_60%)]" />

        {/* Large jersey number */}
        <div className="absolute top-1/2 right-8 -translate-y-1/2 font-display text-[20rem] text-white/[0.02] leading-none select-none pointer-events-none hidden xl:block">
          {player.jerseyNo}
        </div>

        {/* Player image */}
        <div className="absolute right-0 bottom-0 h-full w-1/2 flex items-end justify-center max-w-sm lg:max-w-lg">
          <img
            src={player.photoUrl || `${FALLBACK}${encodeURIComponent(player.name)}`}
            alt={player.name}
            className="h-full object-contain object-bottom"
            onError={(e) => { (e.target as HTMLImageElement).src = `${FALLBACK}${encodeURIComponent(player.name)}`; }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-transparent to-transparent" />
        </div>

        <div className="relative section-container pb-12 pt-36">
          <Link to="/players" className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> Back to Squad
          </Link>

          <div className="flex items-center gap-3 mb-3">
            <PositionBadge position={player.position} />
            <span className="text-white/30 text-sm">#{player.jerseyNo}</span>
            <span className="text-white/30 text-sm">·</span>
            <span className="text-white/50 text-sm">{player.nationality}</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl text-white tracking-widest mb-2 leading-none">
            {player.name.split(' ').map((part, i) => (
              <span key={i} className={i === player.name.split(' ').length - 1 ? 'text-gold-gradient' : ''}>
                {part} </span>
            ))}
          </h1>

          <div className="flex flex-wrap gap-4 mt-4 text-white/40 text-sm">
            <span>Age: <span className="text-white/70 font-medium">{age}</span></span>
            <span>DOB: <span className="text-white/70 font-medium">{format(new Date(player.dateOfBirth), 'MMM d, yyyy')}</span></span>
            {player.marketValue && (
              <span>Value: <span className="text-rm-gold font-semibold">{player.marketValue}</span></span>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="section-container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <StatCard icon={Target} label="Goals" value={player.goals} />
          <StatCard icon={Award} label="Assists" value={player.assists} color="text-blue-400" />
          <StatCard icon={Clock} label="Matches" value={player.matchesPlayed} color="text-white/70" />
          <StatCard icon={Star} label="Rating" value={player.rating.toFixed(1)} />
        </div>

        {/* Per-match stats */}
        {player.stats && player.stats.length > 0 && (
          <div>
            <h2 className="font-display text-2xl text-white tracking-widest mb-6">MATCH STATS</h2>
            <div className="glass-card border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Match', 'Competition', 'Result', 'Goals', 'Assists', 'Rating', 'Minutes'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-white/30 font-medium text-xs uppercase tracking-widest">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {player.stats.map((stat) => (
                      <tr key={stat.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="px-4 py-3 text-white font-medium">
                          vs {stat.match?.opponent}
                        </td>
                        <td className="px-4 py-3 text-white/40">{stat.match?.competition}</td>
                        <td className="px-4 py-3">
                          <span className={`font-semibold ${stat.match?.result === 'WIN' ? 'text-emerald-400' : stat.match?.result === 'LOSS' ? 'text-rm-red' : 'text-rm-gold'}`}>
                            {stat.match?.result}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-rm-gold font-display text-base">{stat.goals}</td>
                        <td className="px-4 py-3 text-white/70 font-display text-base">{stat.assists}</td>
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-1">
                            <Star size={10} className="text-rm-gold fill-rm-gold" />
                            {stat.rating.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-white/40">{stat.minutesPlayed}'</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
