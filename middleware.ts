import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only guard admin routes; leave login public
  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin' || pathname === '/admin/') {
      return NextResponse.rewrite(new URL('/admin/login', request.url));
    }

    if (pathname.startsWith('/admin/login')) {
      return NextResponse.next();
    }

    // Check presence of admin token cookie (do not import heavy JWT libs in middleware)
    const token = request.cookies.get('adminToken')?.value;
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
