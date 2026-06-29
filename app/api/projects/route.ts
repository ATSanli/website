import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured') === 'true';

    const limitParam = searchParams.get('limit');
    const parsedLimit = limitParam ? Number(limitParam) : 12;
    const limit = Number.isFinite(parsedLimit) ? Math.max(0, parsedLimit) : 12;

    const items = await db.project.findMany({
      where: {
        isActive: true,
        ...(featured ? { isFeatured: true } : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      take: limit,
      select: {
        id: true,
        title: true,
        businessName: true,
        homeownerName: true,
        projectType: true,
        location: true,
        shortDescription: true,
        story: true,
        productUsed: true,
        imageUrl: true,
        sortOrder: true,
        isFeatured: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Public projects error:', error);

    return NextResponse.json({ items: [] }, { status: 200 });
  }
}
