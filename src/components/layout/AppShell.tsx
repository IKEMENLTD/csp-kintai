import * as React from "react";
import Link from "next/link";
import { Search, Bell } from "lucide-react";
import { SidebarNav } from "./SidebarNav";
import { MobileTopBar, MobileBottomNav } from "./MobileDrawer";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <MobileTopBar />

      <aside className="hidden lg:flex flex-col border-r border-ink-200 bg-white/70 backdrop-blur sticky top-0 h-screen">
        <div className="p-5 border-b border-ink-200/70">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 grid place-items-center text-white font-bold shadow-soft" aria-hidden="true">時</div>
            <div>
              <div className="text-sm font-semibold text-ink-900 leading-tight">prén勤怠</div>
              <div className="text-2xs text-ink-500">preneur cs WORKFORCE</div>
            </div>
          </Link>
        </div>

        <div className="px-3 pt-3">
          <label className="relative block">
            <span className="sr-only">検索</span>
            <Search size={14} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              data-testid="global-search"
              placeholder="検索 (社員 / シフト / 申請)"
              className="w-full h-10 pl-9 pr-3 text-sm bg-ink-50 border border-ink-200 rounded-xl placeholder-ink-500 focus:bg-white"
            />
            <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-2xs text-ink-500 font-mono" aria-hidden="true">⌘K</kbd>
          </label>
        </div>

        <nav className="flex-1 px-3 py-3 overflow-y-auto" aria-label="主要ナビゲーション">
          <SidebarNav />
        </nav>

        <div className="p-3 border-t border-ink-200/70">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-ink-50">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-info to-primary-500 grid place-items-center text-white text-xs font-semibold" aria-hidden="true">YC</div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-ink-900 truncate">山本 千夏</div>
              <div className="text-2xs text-ink-500 truncate">staff · コールセンター</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="min-w-0 pb-20 lg:pb-0">
        <header className="hidden lg:flex sticky top-0 z-30 h-14 items-center justify-end gap-2 px-6 glass border-b border-ink-200">
          <span className="h-9 px-3 inline-flex items-center rounded-xl text-xs font-medium text-ink-600">JST · UTC+9</span>
          <button
            data-testid="bell-desktop"
            className="relative h-9 w-9 rounded-xl hover:bg-ink-100 grid place-items-center"
            aria-label="通知"
          >
            <Bell size={16} aria-hidden="true" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger" aria-hidden="true" />
          </button>
        </header>
        <div className="px-4 py-5 sm:px-6 lg:px-8 lg:py-7">{children}</div>
      </main>

      <MobileBottomNav />
    </div>
  );
}
