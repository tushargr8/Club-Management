import { Router } from 'express';
import { getMatches, getMatchById, createMatch, updateMatch, deleteMatch } from '../controllers/match.controller';
import { requireAuth } from '../middleware/authGuard';
import { requireAdmin } from '../middleware/roleCheck';

const router = Router();

router.get('/', getMatches);
router.get('/:id', getMatchById);
router.post('/', requireAuth, requireAdmin, createMatch);
router.put('/:id', requireAuth, requireAdmin, updateMatch);
router.delete('/:id', requireAuth, requireAdmin, deleteMatch);

export { router as matchRouter };
