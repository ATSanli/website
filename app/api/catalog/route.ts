import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const revalidate = 60;

export async function GET() {
  try {
    const categories = await db.productCategory.findMany({
      where: {
        isActive: true,
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        imageUrl: true,
        sortOrder: true,
        isActive: true,
        targetPage: true,
        products: {
          where: {
            isActive: true,
          },
          orderBy: {
            sortOrder: 'asc',
          },
          select: {
            id: true,
            name: true,
            slug: true,
            description: true,
            imageUrl: true,
            sortOrder: true,
            isActive: true,
          },
        },
      }
    });

    return NextResponse.json({ categories });
  } catch (error) {
    console.error('Public catalog categories error:', error);

    return NextResponse.json({ categories: [] }, { status: 200 });
  }
}
