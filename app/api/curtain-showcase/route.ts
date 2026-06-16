import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const items = await db.curtainShowcaseItem.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Get curtain showcase error:', error);
    const msg = (error as Error).message || '';
    if (msg.includes('DATABASE_URL') || msg.includes('Prisma initialization failed') || msg.includes('PrismaClient')) {
      return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });
    }
    return NextResponse.json({ error: 'Failed to fetch curtain showcase' }, { status: 500 });
  }
}
