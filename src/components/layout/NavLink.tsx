"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import type { LucideIcon } from "lucide-react";

export function NavLink({
  href,
  label,
  Icon,
  testid,
  onNavigate,
}: {
  href: string;
  label: string;
  Icon: LucideIcon;
  testid?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname?.startsWith(href));
  return (
    <Link
      href={href}
      data-testid={testid}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "group flex items-center gap-3 px-3 h-10 rounded-xl text-sm transition-colors",
        active ? "bg-primary-50 text-primary-800 font-medium" : "text-ink-700 hover:bg-ink-100"
      )}
    >
      <Icon size={16} className={active ? "text-primary-600" : "text-ink-500 group-hover:text-ink-700"} aria-hidden="true" />
      <span className="truncate">{label}</span>
      {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-500" aria-hidden="true" />}
    </Link>
  );
}
