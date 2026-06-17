import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const limit = Math.min(
      parseInt(request.nextUrl.searchParams.get('limit') || '6', 10),
      24
    );

    const featured = request.nextUrl.searchParams.get('featured');

    const items = await db.galleryItem.findMany({
      where: {
        isActive: true,
        ...(featured === 'true' || featured === '1'
          ? { isFeatured: true }
          : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      take: Number.isFinite(limit) ? limit : 6,
      select: {
        id: true,
        title: true,
        category: true,
        imageUrl: true,
        sortOrder: true,
        isFeatured: true,
      },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Public gallery error:', error);

    return NextResponse.json(
      { items: [], error: 'Failed to fetch gallery.' },
      { status: 200 }
    );
  }
}