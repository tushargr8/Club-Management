import { motion } from 'framer-motion';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { useFixtures } from '@/hooks/useFixtures';
import { FixtureStatusBadge } from '@/components/shared/Badge';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState, ErrorState } from '@/components/shared/States';

export default function Fixtures() {
  const { data: fixtures, isLoading, isError, refetch } = useFixtures();

  const upcoming = fixtures?.filter(f => f.status === 'UPCOMING') || [];
  const past = fixtures?.filter(f => f.status !== 'UPCOMING') || [];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-28 pb-20">
      <div className="section-container">
        <div className="mb-10">
          <p className="text-rm-gold text-xs uppercase tracking-widest font-semibold mb-2">Schedule</p>
          <h1 className="font-display text-5xl md:text-6xl text-white tracking-widest mb-4">FIXTURES</h1>
          <div className="gold-divider w-32" />
        </div>

        {isLoading ? <SectionLoader /> : isError ? <ErrorState onRetry={() => refetch()} /> : (
          <>
            {upcoming.length > 0 && (
              <div className="mb-12">
                <h2 className="font-display text-2xl text-white tracking-widest mb-6">UPCOMING</h2>
                <div className="flex flex-col gap-3">
                  {upcoming.map((fixture, i) => (
                    <motion.div key={fixture.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                      className="glass-card border border-rm-blue/20 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-5">
                        <div className="text-center min-w-[52px] p-2 rounded-xl bg-rm-gold/10 border border-rm-gold/20">
                          <p className="font-display text-rm-gold text-2xl leading-none">{fixture.match ? format(new Date(fixture.match.date), 'd') : '-'}</p>
                          <p className="text-white/40 text-xs uppercase">{fixture.match ? format(new Date(fixture.match.date), 'MMM') : ''}</p>
                        </div>
                        <div>
                          <p className="text-white font-semibold">
                            {fixture.isHome ? 'Real Madrid' : fixture.match?.opponent} <span className="text-white/30">vs</span> {fixture.isHome ? fixture.match?.opponent : 'Real Madrid'}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 mt-1.5 text-white/40 text-xs">
                            <span className="flex items-center gap-1"><MapPin size={10} />{fixture.stadium}</span>
                            <span className="flex items-center gap-1"><Calendar size={10} />{fixture.location}</span>
                            {fixture.match?.competition && <span className="text-rm-gold">{fixture.match.competition}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <FixtureStatusBadge status={fixture.status} />
                        {fixture.ticketUrl && (
                          <a href={fixture.ticketUrl} target="_blank" rel="noreferrer"
                            className="flex items-center gap-1 text-xs text-rm-gold hover:underline">
                            <ExternalLink size={12} /> Tickets
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {past.length > 0 && (
              <div>
                <h2 className="font-display text-2xl text-white tracking-widest mb-6">COMPLETED</h2>
                <div className="flex flex-col gap-2">
                  {past.map((fixture, i) => (
                    <motion.div key={fixture.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                      className="glass-card border border-white/5 p-4 flex items-center justify-between gap-4 opacity-70">
                      <div className="flex items-center gap-4">
                        <span className="text-white/30 text-sm font-medium min-w-[80px]">
                          {fixture.match ? format(new Date(fixture.match.date), 'MMM d, yyyy') : '-'}
                        </span>
                        <span className="text-white/60 text-sm">
                          {fixture.isHome ? 'Real Madrid' : fixture.match?.opponent} vs {fixture.isHome ? fixture.match?.opponent : 'Real Madrid'}
                        </span>
                      </div>
                      <FixtureStatusBadge status={fixture.status} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {(upcoming.length === 0 && past.length === 0) && (
              <EmptyState title="No fixtures available" description="Check back soon for upcoming matches." />
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}
