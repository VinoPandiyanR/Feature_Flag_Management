import { AppError } from '../utils/response';
import { FeatureFlagRepository } from '../repositories';

export class FeatureFlagService {
  constructor(private featureFlagRepository: FeatureFlagRepository) {}

  async createFeatureFlag(
    organizationId: string,
    data: { featureKey: string; enabled: boolean }
  ) {
    const existing = await this.featureFlagRepository.findByKeyAndOrganization(
      data.featureKey,
      organizationId
    );

    if (existing) {
      throw new AppError(409, 'Feature flag with this key already exists');
    }

    return this.featureFlagRepository.create({
      ...data,
      organizationId,
    });
  }

  async getFeatureFlags(organizationId: string) {
    return this.featureFlagRepository.findByOrganization(organizationId);
  }

  async updateFeatureFlag(
    id: string,
    organizationId: string,
    data: { featureKey?: string; enabled?: boolean }
  ) {
    const flag = await this.featureFlagRepository.findById(id);

    if (!flag) {
      throw new AppError(404, 'Feature flag not found');
    }

    if (flag.organizationId !== organizationId) {
      throw new AppError(403, 'Cannot modify feature flags from another organization');
    }

    if (data.featureKey && data.featureKey !== flag.featureKey) {
      const duplicate = await this.featureFlagRepository.findByKeyAndOrganization(
        data.featureKey,
        organizationId
      );
      if (duplicate) {
        throw new AppError(409, 'Feature flag with this key already exists');
      }
    }

    return this.featureFlagRepository.update(id, data);
  }

  async deleteFeatureFlag(id: string, organizationId: string) {
    const flag = await this.featureFlagRepository.findById(id);

    if (!flag) {
      throw new AppError(404, 'Feature flag not found');
    }

    if (flag.organizationId !== organizationId) {
      throw new AppError(403, 'Cannot delete feature flags from another organization');
    }

    return this.featureFlagRepository.delete(id);
  }

  /** Check if a feature is enabled for the user's organization */
  async checkFeature(featureKey: string, organizationId: string) {
    const flag = await this.featureFlagRepository.findByKeyAndOrganization(
      featureKey,
      organizationId
    );

    return {
      featureKey,
      enabled: flag?.enabled ?? false,
      exists: !!flag,
    };
  }
}
