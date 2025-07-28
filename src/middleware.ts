import { NextRequest, NextResponse } from "next/server";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { UserRole } from "./types";

const PUBLIC_FILE = /\.(.*)$/;

interface Payload extends JwtPayload {
  email: string;
  role: UserRole;
  id: string;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const url = new URL("/", request.url);
  url.searchParams.set("error", "Unauthorized");

  if (PUBLIC_FILE.test(pathname)) return NextResponse.next();

  const token = request.cookies.get("access_token")?.value;

  if (!token) {
    return NextResponse.redirect(url);
  }

  const payload = jwtDecode<Payload>(token!);

  if (!payload) {
    return NextResponse.redirect(url);
  }

  if (payload.role !== "ADMIN" && pathname.startsWith("/dashboard/admin")) {
    return NextResponse.redirect(url);
  }

  if (
    payload.role !== "EVENT_OWNER" &&
    pathname.startsWith("/dashboard/events")
  ) {
    return NextResponse.redirect(url);
  }
  if (payload.role !== "EVENT_OWNER" && pathname.startsWith("/my-account")) {
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/my-account/:path*"]
};
