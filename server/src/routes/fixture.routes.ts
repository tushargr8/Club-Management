import { Router } from 'express';
import { getFixtures, getFixtureById, createFixture, updateFixture } from '../controllers/fixture.controller';
import { requireAuth } from '../middleware/authGuard';
import { requireAdmin } from '../middleware/roleCheck';

const router = Router();

router.get('/', getFixtures);
router.get('/:id', getFixtureById);
router.post('/', requireAuth, requireAdmin, createFixture);
router.put('/:id', requireAuth, requireAdmin, updateFixture);

export { router as fixtureRouter };
