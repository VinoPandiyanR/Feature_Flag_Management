import { Request, Response } from 'express';
import { FeatureFlagService } from '../services/feature-flag.service';
import { asyncHandler, successResponse, AppError } from '../utils/response';

export class FeatureFlagController {
  constructor(private featureFlagService: FeatureFlagService) {}

  create = asyncHandler(async (req: Request, res: Response) => {
    const organizationId = req.user?.organizationId;
    if (!organizationId) {
      throw new AppError(400, 'Organization ID is required');
    }

    const flag = await this.featureFlagService.createFeatureFlag(organizationId, req.body);
    successResponse(res, 'Feature flag created', flag, 201);
  });

  getAll = asyncHandler(async (req: Request, res: Response) => {
    const organizationId = req.user?.organizationId;
    if (!organizationId) {
      throw new AppError(400, 'Organization ID is required');
    }

    const flags = await this.featureFlagService.getFeatureFlags(organizationId);
    successResponse(res, 'Feature flags retrieved', flags);
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const organizationId = req.user?.organizationId;
    if (!organizationId) {
      throw new AppError(400, 'Organization ID is required');
    }

    const id = req.params.id as string;
    const flag = await this.featureFlagService.updateFeatureFlag(
      id,
      organizationId,
      req.body
    );
    successResponse(res, 'Feature flag updated', flag);
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const organizationId = req.user?.organizationId;
    if (!organizationId) {
      throw new AppError(400, 'Organization ID is required');
    }

    const id = req.params.id as string;
    await this.featureFlagService.deleteFeatureFlag(id, organizationId);
    successResponse(res, 'Feature flag deleted');
  });

  check = asyncHandler(async (req: Request, res: Response) => {
    const organizationId = req.user?.organizationId;
    if (!organizationId) {
      throw new AppError(400, 'Organization ID is required');
    }

    const { featureKey } = req.body;
    const result = await this.featureFlagService.checkFeature(featureKey, organizationId);
    successResponse(res, 'Feature status retrieved', result);
  });
}
