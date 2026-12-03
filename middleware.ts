import { NextRequest, NextResponse } from "next/server";
import { hasVisitorProof, visitorCookie } from "@/lib/visitor-proof";

const openPages = new Set(["/verificacion", "/privacidad", "/terminos", "/icon.png", "/favicon.ico", "/robots.txt", "/sitemap.xml"]);

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const protectedApi = path === "/api/contact";
  if (openPages.has(path) || path.startsWith("/_next/") || path.startsWith("/assets/") ||
    path === "/host99" || path.startsWith("/host99/") || path === "/admin" || path.startsWith("/admin/") ||
    (path.startsWith("/api/") && !protectedApi)) return NextResponse.next();
  if (await hasVisitorProof(request.cookies.get(visitorCookie)?.value)) return NextResponse.next();
  const headers = { "Cache-Control": "private, no-store", Vary: "Cookie" };
  if (protectedApi) return NextResponse.json({ error: "verification_required" }, { status: 403, headers });
  const url = request.nextUrl.clone();
  url.pathname = "/verificacion";
  url.search = "";
  url.searchParams.set("volver", path + request.nextUrl.search);
  return NextResponse.redirect(url, { status: 307, headers });
}

export const config = { matcher: ["/((?!_next/static|_next/image|_next/webpack-hmr).*)"] };
