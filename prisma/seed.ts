import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Seed admin user
  const adminEmail = process.env.ADMIN_SEED_EMAIL || 'admin@eblindstore.com';
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || 'change-this-password';
  const adminName = process.env.ADMIN_SEED_NAME || 'Admin';

  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await prisma.user.create({
      data: {
        name: adminName,
        email: adminEmail,
        passwordHash: hashedPassword,
        role: 'admin',
      },
    });
    console.log(`✓ Admin user created: ${adminEmail}`);
  } else {
    console.log(`✓ Admin user already exists: ${adminEmail}`);
  }

  // Seed site settings
  const existingSettings = await prisma.siteSetting.findFirst();
  if (!existingSettings) {
    await prisma.siteSetting.create({
      data: {
        businessName: 'EBlind Store Chicago',
        phone: '+1 312 998 9594',
        email: 'info@eblindstore.com',
        address: 'Chicago / Franklin Park area',
        serviceArea: 'Chicago and surrounding suburbs',
      },
    });
    console.log('✓ Site settings created');
  } else {
    console.log('✓ Site settings already exist');
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
