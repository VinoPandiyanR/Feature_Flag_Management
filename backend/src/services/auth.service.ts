import bcrypt from 'bcrypt';
import { signToken } from '../utils/jwt';
import { AppError } from '../utils/response';
import { UserRepository, OrganizationRepository } from '../repositories';
import { Role } from '../types';

const SALT_ROUNDS = 10;

export class AuthService {
  constructor(
    private userRepository: UserRepository,
    private organizationRepository: OrganizationRepository
  ) {}

  /** Super admin login using env-based credentials (no DB record) */
  async superAdminLogin(email: string, password: string) {
    const superEmail = process.env.SUPER_ADMIN_EMAIL;
    const superPassword = process.env.SUPER_ADMIN_PASSWORD;

    if (!superEmail || !superPassword) {
      throw new AppError(500, 'Super admin credentials not configured');
    }

    if (email !== superEmail || password !== superPassword) {
      throw new AppError(401, 'Invalid credentials');
    }

    const token = signToken({
      userId: 'super-admin',
      email: superEmail,
      role: Role.SUPER_ADMIN,
      organizationId: null,
    });

    return {
      token,
      user: { email: superEmail, role: Role.SUPER_ADMIN },
    };
  }

  /** Organization admin signup */
  async adminSignup(data: {
    name: string;
    email: string;
    password: string;
    organizationId: string;
  }) {
    const org = await this.organizationRepository.findById(data.organizationId);
    if (!org) {
      throw new AppError(404, 'Organization not found');
    }

    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new AppError(409, 'Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

    const user = await this.userRepository.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: Role.ORG_ADMIN,
      organizationId: data.organizationId,
    });

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: Role.ORG_ADMIN,
      organizationId: user.organizationId,
    });

    return { token, user };
  }

  /** Organization admin login */
  async adminLogin(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);

    if (!user || user.role !== Role.ORG_ADMIN) {
      throw new AppError(401, 'Invalid credentials');
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new AppError(401, 'Invalid credentials');
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: Role.ORG_ADMIN,
      organizationId: user.organizationId,
    });

    const { password: _, ...userWithoutPassword } = user;
    return { token, user: userWithoutPassword };
  }

  /** End user signup */
  async userSignup(data: {
    name: string;
    email: string;
    password: string;
    organizationId: string;
  }) {
    const org = await this.organizationRepository.findById(data.organizationId);
    if (!org) {
      throw new AppError(404, 'Organization not found');
    }

    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new AppError(409, 'Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

    const user = await this.userRepository.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: Role.END_USER,
      organizationId: data.organizationId,
    });

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: Role.END_USER,
      organizationId: user.organizationId,
    });

    return { token, user };
  }

  /** End user login */
  async userLogin(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);

    if (!user || user.role !== Role.END_USER) {
      throw new AppError(401, 'Invalid credentials');
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new AppError(401, 'Invalid credentials');
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: Role.END_USER,
      organizationId: user.organizationId,
    });

    const { password: _, ...userWithoutPassword } = user;
    return { token, user: userWithoutPassword };
  }
}
