"use client";
import { useEffect } from "react";
import { AlertTriangle, RotateCw } from "lucide-react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="min-h-[60vh] grid place-items-center px-4">
      <div className="max-w-md w-full rounded-3xl border border-ink-200 bg-white shadow-card p-8 text-center">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-danger-soft text-danger grid place-items-center" aria-hidden="true">
          <AlertTriangle size={22} />
        </div>
        <h1 className="mt-4 text-xl font-bold text-ink-900">エラーが発生しました</h1>
        <p className="mt-2 text-sm text-ink-600">画面の表示中に問題が発生しました。再試行するか、しばらくしてから戻ってください。</p>
        {error.digest && <p className="mt-2 text-2xs text-ink-500 font-mono">ID: {error.digest}</p>}
        <button
          onClick={() => reset()}
          className="mt-5 inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
        >
          <RotateCw size={14} aria-hidden="true" /> もう一度試す
        </button>
      </div>
    </div>
  );
}
