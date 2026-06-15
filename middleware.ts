import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAuth = !!token;
    const isAuthPage = req.nextUrl.pathname.startsWith("/login");
    const isAdminPage = req.nextUrl.pathname.startsWith("/admin");

    // Case 1: If user is logged in and tries to access login page, redirect to dashboard
    if (isAuthPage) {
      if (isAuth) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      return null;
    }

    // Case 2: If user is trying to access unauthenticated, redirect to login
    if (!isAuth) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    // Case 3: Authorization check (RBAC) - "Only admins can manage users"
    if (isAdminPage && token?.role !== "admin") {
      return NextResponse.rewrite(new URL("/dashboard?error=unauthorized", req.url));
    }
  },
  {
    callbacks: {
      // This ensures the middleware function above only runs if a token exists
      // BUT we set it to true so we can handle the redirect logic ourselves above
      authorized: () => true,
    },
  }
);

// Apply this middleware only to specific routes
export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/login"],
};
