import { auth, getDashboardRoute, hasPermission } from "@/lib/auth";
import { NextResponse } from "next/server";

const PROTECTED_ROUTES = [
  "/student",
  "/faculty",
  "/hod",
  "/admin",
  "/placement",
  "/librarian",
  "/api/ai",
];

const PUBLIC_ROUTES = [
  "/",
  "/auth/signin",
  "/auth/error",
  "/api/auth",
];

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth?.user;
  const userRole = (req.auth?.user as any)?.role || null;

  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    nextUrl.pathname.startsWith(route)
  );
  const isPublicRoute = PUBLIC_ROUTES.some((route) =>
    nextUrl.pathname.startsWith(route)
  );

  // Allow public routes
  if (isPublicRoute) {
    // Redirect logged-in users away from signin page
    if (isLoggedIn && nextUrl.pathname === "/auth/signin") {
      const dashboardUrl = getDashboardRoute(userRole);
      return NextResponse.redirect(new URL(dashboardUrl, nextUrl));
    }
    return NextResponse.next();
  }

  // Protect listed routes
  if (isProtectedRoute) {
    if (!isLoggedIn) {
      // For API requests return JSON 401, for page requests redirect to signin
      if (nextUrl.pathname.startsWith("/api")) {
        return NextResponse.json({ error: "Authentication required" }, { status: 401 });
      }

      const callbackUrl = encodeURIComponent(nextUrl.pathname);
      return NextResponse.redirect(
        new URL(`/auth/signin?callbackUrl=${callbackUrl}`, nextUrl)
      );
    }

    // Role-based access control
    const requiredRole = getRequiredRole(nextUrl.pathname);
    if (requiredRole) {
      if (!userRole || !hasPermission(userRole as any, requiredRole as any)) {
        if (nextUrl.pathname.startsWith("/api")) {
          return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }
        return NextResponse.redirect(new URL("/unauthorized", nextUrl));
      }
    }
  }

  return NextResponse.next();
});

function getRequiredRole(pathname: string): string | null {
  if (pathname.startsWith("/student")) return "STUDENT";
  if (pathname.startsWith("/faculty")) return "FACULTY";
  if (pathname.startsWith("/hod")) return "HOD";
  if (pathname.startsWith("/admin")) return "ADMIN";
  if (pathname.startsWith("/placement")) return "PLACEMENT_OFFICER";
  if (pathname.startsWith("/librarian")) return "LIBRARIAN";
  return null;
}

function hasRequiredRole(userRole: string | undefined, requiredRole: string): boolean {
  const hierarchy: Record<string, number> = {
    STUDENT: 1,
    FACULTY: 2,
    HOD: 3,
    PLACEMENT_OFFICER: 2,
    LIBRARIAN: 2,
    ADMIN: 4,
  };
  return (hierarchy[userRole || ""] || 0) >= (hierarchy[requiredRole] || 0);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
};