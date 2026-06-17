import { PrismaClient, type Prisma } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined.');
}

type GlobalForPrisma = typeof globalThis & {
  prisma?: PrismaClient;
  pgPool?: Pool;
};

const globalForPrisma = globalThis as GlobalForPrisma;

const pool =
  globalForPrisma.pgPool ??
  new Pool({
    connectionString,
    max: 3,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

const adapter = new PrismaPg(pool);

const logLevel: Prisma.LogLevel[] =
  process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'];

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: logLevel,
  });

if (!globalForPrisma.pgPool) {
  globalForPrisma.pgPool = pool;
}

if (!globalForPrisma.prisma) {
  globalForPrisma.prisma = db;
}

export function getDb() {
  return db;
}

export default db;