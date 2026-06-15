import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Fetch stats
    const [
      newCount,
      todayCount,
      pendingCount,
      confirmedCount,
      completedCount,
    ] = await Promise.all([
      db.appointmentRequest.count({
        where: { status: 'New' },
      }),
      db.appointmentRequest.count({
        where: {
          createdAt: {
            gte: today,
            lt: tomorrow,
          },
        },
      }),
      db.appointmentRequest.count({
        where: { status: 'Contacted' },
      }),
      db.appointmentRequest.count({
        where: { status: 'Appointment Confirmed' },
      }),
      db.appointmentRequest.count({
        where: { status: 'Completed' },
      }),
    ]);

    return NextResponse.json({
      newRequests: newCount,
      todayRequests: todayCount,
      pendingFollowUps: pendingCount,
      confirmedAppointments: confirmedCount,
      completedRequests: completedCount,
    });
  } catch (error) {
    console.error('Get stats error:', error);
    const msg = (error as Error).message || '';
    if (msg.includes('DATABASE_URL is not configured') || msg.includes('Prisma initialization failed') || msg.includes('PrismaClient')) {
      return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });
    }
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
