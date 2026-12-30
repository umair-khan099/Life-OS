import { Router } from 'express';
import { z } from 'zod';
import {
  createSavingsJar,
  createTravelPlace,
  createVisionItem,
  deleteSavingsJar,
  deleteTravelPlace,
  deleteVisionItem,
  getVisionOverview,
  updateFutureLetter,
  updateManifestWords,
  updateSavingsJar,
  updateTravelPlace,
} from '../controllers/visionController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

router.get('/', getVisionOverview);

router.put(
  '/words',
  validate(
    z.object({
      manifestWords: z.array(z.string().trim().min(1).max(30)).max(40),
      customWords: z.array(z.string().trim().min(1).max(30)).max(30).optional(),
    })
  ),
  updateManifestWords
);

router.put(
  '/letter',
  validate(
    z.object({
      content: z.string().max(10000).optional(),
      sealed: z.boolean(),
      openDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    })
  ),
  updateFutureLetter
);

router.post(
  '/jars',
  validate(
    z.object({
      title: z.string().trim().min(1).max(100),
      targetAmount: z.number().positive(),
      currentAmount: z.number().min(0).optional(),
      notes: z.string().max(250).optional(),
    })
  ),
  createSavingsJar
);
router.patch('/jars/:id', updateSavingsJar);
router.delete('/jars/:id', deleteSavingsJar);

router.post(
  '/places',
  validate(
    z.object({
      name: z.string().trim().min(1).max(100),
      country: z.string().max(80).optional(),
      region: z.string().max(60).optional(),
      status: z.enum(['dreaming', 'planned', 'visited']).optional(),
      targetSeason: z.string().max(60).optional(),
      notes: z.string().max(300).optional(),
    })
  ),
  createTravelPlace
);
router.patch('/places/:id', updateTravelPlace);
router.delete('/places/:id', deleteTravelPlace);

router.post(
  '/board',
  validate(
    z.object({
      type: z.enum(['quote', 'affirmation', 'image']).optional(),
      title: z.string().trim().min(1).max(100),
      content: z.string().max(400).optional(),
      imageUrl: z.string().max(500).optional(),
      tag: z.string().max(40).optional(),
    })
  ),
  createVisionItem
);
router.delete('/board/:id', deleteVisionItem);

export default router;
