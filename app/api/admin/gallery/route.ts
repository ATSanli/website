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

    const offset = parseInt(
      request.nextUrl.searchParams.get('offset') || '0',
      10
    );

    const [items, total] = await Promise.all([
      db.galleryItem.findMany({
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        take: Number.isFinite(limit) ? limit : 100,
        skip: Number.isFinite(offset) ? offset : 0,
        select: {
          id: true,
          title: true,
          category: true,
          imageUrl: true,
          cloudinaryPublicId: true,
          sortOrder: true,
          isFeatured: true,
          isActive: true,
          showInLandingGallery: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      db.galleryItem.count(),
    ]);

    return NextResponse.json({
      items,
      total,
      limit,
      offset,
    });
  } catch (error) {
    console.error('Admin get gallery error:', error);

    return NextResponse.json(
      { error: 'Failed to fetch gallery items.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.imageUrl || typeof body.imageUrl !== 'string') {
      return NextResponse.json(
        { error: 'Please upload an image first.' },
        { status: 400 }
      );
    }

    const item = await db.galleryItem.create({
      data: {
        title:
          typeof body.title === 'string' && body.title.trim()
            ? body.title.trim()
            : 'Untitled Project',

        category:
          typeof body.category === 'string' && body.category.trim()
            ? body.category.trim()
            : null,

        imageUrl: body.imageUrl.trim(),

        cloudinaryPublicId:
          typeof body.cloudinaryPublicId === 'string' &&
          body.cloudinaryPublicId.trim()
            ? body.cloudinaryPublicId.trim()
            : null,

        sortOrder: Number.isFinite(Number(body.sortOrder))
          ? Number(body.sortOrder)
          : 0,

        isFeatured:
          typeof body.isFeatured === 'boolean' ? body.isFeatured : false,

        isActive: typeof body.isActive === 'boolean' ? body.isActive : true,

        showInLandingGallery:
          typeof body.showInLandingGallery === 'boolean'
            ? body.showInLandingGallery
            : false,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error('Admin create gallery error:', error);

    return NextResponse.json(
      { error: 'Failed to create gallery item.' },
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
      category?: string | null;
      imageUrl?: string;
      cloudinaryPublicId?: string | null;
      sortOrder?: number;
      isFeatured?: boolean;
      isActive?: boolean;
      showInLandingGallery?: boolean;
    } = {};

    if (typeof body.title === 'string') {
      data.title = body.title.trim() || 'Untitled Project';
    }

    if ('category' in body) {
      data.category =
        typeof body.category === 'string' && body.category.trim()
          ? body.category.trim()
          : null;
    }

    if (typeof body.imageUrl === 'string') {
      data.imageUrl = body.imageUrl.trim();
    }

    if ('cloudinaryPublicId' in body) {
      data.cloudinaryPublicId =
        typeof body.cloudinaryPublicId === 'string' &&
        body.cloudinaryPublicId.trim()
          ? body.cloudinaryPublicId.trim()
          : null;
    }

    if ('sortOrder' in body) {
      data.sortOrder = Number.isFinite(Number(body.sortOrder))
        ? Number(body.sortOrder)
        : 0;
    }

    if (typeof body.isFeatured === 'boolean') {
      data.isFeatured = body.isFeatured;
    }

    if (typeof body.isActive === 'boolean') {
      data.isActive = body.isActive;
    }

    if (typeof body.showInLandingGallery === 'boolean') {
      data.showInLandingGallery = body.showInLandingGallery;
    }

    const updated = await db.galleryItem.update({
      where: { id: body.id },
      data,
    });

    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error('Admin update gallery error:', error);

    return NextResponse.json(
      { error: 'Failed to update gallery item.' },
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

    const item = await db.galleryItem.findUnique({
      where: { id },
      select: {
        id: true,
        cloudinaryPublicId: true,
      },
    });

    if (!item) {
      return NextResponse.json(
        { error: 'Gallery item not found.' },
        { status: 404 }
      );
    }

    await db.galleryItem.delete({
      where: { id },
    });

    if (item.cloudinaryPublicId) {
      try {
        const cloudinaryModule = await import('@/lib/cloudinary-server');
        const cloudinary = cloudinaryModule.default;

        await cloudinary.uploader.destroy(item.cloudinaryPublicId, {
          resource_type: 'image',
        });
      } catch (cloudinaryError) {
        console.warn(
          'Cloudinary gallery delete skipped/failed:',
          cloudinaryError
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Admin delete gallery error:', error);

    return NextResponse.json(
      { error: 'Failed to delete gallery item.' },
      { status: 500 }
    );
  }
}