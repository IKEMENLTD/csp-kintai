"use client";
import * as React from "react";
import { Info, X } from "lucide-react";

export function InfoPopover({
  title,
  children,
  align = "left",
  testid,
}: {
  title: string;
  children: React.ReactNode;
  align?: "left" | "right";
  testid?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onClick); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative inline-flex">
      <button
        type="button"
        data-testid={testid}
        onClick={() => setOpen((v) => !v)}
        aria-label={`${title} について詳しく見る`}
        aria-expanded={open}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/0 hover:bg-ink-100 text-ink-600 ring-1 ring-ink-200"
      >
        <Info size={12} aria-hidden="true" />
      </button>
      {open && (
        <div
          role="dialog"
          aria-label={title}
          className={`absolute top-full mt-2 z-50 ${align === "right" ? "right-0" : "left-0"} w-72 rounded-xl border border-ink-200 bg-white shadow-elevated p-3 animate-fade-in`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="text-sm font-semibold text-ink-900">{title}</div>
            <button onClick={() => setOpen(false)} aria-label="閉じる" className="text-ink-500 hover:text-ink-800">
              <X size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="mt-1.5 text-xs text-ink-700 leading-relaxed">{children}</div>
        </div>
      )}
    </div>
  );
}
