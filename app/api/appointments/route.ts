import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { appointmentFormSchema } from '@/lib/validations';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { getSearchParams } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIp = getClientIp(request.headers);
    if (!checkRateLimit(clientIp, 5, 60000)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Parse and validate
    const body = await request.json();
    const validatedData = appointmentFormSchema.parse(body);

    // Honeypot check
    if (validatedData.honeypot) {
      return NextResponse.json({ success: true });
    }

    // Get UTM params from request URL if available
    const searchParams = request.nextUrl.searchParams;
    const utmData = {
      utmSource: searchParams.get('utm_source'),
      utmMedium: searchParams.get('utm_medium'),
      utmCampaign: searchParams.get('utm_campaign'),
      gclid: searchParams.get('gclid'),
      fbclid: searchParams.get('fbclid'),
    };

    // Save to database
    const appointment = await db.appointmentRequest.create({
      data: {
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        phone: validatedData.phone,
        email: validatedData.email,
        streetAddress: validatedData.streetAddress,
        city: validatedData.city,
        zipCode: validatedData.zipCode,
        preferredDate: new Date(validatedData.preferredDate),
        preferredTime: validatedData.preferredTime,
        productInterest: validatedData.productInterest,
        notes: validatedData.notes || null,
        ...utmData,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Appointment request received',
        id: appointment.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Appointment API error:', error);
    const msg = (error as Error).message || '';
    if (msg.includes('DATABASE_URL is not configured') || msg.includes('Prisma initialization failed') || msg.includes('PrismaClient')) {
      return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });
    }
    return NextResponse.json(
      { error: 'Failed to process appointment request' },
      { status: 400 }
    );
  }
}
