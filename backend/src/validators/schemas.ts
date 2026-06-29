import { z } from 'zod';

export const superAdminLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const adminSignupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  organizationId: z.string().uuid('Invalid organization ID'),
});

export const adminLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const userSignupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  organizationId: z.string().uuid('Invalid organization ID'),
});

export const userLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const createOrganizationSchema = z.object({
  name: z.string().min(2, 'Organization name must be at least 2 characters'),
});

export const createFeatureFlagSchema = z.object({
  featureKey: z
    .string()
    .min(1, 'Feature key is required')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Feature key must be alphanumeric with underscores or hyphens'),
  enabled: z.boolean().default(false),
});

export const updateFeatureFlagSchema = z.object({
  featureKey: z
    .string()
    .min(1)
    .regex(/^[a-zA-Z0-9_-]+$/)
    .optional(),
  enabled: z.boolean().optional(),
});

export const checkFeatureSchema = z.object({
  featureKey: z.string().min(1, 'Feature key is required'),
});

/** Middleware factory to validate request body against a Zod schema */
export const validate =
  (schema: z.ZodSchema) =>
  (req: import('express').Request, _res: import('express').Response, next: import('express').NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
