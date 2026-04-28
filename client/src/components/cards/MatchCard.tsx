import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import type { Match } from '@/types';
import { ResultBadge } from '@/components/shared/Badge';

interface MatchCardProps {
  match: Match;
  index?: number;
}

const RM_CREST = 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg';

export default function MatchCard({ match, index = 0 }: MatchCardProps) {
  const isWin = match.result === 'WIN';
  const isLoss = match.result === 'LOSS';

  const borderColor = isWin
    ? 'hover:border-emerald-500/30'
    : isLoss
    ? 'hover:border-rm-red/30'
    : 'hover:border-rm-gold/20';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.02, y: -3 }}
    >
      <Link to={`/matches/${match.id}`}>
        <div className={`glass-card border border-white/5 ${borderColor} transition-all duration-300 p-5 group`}>
          {/* Competition + Date */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-white/40 font-medium uppercase tracking-wide">{match.competition}</span>
            <div className="flex items-center gap-1 text-white/30 text-xs">
              <Calendar size={10} />
              {format(new Date(match.date), 'MMM d, yyyy')}
            </div>
          </div>

          {/* Score row */}
          <div className="flex items-center justify-between gap-3 mb-4">
            {/* Real Madrid */}
            <div className="flex items-center gap-3 flex-1">
              <img src={RM_CREST} alt="Real Madrid" className="w-10 h-10 object-contain" />
              <span className="font-semibold text-white text-sm hidden sm:block truncate">Real Madrid</span>
            </div>

            {/* Score */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`font-display text-3xl ${isWin ? 'text-emerald-400' : isLoss ? 'text-rm-red' : 'text-rm-gold'}`}>
                {match.scoreHome}
              </span>
              <span className="text-white/20 font-display text-2xl">:</span>
              <span className="font-display text-3xl text-white/60">{match.scoreAway}</span>
            </div>

            {/* Opponent */}
            <div className="flex items-center gap-3 flex-1 justify-end">
              <span className="font-semibold text-white/70 text-sm hidden sm:block truncate text-right">{match.opponent}</span>
              {match.opponentLogo ? (
                <img src={match.opponentLogo} alt={match.opponent} className="w-10 h-10 object-contain" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30 text-xs font-display">
                  {match.opponent[0]}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-white/5">
            <div className="flex items-center gap-1 text-white/30 text-xs">
              <MapPin size={10} />
              <span className="truncate max-w-[140px]">{match.isHome ? 'Home' : 'Away'} · {match.venue}</span>
            </div>
            <ResultBadge result={match.result} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
