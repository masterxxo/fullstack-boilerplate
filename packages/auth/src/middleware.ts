import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

export interface AuthMiddlewareOptions {
  /** Paths that require authentication (prefix match). */
  protectedPaths?: string[];
  /** Where to redirect unauthenticated users. */
  loginPath?: string;
}

/**
 * Factory for a Next.js middleware that protects the given paths.
 * Edge-safe — only checks the session cookie (no database queries).
 *
 *   // apps/web-template/middleware.ts
 *   export default authMiddleware({ protectedPaths: ["/dashboard"] });
 */
export function authMiddleware(options: AuthMiddlewareOptions = {}) {
  const { protectedPaths = ["/dashboard"], loginPath = "/login" } = options;

  return function middleware(request: NextRequest): NextResponse {
    const { pathname } = request.nextUrl;

    const isProtected = protectedPaths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`),
    );

    if (!isProtected) {
      return NextResponse.next();
    }

    const sessionCookie = getSessionCookie(request);

    if (!sessionCookie) {
      const url = request.nextUrl.clone();
      url.pathname = loginPath;
      url.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  };
}
