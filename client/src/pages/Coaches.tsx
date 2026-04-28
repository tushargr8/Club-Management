import { motion } from 'framer-motion';
import { useCoaches } from '@/hooks/useCoaches';
import CoachCard from '@/components/cards/CoachCard';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState, ErrorState } from '@/components/shared/States';

export default function Coaches() {
  const { data: coaches, isLoading, isError, refetch } = useCoaches();

  const currentCoach = coaches?.find(c => c.isCurrent);
  const pastCoaches = coaches?.filter(c => !c.isCurrent) || [];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-28 pb-20">
      <div className="section-container">
        <div className="mb-10">
          <p className="text-rm-gold text-xs uppercase tracking-widest font-semibold mb-2">Dugout</p>
          <h1 className="font-display text-5xl md:text-6xl text-white tracking-widest mb-4">COACHES</h1>
          <div className="gold-divider w-32" />
        </div>
        {isLoading ? <SectionLoader /> : isError ? <ErrorState onRetry={() => refetch()} /> : (
          <>
            {currentCoach && <div className="mb-12"><CoachCard coach={currentCoach} featured /></div>}
            {pastCoaches.length > 0 && (
              <>
                <h2 className="font-display text-2xl text-white tracking-widest mb-6">COACHING HISTORY</h2>
                <div className="flex flex-col gap-3">
                  {pastCoaches.map((coach, i) => <CoachCard key={coach.id} coach={coach} index={i} />)}
                </div>
              </>
            )}
            {!currentCoach && pastCoaches.length === 0 && <EmptyState title="No coaches data" />}
          </>
        )}
      </div>
    </motion.div>
  );
}
