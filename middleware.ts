import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Security middleware:
 * - Cache/robots headers for admin & login
 * - Blocks common scanner paths
 *
 * Real authorization for privileged data is enforced on every /api/admin/*
 * route via JWT verification (getAuthFromRequest). Client-side checks are UX only.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin') || pathname.startsWith('/login')) {
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  }

  if (
    pathname.startsWith('/.env') ||
    pathname.startsWith('/wp-admin') ||
    pathname.startsWith('/wp-login')
  ) {
    return new NextResponse(null, { status: 404 });
  }

  return response;
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/login',
    '/api/admin/:path*',
    '/.env',
    '/wp-admin/:path*',
    '/wp-login',
  ],
};
