import { Router } from 'express';
import { getAdminStats, getRecentActivity } from '../controllers/admin.controller';
import { upload, uploadImage } from '../controllers/upload.controller';
import { requireAuth } from '../middleware/authGuard';
import { requireAdmin } from '../middleware/roleCheck';

import { authRouter } from './auth.routes';
import { playerRouter } from './player.routes';
import { matchRouter } from './match.routes';
import { fixtureRouter } from './fixture.routes';
import { coachRouter } from './coach.routes';

const router = Router();

// Auth
router.use('/auth', authRouter);

// Public resources
router.use('/players', playerRouter);
router.use('/matches', matchRouter);
router.use('/fixtures', fixtureRouter);
router.use('/coaches', coachRouter);

// Admin analytics
router.get('/admin/stats', requireAuth, requireAdmin, getAdminStats);
router.get('/admin/activity', requireAuth, requireAdmin, getRecentActivity);

// Image upload
router.post('/upload/image', requireAuth, requireAdmin, upload.single('image'), uploadImage);

export { router as apiRouter };
