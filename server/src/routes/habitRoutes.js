import { Router } from 'express';
import { z } from 'zod';
import {
  createHabit,
  deleteHabit,
  listHabits,
  toggleHabitDate,
  updateHabit,
} from '../controllers/habitController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

const habitCreateSchema = z.object({
  title: z.string().trim().min(1, 'Habit name is required').max(120),
  cue: z.string().trim().max(120).optional(),
});

const habitUpdateSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  cue: z.string().trim().max(120).optional(),
  order: z.number().int().min(0).optional(),
});

const toggleSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

router.get('/', listHabits);
router.post('/', validate(habitCreateSchema), createHabit);
router.patch('/:id', validate(habitUpdateSchema), updateHabit);
router.post('/:id/toggle', validate(toggleSchema), toggleHabitDate);
router.delete('/:id', deleteHabit);

export default router;
