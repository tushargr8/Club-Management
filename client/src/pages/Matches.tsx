import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMatches } from '@/hooks/useMatches';
import MatchCard from '@/components/cards/MatchCard';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState, ErrorState } from '@/components/shared/States';

const resultFilters = [
  { label: 'All', value: 'ALL' },
  { label: 'Wins', value: 'WIN' },
  { label: 'Draws', value: 'DRAW' },
  { label: 'Losses', value: 'LOSS' },
];

const competitions = ['All', 'La Liga', 'Champions League', 'Copa del Rey', 'Supercopa'];

export default function Matches() {
  const [resultFilter, setResultFilter] = useState('ALL');
  const [competition, setCompetition] = useState('All');
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch } = useMatches({
    result: resultFilter === 'ALL' ? undefined : resultFilter,
    competition: competition === 'All' ? undefined : competition,
    page,
    limit: 9,
  });

  const matches = data?.matches || [];
  const pagination = data?.pagination;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-28 pb-20">
      <div className="section-container">
        <div className="mb-10">
          <p className="text-rm-gold text-xs uppercase tracking-widest font-semibold mb-2">Results</p>
          <h1 className="font-display text-5xl md:text-6xl text-white tracking-widest mb-4">MATCHES</h1>
          <div className="gold-divider w-32" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
            {resultFilters.map(({ label, value }) => (
              <button key={value} onClick={() => { setResultFilter(value); setPage(1); }}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${resultFilter === value ? 'bg-rm-gold text-dark' : 'text-white/50 hover:text-white'}`}>
                {label}
              </button>
            ))}
          </div>
          <select
            value={competition}
            onChange={(e) => { setCompetition(e.target.value); setPage(1); }}
            className="form-input text-sm py-2 max-w-[200px]"
          >
            {competitions.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {isLoading ? <SectionLoader /> : isError ? <ErrorState onRetry={() => refetch()} /> :
          matches.length === 0 ? <EmptyState title="No matches found" description="Try different filters" action={{ label: 'Clear', onClick: () => { setResultFilter('ALL'); setCompetition('All'); } }} /> : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matches.map((match, i) => <MatchCard key={match.id} match={match} index={i} />)}
            </div>
          )}

        {pagination && pagination.totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary px-4 py-2 text-sm disabled:opacity-30">Previous</button>
            <span className="text-white/40 text-sm px-4">{page} / {pagination.totalPages}</span>
            <button onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))} disabled={page === pagination.totalPages} className="btn-secondary px-4 py-2 text-sm disabled:opacity-30">Next</button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
