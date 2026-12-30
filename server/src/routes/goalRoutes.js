import { Router } from 'express';
import { z } from 'zod';
import {
  createGoal,
  deleteGoal,
  listGoals,
  toggleMilestone,
  updateGoal,
} from '../controllers/goalController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

const milestoneSchema = z.object({
  _id: z.string().optional(),
  title: z.string().trim().min(1).max(140),
  completed: z.boolean().optional(),
});

const createGoalSchema = z.object({
  title: z.string().trim().min(1, 'Goal title is required').max(120),
  category: z.string().trim().max(40).optional(),
  description: z.string().max(600).optional(),
  doneDefinition: z.string().max(300).optional(),
  nextStep: z.string().max(200).optional(),
  quarter: z.enum(['Q1', 'Q2', 'Q3', 'Q4', 'ALL']).optional(),
  artwork: z.enum(['rocket', 'chart', 'mountain', 'compass', 'trophy', 'sunrise', 'spark', 'book']).optional(),
  progress: z.number().min(0).max(100).optional(),
  milestones: z.array(milestoneSchema).optional(),
});

const updateGoalSchema = createGoalSchema.partial().extend({
  status: z.enum(['active', 'completed', 'paused']).optional(),
  order: z.number().int().min(0).optional(),
});

router.get('/', listGoals);
router.post('/', validate(createGoalSchema), createGoal);
router.patch('/:id', validate(updateGoalSchema), updateGoal);
router.post('/:id/milestones/:milestoneId/toggle', toggleMilestone);
router.delete('/:id', deleteGoal);

export default router;
