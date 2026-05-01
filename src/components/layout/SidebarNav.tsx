"use client";
import Link from "next/link";
import { navItems, supportItems } from "./NavConfig";
import { NavLink } from "./NavLink";

export function SidebarNav() {
  return (
    <>
      <ul className="space-y-0.5">
        {navItems.map((item) => (
          <li key={item.href}>
            <NavLink href={item.href} label={item.label} Icon={item.icon} testid={item.testid} />
          </li>
        ))}
      </ul>

      <div className="mt-6 px-3">
        <div className="text-2xs font-semibold uppercase tracking-wider text-ink-500 mb-2">サポート</div>
        <ul className="space-y-0.5">
          {supportItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <Link href={item.href} className="flex items-center gap-3 px-3 h-9 rounded-xl text-sm text-ink-600 hover:bg-ink-100">
                  <Icon size={14} aria-hidden="true" className="text-ink-500" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
