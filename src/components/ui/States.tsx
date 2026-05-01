import * as React from "react";
import { cn } from "@/lib/cn";
import { Inbox, AlertTriangle, ShieldOff } from "lucide-react";

export function EmptyState({ title = "まだデータがありません", description, action, className }: { title?: string; description?: string; action?: React.ReactNode; className?: string }) {
  return (
    <div role="status" className={cn("rounded-2xl border border-dashed border-ink-300 bg-white px-6 py-10 text-center", className)}>
      <div className="mx-auto h-10 w-10 grid place-items-center rounded-xl bg-ink-100 text-ink-600" aria-hidden="true"><Inbox size={18} /></div>
      <div className="mt-3 text-sm font-medium text-ink-900">{title}</div>
      {description && <div className="mt-1 text-xs text-ink-600">{description}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = "読み込みに失敗しました", description = "通信状態を確認して再試行してください。", action, className }: { title?: string; description?: string; action?: React.ReactNode; className?: string }) {
  return (
    <div role="alert" className={cn("rounded-2xl border border-danger/30 bg-danger-soft/40 px-6 py-8 text-center", className)}>
      <div className="mx-auto h-10 w-10 grid place-items-center rounded-xl bg-white text-danger" aria-hidden="true"><AlertTriangle size={18} /></div>
      <div className="mt-3 text-sm font-medium text-ink-900">{title}</div>
      <div className="mt-1 text-xs text-ink-700">{description}</div>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function PermissionDenied({ title = "閲覧権限がありません", description = "管理者に権限の付与を依頼してください。", className }: { title?: string; description?: string; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={cn("rounded-2xl border border-ink-200 bg-white px-6 py-10 text-center", className)}>
      <div className="mx-auto h-10 w-10 grid place-items-center rounded-xl bg-ink-100 text-ink-700" aria-hidden="true"><ShieldOff size={18} /></div>
      <div className="mt-3 text-sm font-medium text-ink-900">{title}</div>
      <div className="mt-1 text-xs text-ink-600">{description}</div>
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("rounded-2xl skel min-h-24", className)} />;
}
