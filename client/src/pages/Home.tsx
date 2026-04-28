import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Zap, Trophy, Users, Calendar } from 'lucide-react';
import { usePlayers } from '@/hooks/usePlayers';
import { useMatches } from '@/hooks/useMatches';
import { useFixtures } from '@/hooks/useFixtures';
import MatchCard from '@/components/cards/MatchCard';
import PlayerCard from '@/components/cards/PlayerCard';
import { SectionLoader } from '@/components/shared/PageLoader';
import { format, formatDistanceToNow } from 'date-fns';
import { FixtureStatusBadge } from '@/components/shared/Badge';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0 },
};

export default function Home() {
  const { data: matchData, isLoading: matchesLoading } = useMatches({ limit: 5 });
  const { data: playerData, isLoading: playersLoading } = usePlayers({ limit: 6, position: 'FWD' });
  const { data: fixtures, isLoading: fixturesLoading } = useFixtures({ status: 'UPCOMING' });

  const upcomingFixtures = fixtures?.slice(0, 3) || [];
  const recentMatches = matchData?.matches || [];
  const topPlayers = playerData?.players || [];

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(0,82,155,0.3) 0%, rgba(10,14,26,0) 70%), radial-gradient(ellipse 50% 40% at 80% 60%, rgba(200,16,46,0.15) 0%, transparent 60%)',
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(254,190,16,0.05)_0%,transparent_70%)]" />
          {/* Animated orbs */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-rm-blue/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rm-gold/5 rounded-full blur-3xl"
          />
        </div>

        <div className="section-container relative z-10 text-center pt-32 pb-24">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rm-gold/10 border border-rm-gold/20 text-rm-gold text-sm font-medium mb-8"
          >
            <Zap size={14} />
            Season 2024/25 · La Liga & Champions League
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl tracking-widest text-white mb-4 leading-none"
          >
            <span className="text-gold-gradient">REAL</span>
            <br />
            MADRID
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/50 text-lg md:text-xl max-w-xl mx-auto mb-10"
          >
            The most successful football club in history. Explore players, matches, fixtures, and more.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/players" className="btn-primary text-base px-8 py-4">
              <Users size={18} /> Meet the Squad
            </Link>
            <Link to="/matches" className="btn-secondary text-base px-8 py-4">
              <Trophy size={18} /> Match Results
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-3 gap-6 mt-20 max-w-xl mx-auto"
          >
            {[
              { label: 'UCL Titles', value: '15' },
              { label: 'La Liga Titles', value: '36' },
              { label: 'Founded', value: '1902' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="font-display text-4xl text-rm-gold tracking-widest">{value}</p>
                <p className="text-white/30 text-xs uppercase tracking-widest mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1, duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
        >
          <div className="w-px h-12 bg-gradient-to-b from-rm-gold/40 to-transparent" />
        </motion.div>
      </section>

      {/* ── Recent Results ─────────────────────────────────────── */}
      <section className="py-20">
        <div className="section-container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-rm-gold text-xs uppercase tracking-widest font-semibold mb-2">Latest</p>
              <h2 className="font-display text-3xl md:text-4xl text-white tracking-widest">RECENT RESULTS</h2>
            </div>
            <Link to="/matches" className="btn-ghost text-sm flex items-center gap-1">
              View All <ChevronRight size={16} />
            </Link>
          </div>

          {matchesLoading ? (
            <SectionLoader />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentMatches.map((match, i) => (
                <MatchCard key={match.id} match={match} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Upcoming Fixtures ───────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-transparent to-dark-100/30">
        <div className="section-container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-rm-gold text-xs uppercase tracking-widest font-semibold mb-2">Schedule</p>
              <h2 className="font-display text-3xl md:text-4xl text-white tracking-widest">UPCOMING FIXTURES</h2>
            </div>
            <Link to="/fixtures" className="btn-ghost text-sm flex items-center gap-1">
              Full Schedule <ChevronRight size={16} />
            </Link>
          </div>

          {fixturesLoading ? (
            <SectionLoader />
          ) : (
            <div className="flex flex-col gap-3">
              {upcomingFixtures.map((fixture, i) => (
                <motion.div
                  key={fixture.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card border border-white/5 p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[48px]">
                      <p className="font-display text-rm-gold text-2xl leading-none">
                        {fixture.match ? format(new Date(fixture.match.date), 'd') : '-'}
                      </p>
                      <p className="text-white/30 text-xs uppercase">
                        {fixture.match ? format(new Date(fixture.match.date), 'MMM') : ''}
                      </p>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div>
                      <p className="text-white font-semibold">
                        {fixture.isHome ? 'Real Madrid' : fixture.match?.opponent} vs {fixture.isHome ? fixture.match?.opponent : 'Real Madrid'}
                      </p>
                      <p className="text-white/40 text-xs mt-0.5 flex items-center gap-1">
                        <Calendar size={10} />
                        {fixture.stadium} · {fixture.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <FixtureStatusBadge status={fixture.status} />
                    {fixture.ticketUrl && (
                      <a href={fixture.ticketUrl} target="_blank" rel="noreferrer"
                        className="text-rm-gold text-xs hover:underline">
                        Tickets
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
              {upcomingFixtures.length === 0 && (
                <p className="text-white/30 text-center py-8">No upcoming fixtures scheduled.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Top Players ────────────────────────────────────────── */}
      <section className="py-20">
        <div className="section-container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-rm-gold text-xs uppercase tracking-widest font-semibold mb-2">Galácticos</p>
              <h2 className="font-display text-3xl md:text-4xl text-white tracking-widest">STAR PLAYERS</h2>
            </div>
            <Link to="/players" className="btn-ghost text-sm flex items-center gap-1">
              Full Squad <ChevronRight size={16} />
            </Link>
          </div>

          {playersLoading ? (
            <SectionLoader />
          ) : (
            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
              variants={{ animate: { transition: { staggerChildren: 0.07 } } }}
              initial="initial"
              animate="animate"
            >
              {topPlayers.map((player, i) => (
                <PlayerCard key={player.id} player={player} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
