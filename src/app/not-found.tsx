import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center px-4">
      <div className="max-w-md w-full rounded-3xl border border-ink-200 bg-white shadow-card p-8 text-center">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-ink-100 text-ink-700 grid place-items-center" aria-hidden="true">
          <Compass size={22} />
        </div>
        <h1 className="mt-4 text-xl font-bold text-ink-900">ページが見つかりません</h1>
        <p className="mt-2 text-sm text-ink-600">URLが変更されたか、削除された可能性があります。</p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700"
        >
          ホームへ戻る
        </Link>
      </div>
    </div>
  );
}
