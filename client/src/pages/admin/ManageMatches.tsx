import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { useMatches, useCreateMatch, useUpdateMatch, useDeleteMatch } from '@/hooks/useMatches';
import { ResultBadge } from '@/components/shared/Badge';
import { ConfirmModal } from '@/components/shared/Modal';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState } from '@/components/shared/States';
import type { Match } from '@/types';

const schema = z.object({
  opponent: z.string().min(2),
  date: z.string().min(1),
  venue: z.string().min(2),
  isHome: z.boolean(),
  scoreHome: z.coerce.number().min(0),
  scoreAway: z.coerce.number().min(0),
  result: z.enum(['WIN', 'LOSS', 'DRAW']),
  competition: z.string().min(1),
  possession: z.coerce.number().min(0).max(100),
  totalShots: z.coerce.number().min(0),
  fouls: z.coerce.number().min(0),
  yellowCards: z.coerce.number().min(0),
  redCards: z.coerce.number().min(0),
  freeKicks: z.coerce.number().min(0),
});

type MatchForm = z.infer<typeof schema>;

export default function ManageMatches() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<Match | null>(null);
  const [deleting, setDeleting] = useState<Match | null>(null);

  const { data, isLoading } = useMatches({ limit: 50 });
  const createMatch = useCreateMatch();
  const updateMatch = useUpdateMatch();
  const deleteMatch = useDeleteMatch();
  const matches = data?.matches || [];

  const { register, handleSubmit, reset, formState: { errors } } = useForm<MatchForm, unknown, MatchForm>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: { isHome: true, scoreHome: 0, scoreAway: 0, result: 'WIN', possession: 50, totalShots: 0, fouls: 0, yellowCards: 0, redCards: 0, freeKicks: 0 },
  });

  const openCreate = () => { reset(); setEditing(null); setSheetOpen(true); };
  const openEdit = (m: Match) => {
    setEditing(m);
    reset({
      opponent: m.opponent, date: m.date.split('T')[0], venue: m.venue,
      isHome: m.isHome, scoreHome: m.scoreHome, scoreAway: m.scoreAway,
      result: m.result, competition: m.competition, possession: m.possession,
      totalShots: m.totalShots, fouls: m.fouls, yellowCards: m.yellowCards,
      redCards: m.redCards, freeKicks: m.freeKicks,
    });
    setSheetOpen(true);
  };

  const onSubmit = async (data: MatchForm) => {
    if (editing) await updateMatch.mutateAsync({ id: editing.id, data });
    else await createMatch.mutateAsync(data);
    setSheetOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white tracking-widest">MATCHES</h1>
          <p className="text-white/30 text-sm mt-1">{matches.length} matches recorded</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Add Match</button>
      </div>

      {isLoading ? <SectionLoader /> : matches.length === 0 ? (
        <EmptyState title="No matches" action={{ label: 'Add Match', onClick: openCreate }} />
      ) : (
        <div className="glass-card border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Date', 'Opponent', 'Score', 'Competition', 'Venue', 'Result', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-white/30 text-xs uppercase tracking-widest font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matches.map((m, i) => (
                  <motion.tr key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                    className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3 text-white/50 text-xs">{format(new Date(m.date), 'MMM d, yyyy')}</td>
                    <td className="px-4 py-3 text-white font-medium">{m.opponent}</td>
                    <td className="px-4 py-3">
                      <span className="font-display text-base text-rm-gold">{m.scoreHome}</span>
                      <span className="text-white/30 mx-1">-</span>
                      <span className="font-display text-base text-white/50">{m.scoreAway}</span>
                    </td>
                    <td className="px-4 py-3 text-white/50">{m.competition}</td>
                    <td className="px-4 py-3 text-white/40 text-xs">{m.isHome ? 'Home' : 'Away'}</td>
                    <td className="px-4 py-3"><ResultBadge result={m.result} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(m)} className="p-2 rounded-lg text-white/40 hover:text-rm-gold hover:bg-rm-gold/10 transition-all"><Pencil size={14} /></button>
                        <button onClick={() => setDeleting(m)} className="p-2 rounded-lg text-white/40 hover:text-rm-red hover:bg-rm-red/10 transition-all"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-lg bg-dark-100 border-l border-white/10 z-50 overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl text-white tracking-widest">{editing ? 'EDIT MATCH' : 'ADD MATCH'}</h2>
                  <button onClick={() => setSheetOpen(false)}><X size={20} className="text-white/40" /></button>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-white/60 text-sm mb-1 block">Opponent</label>
                      <input {...register('opponent')} className="form-input" placeholder="FC Barcelona" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Date</label>
                      <input {...register('date')} type="date" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Result</label>
                      <select {...register('result')} className="form-input">
                        <option value="WIN">Win</option>
                        <option value="DRAW">Draw</option>
                        <option value="LOSS">Loss</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Score (Home)</label>
                      <input {...register('scoreHome')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Score (Away)</label>
                      <input {...register('scoreAway')} type="number" className="form-input" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-white/60 text-sm mb-1 block">Venue</label>
                      <input {...register('venue')} className="form-input" placeholder="Santiago Bernabéu" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-white/60 text-sm mb-1 block">Competition</label>
                      <input {...register('competition')} className="form-input" placeholder="La Liga" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Possession %</label>
                      <input {...register('possession')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Total Shots</label>
                      <input {...register('totalShots')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Fouls</label>
                      <input {...register('fouls')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Yellow Cards</label>
                      <input {...register('yellowCards')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Red Cards</label>
                      <input {...register('redCards')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Free Kicks</label>
                      <input {...register('freeKicks')} type="number" className="form-input" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input {...register('isHome')} type="checkbox" id="isHome" className="w-4 h-4 accent-rm-gold" />
                    <label htmlFor="isHome" className="text-white/60 text-sm">Home match</label>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setSheetOpen(false)} className="btn-secondary flex-1">Cancel</button>
                    <button type="submit" disabled={createMatch.isPending || updateMatch.isPending} className="btn-primary flex-1">
                      {(createMatch.isPending || updateMatch.isPending) ? 'Saving...' : editing ? 'Update' : 'Create'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <ConfirmModal isOpen={!!deleting} onClose={() => setDeleting(null)} onConfirm={async () => { if (deleting) { await deleteMatch.mutateAsync(deleting.id); setDeleting(null); } }}
        title={`Delete match vs ${deleting?.opponent}?`} description="This will permanently delete the match and all associated player stats."
        isLoading={deleteMatch.isPending} />
    </div>
  );
}
