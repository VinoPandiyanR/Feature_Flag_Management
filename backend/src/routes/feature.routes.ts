import { Router } from 'express';
import { FeatureFlagController } from '../controllers/feature-flag.controller';
import { FeatureFlagService } from '../services/feature-flag.service';
import { FeatureFlagRepository } from '../repositories';
import { authenticate, authorize } from '../middleware/auth';
import {
  createFeatureFlagSchema,
  updateFeatureFlagSchema,
  checkFeatureSchema,
  validate,
} from '../validators/schemas';
import { Role } from '../types';

const router = Router();
const featureController = new FeatureFlagController(
  new FeatureFlagService(new FeatureFlagRepository())
);

// Org Admin: CRUD feature flags
router.post(
  '/',
  authenticate,
  authorize(Role.ORG_ADMIN),
  validate(createFeatureFlagSchema),
  featureController.create
);

router.get(
  '/',
  authenticate,
  authorize(Role.ORG_ADMIN),
  featureController.getAll
);

router.put(
  '/:id',
  authenticate,
  authorize(Role.ORG_ADMIN),
  validate(updateFeatureFlagSchema),
  featureController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(Role.ORG_ADMIN),
  featureController.delete
);

// End User: check feature status
router.post(
  '/check',
  authenticate,
  authorize(Role.END_USER),
  validate(checkFeatureSchema),
  featureController.check
);

export default router;
