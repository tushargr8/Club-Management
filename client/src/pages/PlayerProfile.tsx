import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Target, Award, Clock, Shirt, MapPin, Swords } from 'lucide-react';
import { format, differenceInYears } from 'date-fns';
import { usePlayer } from '@/hooks/usePlayers';
import { PositionBadge } from '@/components/shared/Badge';
import { PageLoader } from '@/components/shared/PageLoader';
import { ErrorState } from '@/components/shared/States';

const FALLBACK = 'https://ui-avatars.com/api/?background=00529B&color=FEBE10&bold=true&size=256&name=';

/* ── Circular Progress Ring ─────────────────────────────────── */
interface RingProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  label: string;
  delay?: number;
}

const CircularRing = ({ value, max = 100, size = 100, strokeWidth = 7, color, label, delay = 0 }: RingProps) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min((value / max) * 100, 100);
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {/* Progress */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, delay: delay + 0.3, ease: 'easeOut' }}
          />
        </svg>
        {/* Value text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.5 }}
            className="font-display text-2xl text-white tracking-wider"
          >
            {value}
          </motion.span>
        </div>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">{label}</span>
    </motion.div>
  );
};

/* ── Stat Info Card ─────────────────────────────────────────── */
const InfoCard = ({ label, value, delay = 0 }: { label: string; value: string | number; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="player-info-card"
  >
    <p className="text-white/35 text-[10px] uppercase tracking-[0.2em] font-semibold mb-1">{label}</p>
    <p className="font-display text-4xl text-white tracking-wider leading-none">{value}</p>
  </motion.div>
);

/* ── Main Component ─────────────────────────────────────────── */
export default function PlayerProfile() {
  const { id } = useParams<{ id: string }>();
  const { data: player, isLoading, isError, refetch } = usePlayer(Number(id));

  if (isLoading) return <PageLoader />;
  if (isError || !player) return <div className="pt-28"><ErrorState onRetry={() => refetch()} /></div>;

  const age = differenceInYears(new Date(), new Date(player.dateOfBirth));

  // Generate derived rating stats from available data
  const overallRating = Math.round(player.rating * 10);
  const goalsPerMatch = player.matchesPlayed > 0 ? (player.goals / player.matchesPlayed) : 0;
  const assistsPerMatch = player.matchesPlayed > 0 ? (player.assists / player.matchesPlayed) : 0;

  // Derive plausible attribute ratings from player stats
  const pace = Math.min(99, Math.round(60 + (overallRating / 3)));
  const shooting = Math.min(99, Math.round(40 + goalsPerMatch * 30 + overallRating / 4));
  const passing = Math.min(99, Math.round(45 + assistsPerMatch * 25 + overallRating / 4));
  const dribbling = Math.min(99, Math.round(50 + overallRating / 3 + goalsPerMatch * 10));
  const defense = player.position === 'DEF' || player.position === 'GK'
    ? Math.min(99, Math.round(60 + overallRating / 3))
    : Math.min(99, Math.round(20 + overallRating / 6));

  const ratingRings = [
    { value: overallRating, label: 'Overall', color: '#7C6EF6' },
    { value: pace, label: 'Pace', color: '#E8B828' },
    { value: shooting, label: 'Shooting', color: '#10D4A0' },
    { value: passing, label: 'Passing', color: '#10D4A0' },
    { value: dribbling, label: 'Dribbling', color: '#E8B828' },
    { value: defense, label: 'Defense', color: '#F0507E' },
  ];

  const avgRating = player.matchesPlayed > 0
    ? (player.goals + player.assists + player.rating * player.matchesPlayed) / player.matchesPlayed
    : player.rating;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="player-profile-page">
      {/* ── Hero Section ──────────────────────────────────────── */}
      <div className="player-hero">
        {/* Decorative background */}
        <div className="player-hero__bg" />
        <div className="player-hero__pattern" />

        {/* Back button */}
        <Link to="/players" className="player-hero__back">
          <ArrowLeft size={18} />
        </Link>

        {/* Content */}
        <div className="player-hero__content">
          <div className="player-hero__info">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <PositionBadge position={player.position} />
                <span className="text-white/25 text-xs">#{player.jerseyNo}</span>
              </div>
              <p className="text-white/40 text-sm font-medium tracking-wider">{player.nationality}</p>
              <h1 className="player-hero__name">{player.name}</h1>
              <p className="text-white/35 text-xs mt-1 flex items-center gap-1">
                <MapPin size={10} />
                Position: {
                  player.position === 'GK' ? 'Goalkeeper' :
                  player.position === 'DEF' ? 'Defender' :
                  player.position === 'MID' ? 'Midfielder' : 'Forward'
                }
              </p>
            </motion.div>

            {/* Quick stats row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="player-hero__quick-stats"
            >
              <div>
                <p className="text-white/30 text-[10px] uppercase tracking-wider">Value</p>
                <p className="font-display text-2xl text-white tracking-wider">{player.marketValue || 'N/A'}</p>
              </div>
              <div>
                <p className="text-white/30 text-[10px] uppercase tracking-wider">Points</p>
                <p className="font-display text-2xl text-white tracking-wider">{player.goals + player.assists}</p>
              </div>
              <div>
                <p className="text-white/30 text-[10px] uppercase tracking-wider">Average</p>
                <p className="font-display text-2xl text-white tracking-wider">{avgRating.toFixed(1)}</p>
              </div>
            </motion.div>
          </div>

          {/* Player image */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="player-hero__image-wrapper"
          >
            <img
              src={player.photoUrl || `${FALLBACK}${encodeURIComponent(player.name)}`}
              alt={player.name}
              className="player-hero__image"
              onError={(e) => { (e.target as HTMLImageElement).src = `${FALLBACK}${encodeURIComponent(player.name)}`; }}
            />
          </motion.div>
        </div>
      </div>

      {/* ── Stats Cards ───────────────────────────────────────── */}
      <div className="section-container py-8">
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          <InfoCard label="Age" value={age} delay={0.1} />
          <InfoCard label="Match Played" value={player.matchesPlayed} delay={0.2} />
          <InfoCard label="Goals Scored" value={player.goals} delay={0.3} />
        </div>
      </div>

      {/* ── Player Rating Rings ───────────────────────────────── */}
      <div className="section-container pb-8">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-2xl text-white tracking-widest mb-6"
        >
          Player Rating
        </motion.h2>
        <div className="player-rating-card">
          <div className="grid grid-cols-3 gap-y-8 gap-x-4 place-items-center py-6 px-4">
            {ratingRings.map((ring, i) => (
              <CircularRing
                key={ring.label}
                value={ring.value}
                color={ring.color}
                label={ring.label}
                delay={0.1 * i}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Match Stats Table ─────────────────────────────────── */}
      {player.stats && player.stats.length > 0 && (
        <div className="section-container pb-16">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-display text-2xl text-white tracking-widest mb-6"
          >
            Match History
          </motion.h2>
          <div className="player-match-history">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    {['Match', 'Competition', 'Result', 'Goals', 'Assists', 'Rating', 'Minutes'].map(h => (
                      <th key={h} className="text-left px-4 py-3.5 text-white/25 font-semibold text-[11px] uppercase tracking-[0.15em]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {player.stats.map((stat, i) => (
                    <motion.tr
                      key={stat.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-4 py-3.5 text-white font-medium flex items-center gap-2">
                        <Swords size={12} className="text-white/20" />
                        vs {stat.match?.opponent}
                      </td>
                      <td className="px-4 py-3.5 text-white/35">{stat.match?.competition}</td>
                      <td className="px-4 py-3.5">
                        <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                          stat.match?.result === 'WIN'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : stat.match?.result === 'LOSS'
                            ? 'bg-red-500/15 text-red-400'
                            : 'bg-yellow-500/15 text-yellow-400'
                        }`}>
                          {stat.match?.result}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-display text-lg text-rm-gold">{stat.goals}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-display text-lg text-white/60">{stat.assists}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="flex items-center gap-1 text-white/80">
                          <Star size={10} className="text-rm-gold fill-rm-gold" />
                          {stat.rating.toFixed(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-white/30 font-medium">{stat.minutesPlayed}'</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
