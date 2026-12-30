import { Router } from 'express';
import { z } from 'zod';
import {
  copyLastWeek,
  createBlock,
  deleteBlock,
  getWeek,
  updateBlock,
} from '../controllers/weekController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

const createBlockSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date'),
  startMinutes: z.number().int().min(0).max(1410),
  durationMinutes: z.number().int().min(30).max(720),
  title: z.string().trim().min(1, 'Title is required').max(120),
  category: z.enum(['Work', 'Health', 'Personal', 'Meeting']),
  notes: z.string().max(500).optional(),
});

const updateBlockSchema = createBlockSchema.partial();

router.get('/', getWeek);
router.post('/blocks', validate(createBlockSchema), createBlock);
router.patch('/blocks/:id', validate(updateBlockSchema), updateBlock);
router.delete('/blocks/:id', deleteBlock);
router.post('/copy-last', copyLastWeek);

export default router;
