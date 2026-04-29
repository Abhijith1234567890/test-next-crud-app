import { NextResponse } from "next/server";

const protectedRoutes = ["/dashboard", "/users"];
const guestRoutes = ["/login", "/register"];

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  const isProtectedRoute = protectedRoutes.some((route) => (
    pathname === route || pathname.startsWith(`${route}/`)
  ));

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token && guestRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/users/:path*", "/login", "/register"],
};
