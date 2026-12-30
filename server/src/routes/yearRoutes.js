import { Router } from 'express';
import { z } from 'zod';
import {
  createImportantDate,
  createJoyItem,
  createMonthPlan,
  deleteImportantDate,
  deleteJoyItem,
  deleteMonthPlan,
  getYearOverview,
  loadHolidayPreset,
  toggleJoyItem,
  updateImportantDate,
  updateMonthPlan,
  upsertLifeCheck,
  upsertMonthlyReview,
} from '../controllers/yearController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

router.get('/', getYearOverview);

router.post(
  '/months/plans',
  validate(
    z.object({
      year: z.number().int().min(2025).max(2035).optional(),
      month: z.number().int().min(1).max(12),
      title: z.string().trim().min(1).max(140),
    })
  ),
  createMonthPlan
);
router.patch('/months/plans/:id', updateMonthPlan);
router.delete('/months/plans/:id', deleteMonthPlan);

router.post(
  '/dates',
  validate(
    z.object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      title: z.string().trim().min(1).max(140),
      category: z.enum(['birthday', 'anniversary', 'renewal', 'holiday', 'event']).optional(),
      notes: z.string().max(300).optional(),
    })
  ),
  createImportantDate
);
router.post('/dates/preset-holidays', loadHolidayPreset);
router.patch('/dates/:id', updateImportantDate);
router.delete('/dates/:id', deleteImportantDate);

router.put('/reviews/:month', upsertMonthlyReview);

router.post(
  '/joys',
  validate(z.object({ title: z.string().trim().min(1).max(140) })),
  createJoyItem
);
router.post('/joys/:id/toggle', toggleJoyItem);
router.delete('/joys/:id', deleteJoyItem);

router.put('/life-check', upsertLifeCheck);

export default router;
