import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { AuthService } from '../services/auth.service';
import { UserRepository, OrganizationRepository } from '../repositories';
import {
  superAdminLoginSchema,
  adminSignupSchema,
  adminLoginSchema,
  userSignupSchema,
  userLoginSchema,
  validate,
} from '../validators/schemas';

const router = Router();
const authController = new AuthController(
  new AuthService(new UserRepository(), new OrganizationRepository())
);

router.post('/super/login', validate(superAdminLoginSchema), authController.superAdminLogin);
router.post('/admin/signup', validate(adminSignupSchema), authController.adminSignup);
router.post('/admin/login', validate(adminLoginSchema), authController.adminLogin);
router.post('/user/signup', validate(userSignupSchema), authController.userSignup);
router.post('/user/login', validate(userLoginSchema), authController.userLogin);

export default router;
