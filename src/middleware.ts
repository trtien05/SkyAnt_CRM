import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// List of protected routes
const protectedRoutes = ["/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token");
  const refreshToken = request.cookies.get("refreshToken");

  // normalize to actual string values (RequestCookie has .value)
  const tokenValue =
    token?.value ?? (typeof token === "string" ? token : undefined);
  const refreshTokenValue =
    refreshToken?.value ??
    (typeof refreshToken === "string" ? refreshToken : undefined);

  // If user is already authenticated, prevent visiting the login page
  if (
    pathname.startsWith("/login") &&
    tokenValue &&
    refreshTokenValue
  ) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  // Protect admin routes: require both token and refreshToken values
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!tokenValue || !refreshTokenValue) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
