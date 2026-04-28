import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { useFixtures, useCreateFixture, useUpdateFixture } from '@/hooks/useFixtures';
import { FixtureStatusBadge } from '@/components/shared/Badge';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState } from '@/components/shared/States';
import type { Fixture, FixtureStatus } from '@/types';

const schema = z.object({
  matchId: z.coerce.number().min(1),
  isHome: z.boolean(),
  stadium: z.string().min(2),
  location: z.string().min(2),
  ticketUrl: z.string().optional(),
  status: z.enum(['UPCOMING', 'LIVE', 'COMPLETED', 'POSTPONED']),
});

type FixtureForm = z.infer<typeof schema>;

export default function ManageFixtures() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<Fixture | null>(null);

  const { data: fixtures, isLoading } = useFixtures();
  const createFixture = useCreateFixture();
  const updateFixture = useUpdateFixture();

  const { register, handleSubmit, reset } = useForm<FixtureForm, unknown, FixtureForm>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: { isHome: true, status: 'UPCOMING' },
  });

  const openCreate = () => { reset(); setEditing(null); setSheetOpen(true); };
  const openEdit = (f: Fixture) => {
    setEditing(f);
    reset({ matchId: f.matchId, isHome: f.isHome, stadium: f.stadium, location: f.location, ticketUrl: f.ticketUrl || '', status: f.status });
    setSheetOpen(true);
  };

  const onSubmit = async (data: FixtureForm) => {
    if (editing) await updateFixture.mutateAsync({ id: editing.id, data });
    else await createFixture.mutateAsync(data);
    setSheetOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white tracking-widest">FIXTURES</h1>
          <p className="text-white/30 text-sm mt-1">{fixtures?.length ?? 0} fixtures</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Add Fixture</button>
      </div>

      {isLoading ? <SectionLoader /> : !fixtures?.length ? (
        <EmptyState title="No fixtures" action={{ label: 'Add Fixture', onClick: openCreate }} />
      ) : (
        <div className="glass-card border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Date', 'Opponent', 'Venue', 'Location', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-white/30 text-xs uppercase tracking-widest">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fixtures.map((f, i) => (
                  <motion.tr key={f.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                    className="border-b border-white/5 hover:bg-white/2">
                    <td className="px-4 py-3 text-white/50 text-xs">{f.match ? format(new Date(f.match.date), 'MMM d, yyyy') : '-'}</td>
                    <td className="px-4 py-3 text-white font-medium">{f.isHome ? 'Real Madrid' : f.match?.opponent} vs {f.isHome ? f.match?.opponent : 'Real Madrid'}</td>
                    <td className="px-4 py-3 text-white/60">{f.stadium}</td>
                    <td className="px-4 py-3 text-white/40">{f.location}</td>
                    <td className="px-4 py-3"><FixtureStatusBadge status={f.status} /></td>
                    <td className="px-4 py-3">
                      <button onClick={() => openEdit(f)} className="p-2 rounded-lg text-white/40 hover:text-rm-gold hover:bg-rm-gold/10"><Pencil size={14} /></button>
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheetOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-dark-100 border-l border-white/10 z-50 overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl text-white tracking-widest">{editing ? 'EDIT FIXTURE' : 'ADD FIXTURE'}</h2>
                  <button onClick={() => setSheetOpen(false)}><X size={20} className="text-white/40" /></button>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="text-white/60 text-sm mb-1 block">Match ID</label>
                    <input {...register('matchId')} type="number" className="form-input" placeholder="1" />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-1 block">Stadium</label>
                    <input {...register('stadium')} className="form-input" placeholder="Santiago Bernabéu" />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-1 block">Location</label>
                    <input {...register('location')} className="form-input" placeholder="Madrid, Spain" />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-1 block">Ticket URL (optional)</label>
                    <input {...register('ticketUrl')} className="form-input" placeholder="https://..." />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-1 block">Status</label>
                    <select {...register('status')} className="form-input">
                      {(['UPCOMING', 'LIVE', 'COMPLETED', 'POSTPONED'] as FixtureStatus[]).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <input {...register('isHome')} type="checkbox" id="isHomeF" className="w-4 h-4 accent-rm-gold" />
                    <label htmlFor="isHomeF" className="text-white/60 text-sm">Home fixture</label>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setSheetOpen(false)} className="btn-secondary flex-1">Cancel</button>
                    <button type="submit" className="btn-primary flex-1">{editing ? 'Update' : 'Create'}</button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
