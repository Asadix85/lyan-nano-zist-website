import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * لایه امنیتی سبک برای پنل ادمین و لاگین
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin')) {
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  if (pathname.startsWith('/login')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
