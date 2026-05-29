import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Star } from 'lucide-react';
import { format } from 'date-fns';
import { useMatch } from '@/hooks/useMatches';
import { ResultBadge } from '@/components/shared/Badge';
import { PageLoader } from '@/components/shared/PageLoader';
import { ErrorState } from '@/components/shared/States';
import type { TimelineEvent } from '@/types';

const RM_CREST = 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg';
const FALLBACK_AVATAR = 'https://ui-avatars.com/api/?background=00529B&color=FEBE10&bold=true&size=64&name=';

const timelineEventLabel: Record<TimelineEvent['event'], string> = {
  GOAL: '⚽', YELLOW_CARD: '🟨', RED_CARD: '🟥', SUBSTITUTION: '🔄', PENALTY: '⚽ (P)',
};

export default function MatchDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: match, isLoading, isError, refetch } = useMatch(Number(id));

  if (isLoading) return <PageLoader />;
  if (isError || !match) return <div className="pt-28"><ErrorState onRetry={() => refetch()} /></div>;

  const timeline = (typeof match.timeline === 'string' ? JSON.parse(match.timeline) : match.timeline) || [];
  const hasStats = match.totalShots > 0 || match.possession > 0;
  const isWin = match.result === 'WIN';
  const isLoss = match.result === 'LOSS';
  const accentColor = isWin ? 'text-emerald-400' : isLoss ? 'text-rm-red' : 'text-rm-gold';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-28 pb-20">
      <div className="section-container">
        <Link to="/matches" className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Matches
        </Link>

        {/* Score Hero */}
        <div className="glass-card border border-white/5 p-8 mb-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-rm-blue/10 via-transparent to-rm-red/5 pointer-events-none" />
          <p className="text-white/40 text-xs uppercase tracking-widest mb-2">{match.competition}</p>
          <div className="flex items-center justify-center gap-6 md:gap-12 my-6">
            {/* Real Madrid */}
            <div className="flex flex-col items-center gap-2">
              <img src={RM_CREST} alt="Real Madrid" className="w-16 h-16 object-contain" />
              <span className="font-semibold text-white text-sm">Real Madrid</span>
            </div>
            {/* Score */}
            <div className="text-center">
              <div className="flex items-center gap-3">
                <span className={`font-display text-6xl md:text-8xl ${accentColor}`}>{match.scoreHome}</span>
                <span className="text-white/20 font-display text-4xl">-</span>
                <span className="font-display text-6xl md:text-8xl text-white/50">{match.scoreAway}</span>
              </div>
              <ResultBadge result={match.result} />
            </div>
            {/* Opponent */}
            <div className="flex flex-col items-center gap-2">
              {match.opponentLogo ? (
                <img src={match.opponentLogo} alt={match.opponent} className="w-16 h-16 object-contain" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-display text-2xl text-white/30">
                  {match.opponent[0]}
                </div>
              )}
              <span className="font-semibold text-white/70 text-sm">{match.opponent}</span>
            </div>
          </div>
          <div className="flex justify-center flex-wrap gap-4 text-white/40 text-xs">
            <span className="flex items-center gap-1"><Calendar size={11} />{format(new Date(match.date), 'MMMM d, yyyy')}</span>
            <span className="flex items-center gap-1"><MapPin size={11} />{match.venue}</span>
            <span>{match.isHome ? 'Home' : 'Away'}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Match Stats */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-xl text-white tracking-widest mb-4">MATCH STATS</h2>
            <div className="glass-card border border-white/5 p-5 space-y-4">
              {hasStats ? (
                [
                  { label: 'Possession', rm: `${match.possession}%`, opp: `${(100 - match.possession).toFixed(0)}%` },
                  { label: 'Total Shots', rm: match.totalShots, opp: '-' },
                  { label: 'Fouls', rm: match.fouls, opp: '-' },
                  { label: 'Yellow Cards', rm: match.yellowCards, opp: '-' },
                  { label: 'Red Cards', rm: match.redCards, opp: '-' },
                  { label: 'Free Kicks', rm: match.freeKicks, opp: '-' },
                ].map(({ label, rm, opp }) => (
                  <div key={label}>
                    <div className="flex justify-between text-xs text-white/40 mb-1.5">
                      <span className="font-semibold text-white/70">{rm}</span>
                      <span className="text-white/30">{label}</span>
                      <span>{opp}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: typeof match.possession === 'number' && label === 'Possession' ? `${match.possession}%` : '50%' }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="h-full bg-rm-gold rounded-full"
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-white/30 text-sm py-4 text-center">Stats not available for this match.</p>
              )}
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-xl text-white tracking-widest mb-4">TIMELINE</h2>
            {timeline.length > 0 ? (
              <div className="space-y-3">
                {timeline.map((event, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                    className="glass-card border border-white/5 p-3 flex items-center gap-3">
                    <span className="text-white/30 text-xs font-display w-8 text-right">{event.minute}'</span>
                    <span className="text-lg">{timelineEventLabel[event.event]}</span>
                    <span className="text-white/70 text-sm">{event.player}</span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-white/30 text-sm py-8 text-center">No timeline data available</p>
            )}
          </div>

          {/* Player Ratings */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-xl text-white tracking-widest mb-4">PLAYER RATINGS</h2>
            {match.playerStats && match.playerStats.length > 0 ? (
              <div className="space-y-2">
                {match.playerStats.map((stat) => (
                  <div key={stat.id} className="glass-card border border-white/5 p-3 flex items-center gap-3">
                    <img
                      src={stat.player?.photoUrl || `${FALLBACK_AVATAR}${encodeURIComponent(stat.player?.name || 'P')}`}
                      alt={stat.player?.name}
                      className="w-9 h-9 rounded-lg object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = `${FALLBACK_AVATAR}${encodeURIComponent(stat.player?.name || 'P')}`; }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{stat.player?.name}</p>
                      <p className="text-white/30 text-xs">{stat.goals > 0 && `${stat.goals} goal${stat.goals > 1 ? 's' : ''}`} {stat.assists > 0 && `${stat.assists} assist${stat.assists > 1 ? 's' : ''}`} {stat.minutesPlayed > 0 && `${stat.minutesPlayed}'`}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star size={10} className="text-rm-gold fill-rm-gold" />
                      <span className="text-white font-display text-sm">{stat.rating.toFixed(1)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-white/30 text-sm py-8 text-center">No player stats available</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
