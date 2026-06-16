import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const limit = Math.min(
      parseInt(request.nextUrl.searchParams.get('limit') || '100', 10),
      200
    );

    const offset = parseInt(request.nextUrl.searchParams.get('offset') || '0', 10);

    const [items, total] = await Promise.all([
      db.curtainShowcaseItem.findMany({
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        take: Number.isFinite(limit) ? limit : 100,
        skip: Number.isFinite(offset) ? offset : 0,
      }),
      db.curtainShowcaseItem.count(),
    ]);

    return NextResponse.json({
      items,
      total,
      limit,
      offset,
    });
  } catch (error) {
    console.error('Admin get curtain showcase error:', error);

    return NextResponse.json(
      { error: 'Failed to fetch curtain showcase.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.imageUrl || typeof body.imageUrl !== 'string') {
      return NextResponse.json(
        { error: 'Image URL is required. Please upload an image first.' },
        { status: 400 }
      );
    }

    const item = await db.curtainShowcaseItem.create({
      data: {
        title:
          typeof body.title === 'string' && body.title.trim()
            ? body.title.trim()
            : 'Untitled Curtain',
        subtitle:
          typeof body.subtitle === 'string' && body.subtitle.trim()
            ? body.subtitle.trim()
            : null,
        imageUrl: body.imageUrl.trim(),
        cloudinaryPublicId:
          typeof body.cloudinaryPublicId === 'string' && body.cloudinaryPublicId.trim()
            ? body.cloudinaryPublicId.trim()
            : null,
        sortOrder: Number.isFinite(Number(body.sortOrder))
          ? Number(body.sortOrder)
          : 0,
        isActive: typeof body.isActive === 'boolean' ? body.isActive : true,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error('Admin create curtain showcase error:', error);

    return NextResponse.json(
      { error: 'Failed to create curtain showcase item.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id || typeof body.id !== 'string') {
      return NextResponse.json(
        { error: 'Missing item id.' },
        { status: 400 }
      );
    }

    const data: {
      title?: string;
      subtitle?: string | null;
      imageUrl?: string;
      cloudinaryPublicId?: string | null;
      sortOrder?: number;
      isActive?: boolean;
    } = {};

    if (typeof body.title === 'string') {
      data.title = body.title.trim() || 'Untitled Curtain';
    }

    if ('subtitle' in body) {
      data.subtitle =
        typeof body.subtitle === 'string' && body.subtitle.trim()
          ? body.subtitle.trim()
          : null;
    }

    if (typeof body.imageUrl === 'string') {
      data.imageUrl = body.imageUrl.trim();
    }

    if ('cloudinaryPublicId' in body) {
      data.cloudinaryPublicId =
        typeof body.cloudinaryPublicId === 'string' && body.cloudinaryPublicId.trim()
          ? body.cloudinaryPublicId.trim()
          : null;
    }

    if ('sortOrder' in body) {
      data.sortOrder = Number.isFinite(Number(body.sortOrder))
        ? Number(body.sortOrder)
        : 0;
    }

    if (typeof body.isActive === 'boolean') {
      data.isActive = body.isActive;
    }

    const updated = await db.curtainShowcaseItem.update({
      where: { id: body.id },
      data,
    });

    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error('Admin update curtain showcase error:', error);

    return NextResponse.json(
      { error: 'Failed to update curtain showcase item.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing item id.' },
        { status: 400 }
      );
    }

    const item = await db.curtainShowcaseItem.findUnique({
      where: { id },
      select: {
        id: true,
        cloudinaryPublicId: true,
      },
    });

    if (!item) {
      return NextResponse.json(
        { error: 'Item not found.' },
        { status: 404 }
      );
    }

    await db.curtainShowcaseItem.delete({
      where: { id },
    });

    // Cloudinary’den de silmeye çalışır. Başarısız olursa DB silme işlemini bozmaz.
    if (item.cloudinaryPublicId) {
      try {
        const cloudinaryModule = await import('@/lib/cloudinary-server');
        const cloudinary = cloudinaryModule.default;

        await cloudinary.uploader.destroy(item.cloudinaryPublicId, {
          resource_type: 'image',
        });
      } catch (cloudinaryError) {
        console.warn('Cloudinary delete skipped/failed:', cloudinaryError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Admin delete curtain showcase error:', error);

    return NextResponse.json(
      { error: 'Failed to delete curtain showcase item.' },
      { status: 500 }
    );
  }
}