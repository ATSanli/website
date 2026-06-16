import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const limit = parseInt(request.nextUrl.searchParams.get('limit') || '100');
    const offset = parseInt(request.nextUrl.searchParams.get('offset') || '0');

    const [items, total] = await Promise.all([
      db.curtainShowcaseItem.findMany({
        orderBy: { sortOrder: 'asc' },
        take: limit,
        skip: offset,
      }),
      db.curtainShowcaseItem.count(),
    ]);

    return NextResponse.json({ items, total, limit, offset });
  } catch (error) {
    console.error('Admin get curtain showcase error:', error);
    return NextResponse.json({ error: 'Failed to fetch curtain showcase' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const item = await db.curtainShowcaseItem.create({ data: {
      title: body.title || 'Untitled',
      subtitle: body.subtitle || null,
      imageUrl: body.imageUrl || '',
      cloudinaryPublicId: body.cloudinaryPublicId || null,
      sortOrder: body.sortOrder || 0,
      isActive: typeof body.isActive === 'boolean' ? body.isActive : true,
    } });

    return NextResponse.json({ item });
  } catch (error) {
    console.error('Admin create curtain showcase error:', error);
    return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const id = body.id;
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const updated = await db.curtainShowcaseItem.update({
      where: { id },
      data: {
        title: body.title,
        subtitle: body.subtitle,
        imageUrl: body.imageUrl,
        cloudinaryPublicId: body.cloudinaryPublicId,
        sortOrder: body.sortOrder,
        isActive: body.isActive,
      },
    });

    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error('Admin update curtain showcase error:', error);
    return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    await db.curtainShowcaseItem.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Admin delete curtain showcase error:', error);
    return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}
