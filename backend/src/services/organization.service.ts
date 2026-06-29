import { AppError } from '../utils/response';
import { OrganizationRepository } from '../repositories';

export class OrganizationService {
  constructor(private organizationRepository: OrganizationRepository) {}

  async createOrganization(name: string) {
    return this.organizationRepository.create(name);
  }

  async getAllOrganizations() {
    return this.organizationRepository.findAll();
  }

  async getOrganizationById(id: string) {
    const org = await this.organizationRepository.findById(id);
    if (!org) {
      throw new AppError(404, 'Organization not found');
    }
    return org;
  }
}
