import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { usePlayers } from '@/hooks/usePlayers';
import PlayerCard from '@/components/cards/PlayerCard';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState, ErrorState } from '@/components/shared/States';
import type { Position } from '@/types';

const positions: { label: string; value: string }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Goalkeepers', value: 'GK' },
  { label: 'Defenders', value: 'DEF' },
  { label: 'Midfielders', value: 'MID' },
  { label: 'Forwards', value: 'FWD' },
];

export default function Players() {
  const [search, setSearch] = useState('');
  const [position, setPosition] = useState('ALL');
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch } = usePlayers({
    search,
    position: position === 'ALL' ? undefined : position as Position,
    page,
    limit: 12,
  });

  const players = data?.players || [];
  const pagination = data?.pagination;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-20"
    >
      <div className="section-container">
        {/* Header */}
        <div className="mb-10">
          <p className="text-rm-gold text-xs uppercase tracking-widest font-semibold mb-2">The Squad</p>
          <h1 className="font-display text-5xl md:text-6xl text-white tracking-widest mb-4">PLAYERS</h1>
          <div className="gold-divider w-32" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search players..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="form-input pl-11"
            />
          </div>

          {/* Position Filter */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
            <SlidersHorizontal size={14} className="text-white/30 ml-2" />
            {positions.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => { setPosition(value); setPage(1); }}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  position === value
                    ? 'bg-rm-gold text-dark'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {pagination && (
          <p className="text-white/30 text-sm mb-6">
            Showing {players.length} of {pagination.total} players
          </p>
        )}

        {/* Grid */}
        {isLoading ? (
          <SectionLoader />
        ) : isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : players.length === 0 ? (
          <EmptyState
            title="No players found"
            description="Try adjusting your search or filters"
            action={{ label: 'Clear Filters', onClick: () => { setSearch(''); setPosition('ALL'); } }}
          />
        ) : (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
            initial="initial"
            animate="animate"
            variants={{ animate: { transition: { staggerChildren: 0.05 } } }}
          >
            {players.map((player, i) => (
              <PlayerCard key={player.id} player={player} index={i} />
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary px-4 py-2 text-sm disabled:opacity-30"
            >
              Previous
            </button>
            <span className="text-white/40 text-sm px-4">
              {page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
              disabled={page === pagination.totalPages}
              className="btn-secondary px-4 py-2 text-sm disabled:opacity-30"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
