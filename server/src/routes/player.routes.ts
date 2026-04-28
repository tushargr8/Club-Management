import { Router } from 'express';
import {
  getPlayers, getPlayerById, createPlayer, updatePlayer, deletePlayer, getPlayerStats,
} from '../controllers/player.controller';
import { requireAuth } from '../middleware/authGuard';
import { requireAdmin } from '../middleware/roleCheck';

const router = Router();

router.get('/', getPlayers);
router.get('/:id', getPlayerById);
router.get('/:id/stats', getPlayerStats);
router.post('/', requireAuth, requireAdmin, createPlayer);
router.put('/:id', requireAuth, requireAdmin, updatePlayer);
router.delete('/:id', requireAuth, requireAdmin, deletePlayer);

export { router as playerRouter };
