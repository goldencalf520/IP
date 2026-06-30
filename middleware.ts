import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "gc_session";

async function isValid(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const secret = process.env.JWT_SECRET ?? "goldencalf-dev-secret-change-me";
  try {
    await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}

/** 仅保护后台：/dashboard 与 /api/admin。公开前台不拦截。 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const valid = await isValid(req.cookies.get(COOKIE_NAME)?.value);

  if (pathname === "/login") {
    return valid ? NextResponse.redirect(new URL("/dashboard", req.url)) : NextResponse.next();
  }

  if (pathname.startsWith("/dashboard") || pathname.startsWith("/api/admin")) {
    if (!valid) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "未登录" }, { status: 401 });
      }
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*", "/login"],
};
