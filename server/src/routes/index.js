import { Router } from 'express';
import authRoutes from './authRoutes.js';
import todayRoutes from './todayRoutes.js';
import habitRoutes from './habitRoutes.js';
import taskRoutes from './taskRoutes.js';
import weekRoutes from './weekRoutes.js';
import goalRoutes from './goalRoutes.js';
import visionRoutes from './visionRoutes.js';
import yearRoutes from './yearRoutes.js';
import workspaceRoutes from './workspaceRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ success: true, service: 'LIFE OS 2027 API', timestamp: new Date().toISOString() });
});

router.use('/auth', authRoutes);
router.use('/today', todayRoutes);
router.use('/habits', habitRoutes);
router.use('/tasks', taskRoutes);
router.use('/week', weekRoutes);
router.use('/goals', goalRoutes);
router.use('/vision', visionRoutes);
router.use('/year', yearRoutes);
router.use('/workspace', workspaceRoutes);

export default router;
