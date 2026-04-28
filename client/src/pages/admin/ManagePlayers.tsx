import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Search, X, Upload } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { usePlayers, useCreatePlayer, useUpdatePlayer, useDeletePlayer } from '@/hooks/usePlayers';
import { adminApi } from '@/services/admin.api';
import { PositionBadge } from '@/components/shared/Badge';
import { ConfirmModal } from '@/components/shared/Modal';
import { SectionLoader } from '@/components/shared/PageLoader';
import { EmptyState } from '@/components/shared/States';
import type { Player, Position, PlayerForm } from '@/types';

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  jerseyNo: z.coerce.number().min(1).max(99),
  position: z.enum(['GK', 'DEF', 'MID', 'FWD']),
  nationality: z.string().min(2, 'Nationality required'),
  dateOfBirth: z.string().min(1, 'DOB required'),
  photoUrl: z.string().optional(),
  goals: z.coerce.number().default(0),
  assists: z.coerce.number().default(0),
  matchesPlayed: z.coerce.number().default(0),
  rating: z.coerce.number().min(0).max(10).default(0),
  marketValue: z.string().optional(),
  isActive: z.boolean().default(true),
});

const FALLBACK = 'https://ui-avatars.com/api/?background=00529B&color=FEBE10&bold=true&size=64&name=';

export default function ManagePlayers() {
  const [search, setSearch] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editing, setEditing] = useState<Player | null>(null);
  const [deleting, setDeleting] = useState<Player | null>(null);
  const [uploading, setUploading] = useState(false);

  const { data, isLoading } = usePlayers({ search, limit: 50 });
  const createPlayer = useCreatePlayer();
  const updatePlayer = useUpdatePlayer();
  const deletePlayer = useDeletePlayer();

  const players = data?.players || [];

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<PlayerForm, unknown, PlayerForm>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: { goals: 0, assists: 0, matchesPlayed: 0, rating: 0, isActive: true },
  });

  const photoUrl = watch('photoUrl');

  const openCreate = () => { reset(); setEditing(null); setSheetOpen(true); };
  const openEdit = (p: Player) => {
    setEditing(p);
    reset({
      name: p.name, jerseyNo: p.jerseyNo, position: p.position,
      nationality: p.nationality, dateOfBirth: p.dateOfBirth.split('T')[0],
      photoUrl: p.photoUrl || '', goals: p.goals, assists: p.assists,
      matchesPlayed: p.matchesPlayed, rating: p.rating, marketValue: p.marketValue || '',
      isActive: p.isActive,
    });
    setSheetOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await adminApi.uploadImage(file);
      setValue('photoUrl', url);
    } catch { /* toast shown in service */ }
    finally { setUploading(false); }
  };

  const onSubmit = async (data: PlayerForm) => {
    if (editing) {
      await updatePlayer.mutateAsync({ id: editing.id, data });
    } else {
      await createPlayer.mutateAsync(data);
    }
    setSheetOpen(false);
    reset();
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    await deletePlayer.mutateAsync(deleting.id);
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white tracking-widest">PLAYERS</h1>
          <p className="text-white/30 text-sm mt-1">{players.length} players in squad</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus size={18} /> Add Player
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
        <input type="text" placeholder="Search players..." value={search}
          onChange={e => setSearch(e.target.value)} className="form-input pl-11 py-2.5 text-sm" />
      </div>

      {/* Table */}
      {isLoading ? <SectionLoader /> : players.length === 0 ? (
        <EmptyState title="No players found" action={{ label: 'Add Player', onClick: openCreate }} />
      ) : (
        <div className="glass-card border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Player', 'Pos', '#', 'Nationality', 'Goals', 'Assists', 'Rating', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-white/30 text-xs uppercase tracking-widest font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {players.map((p, i) => (
                  <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                    className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.photoUrl || `${FALLBACK}${encodeURIComponent(p.name)}`} alt={p.name}
                          className="w-9 h-9 rounded-lg object-cover border border-white/10"
                          onError={e => { (e.target as HTMLImageElement).src = `${FALLBACK}${encodeURIComponent(p.name)}`; }} />
                        <span className="text-white font-medium">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><PositionBadge position={p.position} /></td>
                    <td className="px-4 py-3 text-white/50 font-display">{p.jerseyNo}</td>
                    <td className="px-4 py-3 text-white/60">{p.nationality}</td>
                    <td className="px-4 py-3 text-rm-gold font-display text-base">{p.goals}</td>
                    <td className="px-4 py-3 text-white/70">{p.assists}</td>
                    <td className="px-4 py-3 text-white/70">{p.rating.toFixed(1)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(p)} className="p-2 rounded-lg text-white/40 hover:text-rm-gold hover:bg-rm-gold/10 transition-all">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => setDeleting(p)} className="p-2 rounded-lg text-white/40 hover:text-rm-red hover:bg-rm-red/10 transition-all">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sheet / Drawer */}
      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-lg bg-dark-100 border-l border-white/10 z-50 overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl text-white tracking-widest">{editing ? 'EDIT PLAYER' : 'ADD PLAYER'}</h2>
                  <button onClick={() => setSheetOpen(false)} className="text-white/40 hover:text-white"><X size={20} /></button>
                </div>

                {/* Photo upload */}
                <div className="mb-6">
                  <label className="block text-white/60 text-sm font-medium mb-2">Photo</label>
                  <div className="flex items-center gap-4">
                    <img src={photoUrl || `${FALLBACK}Player`} alt="Preview" className="w-16 h-16 rounded-xl object-cover border border-white/10" />
                    <label className={`btn-secondary text-xs cursor-pointer ${uploading ? 'opacity-50' : ''}`}>
                      <Upload size={14} /> {uploading ? 'Uploading...' : 'Upload Photo'}
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                    </label>
                    {photoUrl && (
                      <button onClick={() => setValue('photoUrl', '')} className="text-white/30 hover:text-white"><X size={14} /></button>
                    )}
                  </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-white/60 text-sm mb-1 block">Full Name</label>
                      <input {...register('name')} className="form-input" placeholder="Jude Bellingham" />
                      {errors.name && <p className="text-rm-red text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Jersey No.</label>
                      <input {...register('jerseyNo')} type="number" className="form-input" placeholder="5" />
                      {errors.jerseyNo && <p className="text-rm-red text-xs mt-1">{errors.jerseyNo.message}</p>}
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Position</label>
                      <select {...register('position')} className="form-input">
                        {(['GK', 'DEF', 'MID', 'FWD'] as Position[]).map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Nationality</label>
                      <input {...register('nationality')} className="form-input" placeholder="England" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Date of Birth</label>
                      <input {...register('dateOfBirth')} type="date" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Goals</label>
                      <input {...register('goals')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Assists</label>
                      <input {...register('assists')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Matches Played</label>
                      <input {...register('matchesPlayed')} type="number" className="form-input" />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm mb-1 block">Rating (0-10)</label>
                      <input {...register('rating')} type="number" step="0.1" className="form-input" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-white/60 text-sm mb-1 block">Market Value</label>
                      <input {...register('marketValue')} className="form-input" placeholder="€180M" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input {...register('isActive')} type="checkbox" id="isActive" className="w-4 h-4 accent-rm-gold" />
                    <label htmlFor="isActive" className="text-white/60 text-sm">Active in squad</label>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setSheetOpen(false)} className="btn-secondary flex-1">Cancel</button>
                    <button type="submit" disabled={createPlayer.isPending || updatePlayer.isPending} className="btn-primary flex-1">
                      {(createPlayer.isPending || updatePlayer.isPending) ? 'Saving...' : editing ? 'Update Player' : 'Create Player'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <ConfirmModal
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
        title={`Delete ${deleting?.name}?`}
        description="This action is permanent and cannot be undone. All player stats will be deleted."
        isLoading={deletePlayer.isPending}
      />
    </div>
  );
}
