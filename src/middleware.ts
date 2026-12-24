import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Public routes that don't need auth
  const publicPaths = ['/', '/login', '/register', '/api/auth'];
  const isPublic = publicPaths.some(path => 
    pathname === path || pathname.startsWith('/api/auth')
  );
  
  if (isPublic) {
    return NextResponse.next();
  }

  // Check for session token
  const token = request.cookies.get('authjs.session-token')?.value ||
                request.cookies.get('__Secure-authjs.session-token')?.value;

  if (!token && !pathname.startsWith('/api/')) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!token && pathname.startsWith('/api/')) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/subjects/:path*',
    '/sessions/:path*',
    '/progress/:path*',
    '/analytics/:path*',
    '/achievements/:path*',
    '/resources/:path*',
    '/ai/:path*',
    '/profile/:path*',
    '/onboarding/:path*',
    '/teacher/:path*',
    '/admin/:path*',
    '/api/students/:path*',
    '/api/subjects/:path*',
    '/api/sessions/:path*',
    '/api/progress/:path*',
    '/api/feedback/:path*',
    '/api/quizzes/:path*',
    '/api/achievements/:path*',
    '/api/recommendations/:path*',
    '/api/analytics/:path*',
    '/api/ai/:path*',
    '/api/teachers/:path*',
    '/api/admin/:path*',
    '/api/notifications/:path*',
    '/api/resources/:path*',
  ],
};
