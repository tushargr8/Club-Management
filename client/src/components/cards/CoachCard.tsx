import { motion } from 'framer-motion';
import { Trophy, MapPin, Calendar } from 'lucide-react';
import { format, differenceInYears } from 'date-fns';
import type { Coach } from '@/types';

const FALLBACK = 'https://ui-avatars.com/api/?background=151929&color=FEBE10&bold=true&size=128&name=';

interface CoachCardProps {
  coach: Coach;
  index?: number;
  featured?: boolean;
}

export default function CoachCard({ coach, index = 0, featured = false }: CoachCardProps) {
  const tenure = coach.tenureEnd
    ? `${format(new Date(coach.tenureStart), 'yyyy')} – ${format(new Date(coach.tenureEnd), 'yyyy')}`
    : `${format(new Date(coach.tenureStart), 'yyyy')} – Present`;

  const yearsManaged = differenceInYears(
    coach.tenureEnd ? new Date(coach.tenureEnd) : new Date(),
    new Date(coach.tenureStart),
  );

  const winRate = coach.matchesMgd > 0
    ? Math.round((coach.wins / coach.matchesMgd) * 100)
    : 0;

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card border border-rm-gold/20 p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-rm-gold/5 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="relative flex flex-col md:flex-row gap-8 items-start">
          <img
            src={coach.photoUrl || `${FALLBACK}${encodeURIComponent(coach.name)}`}
            alt={coach.name}
            className="w-32 h-32 rounded-2xl object-cover border-2 border-rm-gold/30 flex-shrink-0"
            onError={(e) => { (e.target as HTMLImageElement).src = `${FALLBACK}${encodeURIComponent(coach.name)}`; }}
          />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-full bg-rm-gold/20 text-rm-gold text-xs font-semibold uppercase tracking-widest">Current Manager</span>
            </div>
            <h2 className="font-display text-4xl text-white tracking-widest mb-1">{coach.name}</h2>
            <p className="text-white/50 text-sm mb-4 flex items-center gap-2">
              <MapPin size={12} /> {coach.nationality} &nbsp;·&nbsp; <Calendar size={12} /> {tenure}
            </p>
            {coach.bio && <p className="text-white/60 text-sm leading-relaxed max-w-xl mb-6">{coach.bio}</p>}
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: 'Matches', value: coach.matchesMgd },
                { label: 'Wins', value: coach.wins },
                { label: 'Win Rate', value: `${winRate}%` },
                { label: 'Trophies', value: coach.trophies },
              ].map(({ label, value }) => (
                <div key={label} className="text-center p-3 rounded-xl bg-white/5 border border-white/5">
                  <p className="font-display text-2xl text-rm-gold">{value}</p>
                  <p className="text-white/30 text-xs mt-0.5 uppercase tracking-wide">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="glass-card border border-white/5 hover:border-white/10 transition-all p-5 flex gap-4 items-start"
    >
      <img
        src={coach.photoUrl || `${FALLBACK}${encodeURIComponent(coach.name)}`}
        alt={coach.name}
        className="w-16 h-16 rounded-xl object-cover border border-white/10 flex-shrink-0"
        onError={(e) => { (e.target as HTMLImageElement).src = `${FALLBACK}${encodeURIComponent(coach.name)}`; }}
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-white">{coach.name}</h3>
        <p className="text-white/40 text-xs mt-0.5">{coach.nationality} · {tenure} ({yearsManaged}y)</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-white/50">
          <span className="flex items-center gap-1"><Trophy size={10} className="text-rm-gold" /> {coach.trophies} trophies</span>
          <span>{coach.wins}W {coach.draws}D {coach.losses}L</span>
          <span>{winRate}% win rate</span>
        </div>
      </div>
    </motion.div>
  );
}
