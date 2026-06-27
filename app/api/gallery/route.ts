import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const limitParam = searchParams.get('limit');
    const featuredParam = searchParams.get('featured');

    const limit = limitParam ? Number(limitParam) : 10;
    const onlyFeatured = featuredParam === 'true';

    const items = await db.galleryItem.findMany({
      where: {
        isActive: true,
        ...(onlyFeatured ? { isFeatured: true } : {}),
      },
      orderBy: [
        { sortOrder: 'asc' },
        { createdAt: 'desc' },
      ],
      take: Number.isFinite(limit) ? limit : 10,
      select: {
        id: true,
        title: true,
        category: true,
        imageUrl: true,
        sortOrder: true,
        isFeatured: true,
        isActive: true,
      },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Public gallery error:', error);

    return NextResponse.json({ items: [] }, { status: 200 });
  }
}