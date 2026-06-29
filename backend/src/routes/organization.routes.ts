import { Router } from 'express';
import { OrganizationController } from '../controllers/organization.controller';
import { OrganizationService } from '../services/organization.service';
import { OrganizationRepository } from '../repositories';
import { authenticate, authorize } from '../middleware/auth';
import { createOrganizationSchema, validate } from '../validators/schemas';
import { Role } from '../types';

const router = Router();
const orgController = new OrganizationController(
  new OrganizationService(new OrganizationRepository())
);

router.post(
  '/',
  authenticate,
  authorize(Role.SUPER_ADMIN),
  validate(createOrganizationSchema),
  orgController.create
);

router.get(
  '/',
  authenticate,
  authorize(Role.SUPER_ADMIN),
  orgController.getAll
);

export default router;
