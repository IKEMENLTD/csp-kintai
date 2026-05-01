// Role/permission definitions. Server- and client-safe (pure types + tiny helpers).
// Scope: Phase 0/1 routes only. Phase 2/3 routes will be appended when their pages land.

export const ROLES = ["admin", "hr", "manager", "staff", "viewer"] as const;
export type Role = (typeof ROLES)[number];

export const roleRank: Record<Role, number> = { admin: 4, hr: 3, manager: 2, staff: 1, viewer: 0 };

export function hasRoleAtLeast(role: Role | undefined, minimum: Role): boolean {
  if (!role) return false;
  return roleRank[role] >= roleRank[minimum];
}

// Phase 0/1 route map. Add Phase 2 entries together with their pages.
export const routeMinRole: Record<string, Role> = {
  // staff zone
  "/": "staff",
  "/punch": "staff",
  "/shifts": "staff",
  "/payslip": "staff",
  // manager zone (assist with team / dashboard)
  "/admin": "manager",
  // admin zone (security operations console)
  "/admin/security": "admin",
  "/admin/settings": "admin",
};

export function minRoleForPath(pathname: string): Role | undefined {
  let best: { prefix: string; role: Role } | null = null;
  for (const [prefix, role] of Object.entries(routeMinRole)) {
    if (pathname === prefix || pathname.startsWith(prefix + "/")) {
      if (!best || prefix.length > best.prefix.length) best = { prefix, role };
    }
  }
  return best?.role;
}
