import { Router } from 'express';
import { z } from 'zod';
import { login, logout, me, register, updateProfile } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { ALLOWED_THEMES } from '../utils/presets2027.js';

const router = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(128),
  wordForYear: z.string().trim().max(30).optional(),
  yearLine: z.string().trim().max(120).optional(),
  seedSample: z.boolean().optional(),
});

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

const profileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  wordForYear: z.string().trim().max(30).optional(),
  yearLine: z.string().trim().max(120).optional(),
  theme: z.enum(ALLOWED_THEMES).optional(),
  currency: z.string().trim().max(6).optional(),
  targets: z
    .object({
      waterGlasses: z.number().min(1).max(24).optional(),
      sleepHours: z.number().min(4).max(14).optional(),
      readingPages: z.number().min(1).max(200).optional(),
      trainingDaysPerWeek: z.number().min(1).max(7).optional(),
    })
    .optional(),
  lifeAreas: z.array(z.string().trim().min(1).max(40)).min(1).max(8).optional(),
  onboardingCompleted: z.boolean().optional(),
});

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', protect, me);
router.patch('/profile', protect, validate(profileSchema), updateProfile);

export default router;
