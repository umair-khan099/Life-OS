import { Router } from 'express';
import { exportBackup, quickSetup, toggleSampleYear } from '../controllers/workspaceController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);

router.post('/sample', toggleSampleYear);
router.get('/backup', exportBackup);
router.post('/quick-setup', quickSetup);

export default router;
