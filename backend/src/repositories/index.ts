import { prisma } from '../utils/prisma';
import { Organization, User, FeatureFlag, Role } from '@prisma/client';

export class OrganizationRepository {
  async create(name: string): Promise<Organization> {
    return prisma.organization.create({ data: { name } });
  }

  async findAll(): Promise<Organization[]> {
    return prisma.organization.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findById(id: string): Promise<Organization | null> {
    return prisma.organization.findUnique({ where: { id } });
  }
}

export class UserRepository {
  async create(data: {
    name: string;
    email: string;
    password: string;
    role: Role;
    organizationId?: string;
  }): Promise<Omit<User, 'password'>> {
    const user = await prisma.user.create({ data });
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }
}

export class FeatureFlagRepository {
  async create(data: {
    featureKey: string;
    enabled: boolean;
    organizationId: string;
  }): Promise<FeatureFlag> {
    return prisma.featureFlag.create({ data });
  }

  async findByOrganization(organizationId: string): Promise<FeatureFlag[]> {
    return prisma.featureFlag.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<FeatureFlag | null> {
    return prisma.featureFlag.findUnique({ where: { id } });
  }

  async findByKeyAndOrganization(
    featureKey: string,
    organizationId: string
  ): Promise<FeatureFlag | null> {
    return prisma.featureFlag.findUnique({
      where: {
        featureKey_organizationId: { featureKey, organizationId },
      },
    });
  }

  async update(
    id: string,
    data: { featureKey?: string; enabled?: boolean }
  ): Promise<FeatureFlag> {
    return prisma.featureFlag.update({ where: { id }, data });
  }

  async delete(id: string): Promise<FeatureFlag> {
    return prisma.featureFlag.delete({ where: { id } });
  }
}
