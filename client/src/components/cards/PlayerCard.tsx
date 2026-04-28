import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Shirt } from 'lucide-react';
import type { Player } from '@/types';
import { PositionBadge } from '@/components/shared/Badge';

interface PlayerCardProps {
  player: Player;
  index?: number;
}

const FALLBACK_AVATAR = 'https://ui-avatars.com/api/?background=00529B&color=FEBE10&bold=true&size=128&name=';

export default function PlayerCard({ player, index = 0 }: PlayerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.03, y: -4 }}
    >
      <Link to={`/players/${player.id}`}>
        <div className="glass-card border border-white/5 hover:border-rm-gold/20 hover:shadow-card-hover transition-all duration-300 overflow-hidden group">
          {/* Photo Area */}
          <div className="relative h-52 bg-gradient-to-b from-rm-blue/20 to-dark overflow-hidden">
            {/* Jersey number background */}
            <span className="absolute top-2 right-3 font-display text-7xl text-white/5 leading-none select-none">
              {player.jerseyNo}
            </span>

            <img
              src={player.photoUrl || `${FALLBACK_AVATAR}${encodeURIComponent(player.name)}`}
              alt={player.name}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `${FALLBACK_AVATAR}${encodeURIComponent(player.name)}`;
              }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />

            {/* Position badge */}
            <div className="absolute top-3 left-3">
              <PositionBadge position={player.position} />
            </div>

            {/* Jersey No pill */}
            <div className="absolute bottom-3 left-3 bg-rm-gold/90 text-dark rounded-lg px-2.5 py-0.5 flex items-center gap-1">
              <Shirt size={12} />
              <span className="font-display text-sm leading-none">{player.jerseyNo}</span>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="font-semibold text-white text-base leading-tight group-hover:text-rm-gold transition-colors line-clamp-1">
              {player.name}
            </h3>
            <p className="text-white/40 text-xs mt-0.5">{player.nationality}</p>

            {/* Stats row */}
            <div className="mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-white/5">
              <div className="text-center">
                <p className="text-rm-gold font-display text-lg leading-none">{player.goals}</p>
                <p className="text-white/30 text-[10px] mt-0.5 uppercase tracking-wide">Goals</p>
              </div>
              <div className="text-center">
                <p className="text-white font-display text-lg leading-none">{player.assists}</p>
                <p className="text-white/30 text-[10px] mt-0.5 uppercase tracking-wide">Assists</p>
              </div>
              <div className="text-center flex flex-col items-center">
                <div className="flex items-center gap-0.5">
                  <Star size={10} className="text-rm-gold fill-rm-gold" />
                  <span className="text-white font-display text-lg leading-none">{player.rating.toFixed(1)}</span>
                </div>
                <p className="text-white/30 text-[10px] mt-0.5 uppercase tracking-wide">Rating</p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
