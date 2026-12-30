import { Router } from 'express';
import { z } from 'zod';
import {
  createTask,
  deleteTask,
  listTasks,
  pullFromGoals,
  updateTask,
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Task title is required').max(160),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  isTopThree: z.boolean().optional(),
  goalId: z.string().nullable().optional(),
});

const updateTaskSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  completed: z.boolean().optional(),
  isTopThree: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
});

router.get('/', listTasks);
router.post('/', validate(createTaskSchema), createTask);
router.post('/pull-from-goals', pullFromGoals);
router.patch('/:id', validate(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;
