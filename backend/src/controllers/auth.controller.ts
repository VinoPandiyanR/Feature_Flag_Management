import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { asyncHandler, successResponse } from '../utils/response';

export class AuthController {
  constructor(private authService: AuthService) {}

  superAdminLogin = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await this.authService.superAdminLogin(email, password);
    successResponse(res, 'Login successful', result);
  });

  adminSignup = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.authService.adminSignup(req.body);
    successResponse(res, 'Signup successful', result, 201);
  });

  adminLogin = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await this.authService.adminLogin(email, password);
    successResponse(res, 'Login successful', result);
  });

  userSignup = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.authService.userSignup(req.body);
    successResponse(res, 'Signup successful', result, 201);
  });

  userLogin = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await this.authService.userLogin(email, password);
    successResponse(res, 'Login successful', result);
  });
}
