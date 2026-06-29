import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function uniqueSlug(name: string) {
  const base = slugify(name || 'item') || 'item';
  return `${base}-${Date.now().toString(36)}`;
}

async function deleteCloudinaryImage(publicId?: string | null) {
  if (!publicId) return;

  try {
    const cloudinaryModule = await import('@/lib/cloudinary-server');
    const cloudinary = cloudinaryModule.default;

    await cloudinary.uploader.destroy(publicId, {
      resource_type: 'image',
    });
  } catch (error) {
    console.warn('Cloudinary delete skipped/failed:', error);
  }
}

export async function GET() {
  try {
    const [categories, products] = await Promise.all([
      db.productCategory.findMany({
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        include: {
          _count: {
            select: {
              products: true,
            },
          },
        },
      }),

      db.product.findMany({
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        include: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      }),
    ]);

    return NextResponse.json({
      categories,
      products,
    });
  } catch (error) {
    console.error('Admin catalog GET error:', error);

    return NextResponse.json(
      { error: 'Failed to fetch catalog.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const itemType = body.itemType ?? body.type;

    if (itemType === 'category') {
      if (!body.name || typeof body.name !== 'string') {
        return NextResponse.json(
          { error: 'Category name is required.' },
          { status: 400 }
        );
      }

      const category = await db.productCategory.create({
        data: {
          name: body.name.trim(),
          slug: uniqueSlug(body.name),
          description:
            typeof body.description === 'string' && body.description.trim()
              ? body.description.trim()
              : null,
          imageUrl:
            typeof body.imageUrl === 'string' && body.imageUrl.trim()
              ? body.imageUrl.trim()
              : null,
          cloudinaryPublicId:
            typeof body.cloudinaryPublicId === 'string' &&
            body.cloudinaryPublicId.trim()
              ? body.cloudinaryPublicId.trim()
              : null,
          sortOrder: Number.isFinite(Number(body.sortOrder))
            ? Number(body.sortOrder)
            : 0,
          isActive: typeof body.isActive === 'boolean' ? body.isActive : true,
          targetPage:
            typeof body.targetPage === 'string' && body.targetPage.trim()
              ? body.targetPage.trim()
              : null,
        },
      });

      return NextResponse.json({ category }, { status: 201 });
    }

    if (itemType === 'product') {
      if (!body.name || typeof body.name !== 'string') {
        return NextResponse.json(
          { error: 'Product name is required.' },
          { status: 400 }
        );
      }

      const product = await db.product.create({
        data: {
          name: body.name.trim(),
          slug: uniqueSlug(body.name),
          description:
            typeof body.description === 'string' && body.description.trim()
              ? body.description.trim()
              : null,
          categoryId:
            typeof body.categoryId === 'string' && body.categoryId.trim()
              ? body.categoryId.trim()
              : null,
          imageUrl:
            typeof body.imageUrl === 'string' && body.imageUrl.trim()
              ? body.imageUrl.trim()
              : null,
          cloudinaryPublicId:
            typeof body.cloudinaryPublicId === 'string' &&
            body.cloudinaryPublicId.trim()
              ? body.cloudinaryPublicId.trim()
              : null,
          sortOrder: Number.isFinite(Number(body.sortOrder))
            ? Number(body.sortOrder)
            : 0,
          isActive: typeof body.isActive === 'boolean' ? body.isActive : true,
        },
      });

      return NextResponse.json({ product }, { status: 201 });
    }

    return NextResponse.json(
      { error: 'Invalid catalog item type.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Admin catalog POST error:', error);

    return NextResponse.json(
      { error: 'Failed to create catalog item.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const itemType = body.itemType ?? body.type;

    if (!body.id || typeof body.id !== 'string') {
      return NextResponse.json(
        { error: 'Missing item id.' },
        { status: 400 }
      );
    }

    if (itemType === 'category') {
      const data: {
        name?: string;
        description?: string | null;
        imageUrl?: string | null;
        cloudinaryPublicId?: string | null;
        sortOrder?: number;
        isActive?: boolean;
        targetPage?: string | null;
      } = {};

      if (typeof body.name === 'string') {
        data.name = body.name.trim() || 'Untitled Category';
      }

      if ('description' in body) {
        data.description =
          typeof body.description === 'string' && body.description.trim()
            ? body.description.trim()
            : null;
      }

      if ('imageUrl' in body) {
        data.imageUrl =
          typeof body.imageUrl === 'string' && body.imageUrl.trim()
            ? body.imageUrl.trim()
            : null;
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

      if (typeof body.isActive === 'boolean') {
        data.isActive = body.isActive;
      }
      if ('targetPage' in body) {
        data.targetPage =
          typeof body.targetPage === 'string' && body.targetPage.trim()
            ? body.targetPage.trim()
            : null;
      }

      const category = await db.productCategory.update({
        where: { id: body.id },
        data,
      });

      return NextResponse.json({ category });
    }

    if (itemType === 'product') {
      const data: {
        name?: string;
        description?: string | null;
        categoryId?: string | null;
        imageUrl?: string | null;
        cloudinaryPublicId?: string | null;
        sortOrder?: number;
        isActive?: boolean;

      } = {};

      if (typeof body.name === 'string') {
        data.name = body.name.trim() || 'Untitled Product';
      }

      if ('description' in body) {
        data.description =
          typeof body.description === 'string' && body.description.trim()
            ? body.description.trim()
            : null;
      }

      if ('categoryId' in body) {
        data.categoryId =
          typeof body.categoryId === 'string' && body.categoryId.trim()
            ? body.categoryId.trim()
            : null;
      }

      if ('imageUrl' in body) {
        data.imageUrl =
          typeof body.imageUrl === 'string' && body.imageUrl.trim()
            ? body.imageUrl.trim()
            : null;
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

      if (typeof body.isActive === 'boolean') {
        data.isActive = body.isActive;
      }

      const product = await db.product.update({
        where: { id: body.id },
        data,
      });

      return NextResponse.json({ product });
    }

    return NextResponse.json(
      { error: 'Invalid catalog item type.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Admin catalog PATCH error:', error);

    return NextResponse.json(
      { error: 'Failed to update catalog item.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get('id');
    const type = request.nextUrl.searchParams.get('type');

    if (!id || !type) {
      return NextResponse.json(
        { error: 'Missing id or type.' },
        { status: 400 }
      );
    }

    if (type === 'category') {
      const category = await db.productCategory.findUnique({
        where: { id },
        select: {
          cloudinaryPublicId: true,
        },
      });

      if (!category) {
        return NextResponse.json(
          { error: 'Category not found.' },
          { status: 404 }
        );
      }

      await db.productCategory.delete({
        where: { id },
      });

      await deleteCloudinaryImage(category.cloudinaryPublicId);

      return NextResponse.json({ success: true });
    }

    if (type === 'product') {
      const product = await db.product.findUnique({
        where: { id },
        select: {
          cloudinaryPublicId: true,
        },
      });

      if (!product) {
        return NextResponse.json(
          { error: 'Product not found.' },
          { status: 404 }
        );
      }

      await db.product.delete({
        where: { id },
      });

      await deleteCloudinaryImage(product.cloudinaryPublicId);

      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: 'Invalid catalog item type.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Admin catalog DELETE error:', error);

    return NextResponse.json(
      { error: 'Failed to delete catalog item.' },
      { status: 500 }
    );
  }
}