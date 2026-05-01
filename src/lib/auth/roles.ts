// Role/permission definitions. Server- and client-safe (pure types + tiny helpers).

export const ROLES = ["admin", "hr", "manager", "staff", "viewer"] as const;
export type Role = (typeof ROLES)[number];

export const roleRank: Record<Role, number> = { admin: 4, hr: 3, manager: 2, staff: 1, viewer: 0 };

export function hasRoleAtLeast(role: Role | undefined, minimum: Role): boolean {
  if (!role) return false;
  return roleRank[role] >= roleRank[minimum];
}

export const routeMinRole: Record<string, Role> = {
  // staff zone
  "/": "staff",
  "/me": "staff",
  "/punch": "staff",
  "/shifts": "staff",
  "/payslip": "staff",
  "/leave": "staff",
  "/year-end": "staff",
  "/recovery": "staff",
  // manager zone
  "/admin": "manager",
  "/admin/shifts": "manager",
  "/admin/time-clock": "manager",
  "/admin/time-clock/corrections": "manager",
  "/admin/leave": "manager",
  "/admin/dashboard": "manager",
  "/admin/call-center": "manager",
  // hr zone
  "/admin/employees": "hr",
  "/admin/payroll": "hr",
  "/admin/payroll/transfer": "hr",
  "/admin/payroll/adjustments": "hr",
  "/admin/payslips": "hr",
  "/admin/master": "hr",
  "/admin/master/prices": "hr",
  "/admin/master/hours": "hr",
  "/admin/master/payroll": "hr",
  "/admin/master/social-insurance": "hr",
  "/admin/social-insurance-filings": "hr",
  "/admin/employment-insurance": "hr",
  "/admin/year-end": "hr",
  "/admin/legal": "hr",
  "/admin/parental-leaves": "hr",
  "/admin/health-management": "hr",
  "/admin/data-requests": "hr",
  // admin zone
  "/admin/security": "admin",
  "/admin/settings": "admin",
  "/admin/audit": "admin",
  "/admin/my-number-handlers": "admin",
  "/admin/incidents": "admin",
  "/admin/disclosures": "admin",
  "/admin/internal-audits": "admin",
  "/admin/vendor-supervision": "admin",
  "/admin/observability": "admin",
  "/admin/data-quality": "admin",
  "/admin/dr-drills": "admin",
  "/admin/jobs": "admin",
  "/admin/migrations": "admin",
  "/admin/db/partitions": "admin",
  "/admin/failover": "admin",
  "/admin/security-scans": "admin",
  "/admin/approvals": "admin",
  "/admin/kiosk-devices": "admin",
  "/admin/feature-flags": "admin",
  "/admin/pm": "admin",
  "/admin/business-kpis": "admin",
};

export function minRoleForPath(pathname: string): Role | undefined {
  // Longest-prefix match
  let best: { prefix: string; role: Role } | null = null;
  for (const [prefix, role] of Object.entries(routeMinRole)) {
    if (pathname === prefix || pathname.startsWith(prefix + "/")) {
      if (!best || prefix.length > best.prefix.length) best = { prefix, role };
    }
  }
  return best?.role;
}
