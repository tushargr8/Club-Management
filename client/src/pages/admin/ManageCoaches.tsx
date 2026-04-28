import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Trophy } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { useCoaches, useCreateCoach, useUpdateCoach, useDeleteCoach } from '@/hooks/useCoaches';
import { ConfirmModal } from '@/components/shared/Modal';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState } from '@/components/shared/States';
import type { Coach } from '@/types';

const schema = z.object({
  name: z.string().min(2),
  nationality: z.string().min(2),
  tenureStart: z.string().min(1),
  tenureEnd: z.string().optional(),
  trophies: z.coerce.number().min(0),
  matchesMgd: z.coerce.number().min(0),
  wins: z.coerce.number().min(0),
  losses: z.coerce.number().min(0),
  draws: z.coerce.number().min(0),
  isCurrent: z.boolean(),
  bio: z.string().optional(),
  photoUrl: z.string().optional(),
});

type CoachForm = z.infer<typeof schema>;

const FALLBACK = 'https://ui-avatars.com/api/?background=151929&color=FEBE10&bold=true&size=64&name=';

export default function ManageCoaches() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<Coach | null>(null);
  const [deleting, setDeleting] = useState<Coach | null>(null);

  const { data: coaches, isLoading } = useCoaches();
  const createCoach = useCreateCoach();
  const updateCoach = useUpdateCoach();
  const deleteCoach = useDeleteCoach();

  const { register, handleSubmit, reset } = useForm<CoachForm, unknown, CoachForm>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: { trophies: 0, matchesMgd: 0, wins: 0, losses: 0, draws: 0, isCurrent: false },
  });

  const openCreate = () => { reset(); setEditing(null); setSheetOpen(true); };
  const openEdit = (c: Coach) => {
    setEditing(c);
    reset({ name: c.name, nationality: c.nationality, tenureStart: c.tenureStart.split('T')[0], tenureEnd: c.tenureEnd?.split('T')[0] || '', trophies: c.trophies, matchesMgd: c.matchesMgd, wins: c.wins, losses: c.losses, draws: c.draws, isCurrent: c.isCurrent, bio: c.bio || '', photoUrl: c.photoUrl || '' });
    setSheetOpen(true);
  };

  const onSubmit = async (data: CoachForm) => {
    const payload = { ...data, tenureEnd: data.tenureEnd || undefined };
    if (editing) await updateCoach.mutateAsync({ id: editing.id, data: payload });
    else await createCoach.mutateAsync(payload);
    setSheetOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white tracking-widest">COACHES</h1>
          <p className="text-white/30 text-sm mt-1">{coaches?.length ?? 0} coaches</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Add Coach</button>
      </div>

      {isLoading ? <SectionLoader /> : !coaches?.length ? (
        <EmptyState title="No coaches" action={{ label: 'Add Coach', onClick: openCreate }} />
      ) : (
        <div className="flex flex-col gap-3">
          {coaches.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`glass-card border p-5 flex items-center gap-4 ${c.isCurrent ? 'border-rm-gold/20' : 'border-white/5'}`}>
              <img src={c.photoUrl || `${FALLBACK}${encodeURIComponent(c.name)}`} alt={c.name}
                className="w-14 h-14 rounded-xl object-cover border border-white/10 flex-shrink-0"
                onError={e => { (e.target as HTMLImageElement).src = `${FALLBACK}${encodeURIComponent(c.name)}`; }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-semibold">{c.name}</h3>
                  {c.isCurrent && <span className="px-2 py-0.5 rounded-full bg-rm-gold/20 text-rm-gold text-xs">Current</span>}
                </div>
                <p className="text-white/40 text-xs mt-0.5">{c.nationality} · {format(new Date(c.tenureStart), 'yyyy')} – {c.tenureEnd ? format(new Date(c.tenureEnd), 'yyyy') : 'Present'}</p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-white/40">
                  <span className="flex items-center gap-1"><Trophy size={10} className="text-rm-gold" />{c.trophies}</span>
                  <span>{c.wins}W {c.draws}D {c.losses}L</span>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(c)} className="p-2 rounded-lg text-white/40 hover:text-rm-gold hover:bg-rm-gold/10"><Pencil size={14} /></button>
                <button onClick={() => setDeleting(c)} className="p-2 rounded-lg text-white/40 hover:text-rm-red hover:bg-rm-red/10"><Trash2 size={14} /></button>
              </div>
            </motion.div>
          ))}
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
                  <h2 className="font-display text-2xl text-white tracking-widest">{editing ? 'EDIT COACH' : 'ADD COACH'}</h2>
                  <button onClick={() => setSheetOpen(false)}><X size={20} className="text-white/40" /></button>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div><label className="text-white/60 text-sm mb-1 block">Name</label><input {...register('name')} className="form-input" /></div>
                  <div><label className="text-white/60 text-sm mb-1 block">Nationality</label><input {...register('nationality')} className="form-input" /></div>
                  <div><label className="text-white/60 text-sm mb-1 block">Photo URL</label><input {...register('photoUrl')} className="form-input" placeholder="https://..." /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="text-white/60 text-sm mb-1 block">Tenure Start</label><input {...register('tenureStart')} type="date" className="form-input" /></div>
                    <div><label className="text-white/60 text-sm mb-1 block">Tenure End</label><input {...register('tenureEnd')} type="date" className="form-input" /></div>
                    <div><label className="text-white/60 text-sm mb-1 block">Trophies</label><input {...register('trophies')} type="number" className="form-input" /></div>
                    <div><label className="text-white/60 text-sm mb-1 block">Matches</label><input {...register('matchesMgd')} type="number" className="form-input" /></div>
                    <div><label className="text-white/60 text-sm mb-1 block">Wins</label><input {...register('wins')} type="number" className="form-input" /></div>
                    <div><label className="text-white/60 text-sm mb-1 block">Losses</label><input {...register('losses')} type="number" className="form-input" /></div>
                    <div><label className="text-white/60 text-sm mb-1 block">Draws</label><input {...register('draws')} type="number" className="form-input" /></div>
                  </div>
                  <div><label className="text-white/60 text-sm mb-1 block">Bio</label><textarea {...register('bio')} className="form-input h-24 resize-none" /></div>
                  <div className="flex items-center gap-2"><input {...register('isCurrent')} type="checkbox" id="isCurrent" className="w-4 h-4 accent-rm-gold" /><label htmlFor="isCurrent" className="text-white/60 text-sm">Current manager</label></div>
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

      <ConfirmModal isOpen={!!deleting} onClose={() => setDeleting(null)}
        onConfirm={async () => { if (deleting) { await deleteCoach.mutateAsync(deleting.id); setDeleting(null); } }}
        title={`Delete ${deleting?.name}?`} description="This will permanently remove this coach from the platform."
        isLoading={deleteCoach.isPending} />
    </div>
  );
}
