import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const items = await db.project.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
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
        cloudinaryPublicId: true,
        sortOrder: true,
        isFeatured: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error('Admin get projects error:', error);

    return NextResponse.json(
      { error: 'Failed to fetch projects.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (typeof body.title !== 'string' || !body.title.trim()) {
      return NextResponse.json(
        { error: 'Project title is required.' },
        { status: 400 }
      );
    }

    if (typeof body.imageUrl !== 'string' || !body.imageUrl.trim()) {
      return NextResponse.json(
        { error: 'Project image is required.' },
        { status: 400 }
      );
    }

    const item = await db.project.create({
      data: {
        title: body.title.trim(),
        businessName:
          typeof body.businessName === 'string' && body.businessName.trim()
            ? body.businessName.trim()
            : null,
        homeownerName:
          typeof body.homeownerName === 'string' && body.homeownerName.trim()
            ? body.homeownerName.trim()
            : null,
        projectType:
          typeof body.projectType === 'string' && body.projectType.trim()
            ? body.projectType.trim()
            : null,
        location:
          typeof body.location === 'string' && body.location.trim()
            ? body.location.trim()
            : null,
        shortDescription:
          typeof body.shortDescription === 'string' && body.shortDescription.trim()
            ? body.shortDescription.trim()
            : null,
        story:
          typeof body.story === 'string' && body.story.trim()
            ? body.story.trim()
            : null,
        productUsed:
          typeof body.productUsed === 'string' && body.productUsed.trim()
            ? body.productUsed.trim()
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
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error('Admin create project error:', error);

    return NextResponse.json(
      { error: 'Failed to create project.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id || typeof body.id !== 'string') {
      return NextResponse.json(
        { error: 'Missing project id.' },
        { status: 400 }
      );
    }

    const data: {
      title?: string;
      businessName?: string | null;
      homeownerName?: string | null;
      projectType?: string | null;
      location?: string | null;
      shortDescription?: string | null;
      story?: string | null;
      productUsed?: string | null;
      imageUrl?: string;
      cloudinaryPublicId?: string | null;
      sortOrder?: number;
      isFeatured?: boolean;
      isActive?: boolean;
    } = {};

    if ('title' in body) {
      if (typeof body.title !== 'string' || !body.title.trim()) {
        return NextResponse.json(
          { error: 'Project title is required.' },
          { status: 400 }
        );
      }

      data.title = body.title.trim();
    }

    if ('businessName' in body) {
      data.businessName =
        typeof body.businessName === 'string' && body.businessName.trim()
          ? body.businessName.trim()
          : null;
    }

    if ('homeownerName' in body) {
      data.homeownerName =
        typeof body.homeownerName === 'string' && body.homeownerName.trim()
          ? body.homeownerName.trim()
          : null;
    }

    if ('projectType' in body) {
      data.projectType =
        typeof body.projectType === 'string' && body.projectType.trim()
          ? body.projectType.trim()
          : null;
    }

    if ('location' in body) {
      data.location =
        typeof body.location === 'string' && body.location.trim()
          ? body.location.trim()
          : null;
    }

    if ('shortDescription' in body) {
      data.shortDescription =
        typeof body.shortDescription === 'string' && body.shortDescription.trim()
          ? body.shortDescription.trim()
          : null;
    }

    if ('story' in body) {
      data.story =
        typeof body.story === 'string' && body.story.trim()
          ? body.story.trim()
          : null;
    }

    if ('productUsed' in body) {
      data.productUsed =
        typeof body.productUsed === 'string' && body.productUsed.trim()
          ? body.productUsed.trim()
          : null;
    }

    if ('imageUrl' in body) {
      if (typeof body.imageUrl !== 'string' || !body.imageUrl.trim()) {
        return NextResponse.json(
          { error: 'Project image is required.' },
          { status: 400 }
        );
      }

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

    const updated = await db.project.update({
      where: { id: body.id },
      data,
    });

    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error('Admin update project error:', error);

    return NextResponse.json(
      { error: 'Failed to update project.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing project id.' },
        { status: 400 }
      );
    }

    const item = await db.project.findUnique({
      where: { id },
      select: {
        id: true,
        cloudinaryPublicId: true,
      },
    });

    if (!item) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    await db.project.delete({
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
        console.warn('Cloudinary project delete skipped/failed:', cloudinaryError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Admin delete project error:', error);

    return NextResponse.json(
      { error: 'Failed to delete project.' },
      { status: 500 }
    );
  }
}
