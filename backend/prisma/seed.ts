import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

async function main() {
  console.log('Seeding database...');

  // Create sample organizations
  const acme = await prisma.organization.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Acme Corporation',
    },
  });

  const globex = await prisma.organization.upsert({
    where: { id: '00000000-0000-0000-0000-000000000002' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000002',
      name: 'Globex Industries',
    },
  });

  console.log('Created organizations:', acme.name, globex.name);

  // Create org admin users
  const adminPassword = await bcrypt.hash('Admin@123', SALT_ROUNDS);

  const acmeAdmin = await prisma.user.upsert({
    where: { email: 'admin@acme.com' },
    update: {},
    create: {
      name: 'Acme Admin',
      email: 'admin@acme.com',
      password: adminPassword,
      role: Role.ORG_ADMIN,
      organizationId: acme.id,
    },
  });

  const globexAdmin = await prisma.user.upsert({
    where: { email: 'admin@globex.com' },
    update: {},
    create: {
      name: 'Globex Admin',
      email: 'admin@globex.com',
      password: adminPassword,
      role: Role.ORG_ADMIN,
      organizationId: globex.id,
    },
  });

  console.log('Created org admins:', acmeAdmin.email, globexAdmin.email);

  // Create end users
  const userPassword = await bcrypt.hash('User@123', SALT_ROUNDS);

  const acmeUser = await prisma.user.upsert({
    where: { email: 'user@acme.com' },
    update: {},
    create: {
      name: 'Acme User',
      email: 'user@acme.com',
      password: userPassword,
      role: Role.END_USER,
      organizationId: acme.id,
    },
  });

  const globexUser = await prisma.user.upsert({
    where: { email: 'user@globex.com' },
    update: {},
    create: {
      name: 'Globex User',
      email: 'user@globex.com',
      password: userPassword,
      role: Role.END_USER,
      organizationId: globex.id,
    },
  });

  console.log('Created end users:', acmeUser.email, globexUser.email);

  // Create feature flags for Acme
  await prisma.featureFlag.upsert({
    where: {
      featureKey_organizationId: {
        featureKey: 'dark_mode',
        organizationId: acme.id,
      },
    },
    update: {},
    create: {
      featureKey: 'dark_mode',
      enabled: true,
      organizationId: acme.id,
    },
  });

  await prisma.featureFlag.upsert({
    where: {
      featureKey_organizationId: {
        featureKey: 'beta_dashboard',
        organizationId: acme.id,
      },
    },
    update: {},
    create: {
      featureKey: 'beta_dashboard',
      enabled: false,
      organizationId: acme.id,
    },
  });

  // Create feature flags for Globex
  await prisma.featureFlag.upsert({
    where: {
      featureKey_organizationId: {
        featureKey: 'dark_mode',
        organizationId: globex.id,
      },
    },
    update: {},
    create: {
      featureKey: 'dark_mode',
      enabled: false,
      organizationId: globex.id,
    },
  });

  await prisma.featureFlag.upsert({
    where: {
      featureKey_organizationId: {
        featureKey: 'new_checkout',
        organizationId: globex.id,
      },
    },
    update: {},
    create: {
      featureKey: 'new_checkout',
      enabled: true,
      organizationId: globex.id,
    },
  });

  console.log('Created feature flags');
  console.log('\nSeed completed successfully!');
  console.log('\n--- Sample Credentials ---');
  console.log('Super Admin: superadmin@featureflags.com / SuperAdmin@123 (from .env)');
  console.log('Org Admin (Acme): admin@acme.com / Admin@123');
  console.log('Org Admin (Globex): admin@globex.com / Admin@123');
  console.log('End User (Acme): user@acme.com / User@123');
  console.log('End User (Globex): user@globex.com / User@123');
  console.log('\nOrganization IDs:');
  console.log('Acme:', acme.id);
  console.log('Globex:', globex.id);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
