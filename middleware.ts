import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const COOKIE = "pn_admin_session";

const TOPIC_SLUGS: Record<string, string> = {
  "react.js": "reactjs",
  laravel: "laravel",
  "ui/ux": "ui-ux",
  ecommerce: "ecommerce",
  apis: "apis",
  saas: "saas",
  startup: "startup",
  frontend: "frontend",
};

function secretKey() {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}

function withAdminHeader(res: NextResponse) {
  res.headers.set("x-pixelnoryx-admin", "1");
  return res;
}

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // Consolidate old ?topic= URLs to clean /topics/* paths (no leftover query).
  if (pathname === "/archive" && searchParams.has("topic")) {
    const raw = (searchParams.get("topic") || "").trim().toLowerCase();
    const slug =
      TOPIC_SLUGS[raw] ||
      raw
        .replace(/\./g, "")
        .replace(/\//g, "-")
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
    if (slug) {
      const url = req.nextUrl.clone();
      url.pathname = `/topics/${slug}`;
      url.search = "";
      return NextResponse.redirect(url, 308);
    }
  }

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  if (pathname === "/admin/login") {
    return withAdminHeader(NextResponse.next());
  }

  const token = req.cookies.get(COOKIE)?.value;
  const key = secretKey();

  if (!token || !key) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  try {
    const { payload } = await jwtVerify(token, key);
    const role = String(payload.role ?? "");
    if (role !== "ADMIN" && role !== "EDITOR") {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }

    if (pathname.startsWith("/admin/users") && role !== "ADMIN") {
      const url = req.nextUrl.clone();
      url.pathname = "/admin";
      return withAdminHeader(NextResponse.redirect(url));
    }

    return withAdminHeader(NextResponse.next());
  } catch {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ["/admin/:path*", "/archive"],
};
