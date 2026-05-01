// Demo guard. Phase 2: read role from Supabase Auth cookies and enforce minRoleForPath.
// Today: stamp x-min-role so server components can short-circuit deny screens during preview.
import { NextResponse, type NextRequest } from "next/server";
import { minRoleForPath } from "@/lib/auth/roles";

export function middleware(req: NextRequest) {
  const min = minRoleForPath(req.nextUrl.pathname);
  const res = NextResponse.next();
  if (min) res.headers.set("x-min-role", min);
  return res;
}

export const config = {
  matcher: ["/((?!_next|.*\\..*|api).*)"],
};
