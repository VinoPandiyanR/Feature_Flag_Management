import { Request, Response } from 'express';
import { OrganizationService } from '../services/organization.service';
import { asyncHandler, successResponse } from '../utils/response';

export class OrganizationController {
  constructor(private organizationService: OrganizationService) {}

  create = asyncHandler(async (req: Request, res: Response) => {
    const { name } = req.body;
    const organization = await this.organizationService.createOrganization(name);
    successResponse(res, 'Organization created', organization, 201);
  });

  getAll = asyncHandler(async (_req: Request, res: Response) => {
    const organizations = await this.organizationService.getAllOrganizations();
    successResponse(res, 'Organizations retrieved', organizations);
  });
}
