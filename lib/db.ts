import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

declare global {
  // eslint-disable-next-line no-var
  var __prismaClient: PrismaClient | undefined;
}

const isPlaceholder = (url?: string) => {
  if (!url) return true;

  return (
    url.includes("placeholder") ||
    url.includes("USER:PASSWORD") ||
    url === '"postgresql://placeholder:placeholder@localhost:5432/placeholder"' ||
    !url.startsWith("postgresql://")
  );
};

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;

  if (isPlaceholder(databaseUrl)) {
    throw new Error(
      "DATABASE_URL is not configured or is still a placeholder. Add your Neon PostgreSQL URL to .env or .env.local."
    );
  }

  return databaseUrl as string;
}

function initPrismaClient(): PrismaClient {
  if (process.env.NODE_ENV !== "production" && global.__prismaClient) {
    return global.__prismaClient;
  }

  try {
    const adapter = new PrismaPg({
      connectionString: getDatabaseUrl(),
    });

    const client = new PrismaClient({
      adapter,
    });

    if (process.env.NODE_ENV !== "production") {
      global.__prismaClient = client;
    }

    return client;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error("Prisma initialization failed: " + message);
  }
}

export function getDb() {
  return initPrismaClient();
}

const handler: ProxyHandler<Record<string, unknown>> = {
  get(_, prop) {
    const client = initPrismaClient();
    const value = client[prop as keyof PrismaClient];

    if (typeof value === "function") {
      return value.bind(client);
    }

    return value;
  },
};

export const db = new Proxy<Record<string, unknown>>(
  {},
  handler
) as unknown as PrismaClient;

export default db;