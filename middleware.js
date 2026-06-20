import { NextResponse } from "next/server";

/**
 * AURA Middleware
 * Handles:
 * 1. Protected route redirects for customer/admin pages
 * 2. Security headers
 * 3. Admin route protection
 */

// Routes that require authentication
const protectedRoutes = [
  "/dashboard",
  "/orders",
  "/wishlist",
  "/profile",
  "/addresses",
];

// Routes that require admin role
const adminRoutes = ["/admin"];

// Routes that should redirect to dashboard if already logged in
const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Get token from cookie
  const token = request.cookies.get("aura_access_token")?.value;

  const response = NextResponse.next();

  // ━━━━━ Security Headers ━━━━━
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  // ━━━━━ Protected Routes ━━━━━
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // ━━━━━ Admin Routes ━━━━━
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));

  if (isAdminRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // ━━━━━ Auth Routes (redirect if already logged in) ━━━━━
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    // Match all routes except static files and API
    "/((?!_next/static|_next/image|favicon.ico|images|api).*)",
  ],
};
