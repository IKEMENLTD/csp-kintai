"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Bell, type LucideIcon } from "lucide-react";
import { navItems } from "./NavConfig";
import { NavLink } from "./NavLink";

export function MobileTopBar() {
  const [open, setOpen] = React.useState(false);
  const drawerRef = React.useRef<HTMLElement | null>(null);
  const lastFocusedRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    lastFocusedRef.current = document.activeElement as HTMLElement;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Focus the first focusable element after mount
    setTimeout(() => drawerRef.current?.querySelector<HTMLElement>("button, [href]")?.focus(), 0);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocusedRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="lg:hidden sticky top-0 z-40 glass border-b border-ink-200">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            data-testid="mobile-menu"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-ink-100"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <Link href="/" className="font-semibold text-ink-900">勤怠 / preneur cs</Link>
          <button
            aria-label="通知"
            data-testid="bell-mobile"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-ink-100"
          >
            <Bell size={18} aria-hidden="true" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger" aria-hidden="true" />
          </button>
        </div>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="ナビゲーション">
          <button aria-label="閉じる" className="absolute inset-0 bg-ink-900/40" onClick={() => setOpen(false)} />
          <aside ref={drawerRef as React.Ref<HTMLElement>} id="mobile-drawer" className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-elevated p-4 animate-fade-in flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold">メニュー</span>
              <button onClick={() => setOpen(false)} aria-label="閉じる" className="p-2 rounded-lg hover:bg-ink-100">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <ul className="space-y-1 flex-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} label={item.label} Icon={item.icon} onNavigate={() => setOpen(false)} />
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </>
  );
}

function BottomTab({ href, label, Icon, testid }: { href: string; label: string; Icon: LucideIcon; testid?: string }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname?.startsWith(href));
  return (
    <Link
      href={href}
      data-testid={testid}
      aria-current={active ? "page" : undefined}
      className={`relative flex flex-col items-center justify-center gap-0.5 py-2 transition-colors ${active ? "text-primary-700" : "text-ink-600 hover:text-ink-800"}`}
    >
      {active && <span aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-8 rounded-b-full bg-primary-600" />}
      <span className={`grid place-items-center h-8 w-12 rounded-xl ${active ? "bg-primary-50" : ""}`}>
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className={`text-[10px] leading-none font-medium ${active ? "text-primary-700" : "text-ink-700"}`}>{label}</span>
    </Link>
  );
}

export function MobileBottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass border-t border-ink-200 pb-[env(safe-area-inset-bottom)]" aria-label="主要操作">
      <ul className="grid grid-cols-5">
        {navItems.slice(0, 5).map((item) => (
          <li key={item.href}>
            <BottomTab href={item.href} label={item.label} Icon={item.icon} testid={`bottom-${item.testid}`} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
