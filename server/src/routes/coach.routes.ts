import { Router } from 'express';
import { getCoaches, getCoachById, createCoach, updateCoach, deleteCoach } from '../controllers/coach.controller';
import { requireAuth } from '../middleware/authGuard';
import { requireAdmin } from '../middleware/roleCheck';

const router = Router();

router.get('/', getCoaches);
router.get('/:id', getCoachById);
router.post('/', requireAuth, requireAdmin, createCoach);
router.put('/:id', requireAuth, requireAdmin, updateCoach);
router.delete('/:id', requireAuth, requireAdmin, deleteCoach);

export { router as coachRouter };
