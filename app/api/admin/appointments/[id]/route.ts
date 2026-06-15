import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const appointment = await db.appointmentRequest.findUnique({
      where: { id },
    });

    if (!appointment) {
      return NextResponse.json(
        { error: 'Appointment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(appointment);
  } catch (error) {
    console.error('Get appointment error:', error);
    const msg = (error as Error).message || '';
    if (msg.includes('DATABASE_URL is not configured') || msg.includes('Prisma initialization failed') || msg.includes('PrismaClient')) {
      return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });
    }
    return NextResponse.json(
      { error: 'Failed to fetch appointment' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, internalNote } = body;

    const updated = await db.appointmentRequest.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(internalNote !== undefined && { internalNote }),
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update appointment error:', error);
    const msg = (error as Error).message || '';
    if (msg.includes('DATABASE_URL is not configured')) {
      return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });
    }
    return NextResponse.json(
      { error: 'Failed to update appointment' },
      { status: 500 }
    );
  }
}
