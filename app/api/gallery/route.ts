import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const revalidate = 60;

export async function GET() {
  try {
    const items = await db.galleryItem.findMany({
      where: {
        isActive: true,
        isFeatured: true,
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      take: 6,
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

    return NextResponse.json({ items: [] }, { status: 200 });
  }
}