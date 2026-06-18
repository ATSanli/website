import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';
export const revalidate = 60;

type CatalogCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
};

type CatalogProduct = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
};

function normalizeSlug(value: string) {
  return value.toLowerCase().trim();
}

function slugToHuman(value: string) {
  return value
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function findCatalogCategory(slug: string) {
  const normalizedSlug = normalizeSlug(slug);

  const exactMatch = await db.productCategory.findFirst({
    where: {
      isActive: true,
      slug: normalizedSlug,
    },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      imageUrl: true,
    },
  });

  if (exactMatch) {
    return exactMatch;
  }

  const prefixedMatch = await db.productCategory.findFirst({
    where: {
      isActive: true,
      slug: {
        startsWith: `${normalizedSlug}-`,
        mode: 'insensitive',
      },
    },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      imageUrl: true,
    },
  });

  if (prefixedMatch) {
    return prefixedMatch;
  }

  const humanizedSlug = normalizeText(slugToHuman(normalizedSlug));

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
    },
  });

  return (
    categories.find((category: { name: string }) => {
      return normalizeText(category.name) === humanizedSlug;
    }) || null
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    if (!slug || typeof slug !== 'string') {
        return NextResponse.json({ category: null, products: [] }, { status: 200 });
    }

    const category = (await findCatalogCategory(slug)) as CatalogCategory | null;

    if (!category) {
      return NextResponse.json({ category: null, products: [] }, { status: 200 });
    }

    const products = await db.product.findMany({
      where: {
        isActive: true,
        categoryId: category.id,
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        imageUrl: true,
        sortOrder: true,
      },
    });

    return NextResponse.json({
      category,
      products: products as CatalogProduct[],
    });
  } catch (error) {
    console.error('Public catalog GET error:', error);

    return NextResponse.json({ category: null, products: [] }, { status: 200 });
  }
}