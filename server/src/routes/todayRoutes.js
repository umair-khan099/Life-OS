import { Router } from 'express';
import { z } from 'zod';
import { getTodayDashboard, upsertDailyLog } from '../controllers/todayController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

const logSchema = z.object({
  waterGlasses: z.number().min(0).max(30).optional(),
  sleepHours: z.number().min(0).max(24).optional(),
  sleepQuality: z.number().min(0).max(5).optional(),
  trainingDone: z.boolean().optional(),
  readingPages: z.number().min(0).max(500).optional(),
  mood: z.enum(['', 'great', 'good', 'okay', 'tired', 'rough']).optional(),
  reflection: z.string().max(1000).optional(),
  closeDay: z.boolean().optional(),
});

router.get('/', getTodayDashboard);
router.get('/:date', getTodayDashboard);
router.put('/:date/log', validate(logSchema), upsertDailyLog);

export default router;
