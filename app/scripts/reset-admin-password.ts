import { loadEnvConfig } from '@next/env';
import bcrypt from 'bcryptjs';

loadEnvConfig(process.cwd());

async function main() {
  const { db } = await import('@/lib/db');
  const { comparePassword } = await import('@/lib/auth');

  const email = 'admin@eblindstore.com';
  const newPassword = '123456';

  const passwordHash = await bcrypt.hash(newPassword, 12);

  const user = await db.user.upsert({
    where: { email },
    update: {
      name: 'Admin',
      passwordHash,
      role: 'ADMIN',
    },
    create: {
      email,
      name: 'Admin',
      passwordHash,
      role: 'ADMIN',
    },
  });

  const bcryptCheck = await bcrypt.compare(newPassword, user.passwordHash);
  const authCheck = await comparePassword(newPassword, user.passwordHash);

  console.log('Admin password updated for:', user.email);
  console.log('bcrypt check:', bcryptCheck ? 'OK' : 'FAILED');
  console.log('comparePassword check:', authCheck ? 'OK' : 'FAILED');

  await db.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});