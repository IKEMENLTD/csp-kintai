"use client";
import * as React from "react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Clock, MapPin, Wifi, ShieldCheck, CheckCircle2, History, Camera, ScanFace, ArrowRight } from "lucide-react";
import { fmtTime } from "@/lib/demoData";
import { InfoPopover } from "@/components/ui/InfoPopover";

type PunchKind = "clock_in" | "clock_out" | "break_start" | "break_end";
const kindLabel: Record<PunchKind, string> = { clock_in: "出勤", clock_out: "退勤", break_start: "休憩開始", break_end: "休憩終了" };

// Demo: clock-in at 08:54 today (used for "経過").
const clockedInAt = new Date(2026, 4, 1, 8, 54);

export default function PunchPage() {
  const [now, setNow] = React.useState<Date | null>(null);
  const [last, setLast] = React.useState<{ kind: PunchKind; at: Date } | null>(null);
  const [pulse, setPulse] = React.useState(false);

  React.useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => {
      if (document.visibilityState === "visible") setNow(new Date());
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const punch = React.useCallback((kind: PunchKind) => {
    setPulse(true);
    setTimeout(() => setPulse(false), 700);
    setLast({ kind, at: new Date() });
  }, []);

  // Auto-reset toast after 3s
  React.useEffect(() => {
    if (!last) return;
    const t = setTimeout(() => setLast(null), 3000);
    return () => clearTimeout(t);
  }, [last]);

  // Numeric keypad shortcuts (1=出勤 2=退勤 3=休憩開始 4=休憩終了)
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const map: Record<string, PunchKind> = { "1": "clock_in", "2": "clock_out", "3": "break_start", "4": "break_end" };
      const k = map[e.key];
      if (k) { e.preventDefault(); punch(k); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [punch]);

  // Elapsed since clock-in
  const elapsed = React.useMemo(() => {
    if (!now) return null;
    const ms = Math.max(0, now.getTime() - clockedInAt.getTime());
    const h = Math.floor(ms / 3_600_000);
    const m = Math.floor((ms % 3_600_000) / 60_000);
    return `${h.toString().padStart(2, "0")}h ${m.toString().padStart(2, "0")}m`;
  }, [now]);

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-5">
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 -z-0 [background:radial-gradient(800px_400px_at_30%_0%,rgba(59,130,246,0.10),transparent_60%),radial-gradient(600px_400px_at_100%_100%,rgba(14,165,233,0.10),transparent_60%)]" aria-hidden="true" />
        <CardHeader className="relative">
          <CardTitle as="h2">打刻</CardTitle>
          <div className="flex items-center gap-2">
            <Badge tone="success" dot>オンライン</Badge>
            <Badge tone="info">JST · UTC+9</Badge>
          </div>
        </CardHeader>
        <CardBody className="relative">
          <div className="flex flex-col items-center text-center py-6 sm:py-10">
            <div className="text-xs text-ink-600 tracking-widest min-h-[1rem]">
              {now ? new Intl.DateTimeFormat("ja-JP", { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(now) : " "}
            </div>
            <div
              className={`mt-3 font-semibold tabular-nums text-6xl sm:text-7xl text-ink-900 transition-transform ${pulse ? "scale-105" : ""}`}
              suppressHydrationWarning
              aria-live="off"
            >
              {now ? new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now) : "--:--:--"}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <Badge tone="info"><MapPin size={12} className="mr-1" aria-hidden="true" /> 福岡市中央区 (GPS精度 12m)</Badge>
                <InfoPopover title="位置情報の取扱い" testid="popover-gps">
                  打刻時のみ取得します。常時追跡は行いません。<br />
                  保存期間は <b>30日</b>、その後自動的に匿名化されます。<br />
                  閲覧できるのはご本人と所属マネージャーのみです。
                </InfoPopover>
              </span>
              <Badge tone="neutral"><Wifi size={12} className="mr-1" aria-hidden="true" /> オフィスWi-Fi</Badge>
              <Badge tone="primary"><ShieldCheck size={12} className="mr-1" aria-hidden="true" /> WebAuthn 認証済</Badge>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 w-full max-w-2xl">
              <button
                data-testid="punch-clock-in"
                onClick={() => punch("clock_in")}
                aria-label="出勤を記録"
                className="group h-32 rounded-3xl bg-gradient-to-br from-primary-600 to-primary-500 text-white shadow-elevated hover:shadow-glow-primary hover:-translate-y-0.5 active:scale-[0.99] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle2 size={28} aria-hidden="true" />
                  <div className="text-xl font-bold tracking-wide">出勤</div>
                  <div className="text-2xs text-white/85 hidden lg:block">テンキー 1</div>
                </div>
              </button>
              <button
                data-testid="punch-clock-out"
                onClick={() => punch("clock_out")}
                aria-label="退勤を記録"
                className="group h-32 rounded-3xl bg-white border border-ink-200 hover:border-primary-300 hover:bg-primary-50/50 transition-all active:scale-[0.99] shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                <div className="flex flex-col items-center gap-2 text-ink-800">
                  <Clock size={26} className="text-ink-600" aria-hidden="true" />
                  <div className="text-xl font-bold tracking-wide">退勤</div>
                  <div className="text-2xs text-ink-600 hidden lg:block">テンキー 2</div>
                </div>
              </button>
              <button
                data-testid="punch-break-start"
                onClick={() => punch("break_start")}
                aria-label="休憩開始"
                className="h-20 rounded-2xl bg-white border border-ink-200 hover:bg-ink-50 text-ink-800 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                <div className="text-sm font-semibold">休憩開始</div>
                <div className="text-2xs text-ink-600 hidden lg:block">テンキー 3</div>
              </button>
              <button
                data-testid="punch-break-end"
                onClick={() => punch("break_end")}
                aria-label="休憩終了"
                className="h-20 rounded-2xl bg-white border border-ink-200 hover:bg-ink-50 text-ink-800 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                <div className="text-sm font-semibold">休憩終了</div>
                <div className="text-2xs text-ink-600 hidden lg:block">テンキー 4</div>
              </button>
            </div>

            {last && (
              <div
                role="status"
                aria-live="polite"
                data-testid="punch-toast"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-success-soft text-success px-3 py-1.5 text-sm animate-fade-in"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                {kindLabel[last.kind]} を {fmtTime(last.at)} に記録しました
              </div>
            )}

            <div className="mt-3 text-xs text-ink-600">3秒以内に自動で表示が消えます · 誤打刻は30分以内なら本人で取消可</div>
          </div>
        </CardBody>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle as="h2">今日のサマリー</CardTitle>
            <Badge tone="primary">勤務中</Badge>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between"><span className="text-ink-600">予定</span><span className="font-medium tabular-nums">09:00 – 18:00</span></li>
              <li className="flex items-center justify-between"><span className="text-ink-600">出勤</span><span className="font-medium tabular-nums">08:54</span></li>
              <li className="flex items-center justify-between"><span className="text-ink-600">休憩</span><span className="font-medium tabular-nums">12:00 – 12:45</span></li>
              <li className="flex items-center justify-between"><span className="text-ink-600">経過</span><span className="font-medium tabular-nums" suppressHydrationWarning>{elapsed ?? "—"}</span></li>
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle as="h2">追加認証 (任意)</CardTitle>
              <InfoPopover title="追加認証について" testid="popover-extra">
                本人確認の精度を上げるための<b>任意</b>機能です。<br />
                顔認証・写真は<b>打刻成功時のみ</b>サーバ送信、<br />
                保存は <b>90日</b>、その後自動消去されます。<br />
                利用しなくても打刻は完了できます。
              </InfoPopover>
            </div>
          </CardHeader>
          <CardBody className="grid grid-cols-2 gap-2">
            <button aria-label="顔認証で本人確認 (任意)" className="h-20 rounded-xl border border-ink-200 hover:bg-ink-50 grid place-items-center text-ink-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700">
              <ScanFace size={20} aria-hidden="true" />
              <span className="text-xs mt-1">顔認証</span>
            </button>
            <button aria-label="状況の写真を添付 (任意)" className="h-20 rounded-xl border border-ink-200 hover:bg-ink-50 grid place-items-center text-ink-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700">
              <Camera size={20} aria-hidden="true" />
              <span className="text-xs mt-1">写真添付</span>
            </button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">直近の打刻</CardTitle>
            <Badge tone="neutral"><History size={12} className="mr-1" aria-hidden="true" /> 5件</Badge>
          </CardHeader>
          <CardBody>
            <ol className="space-y-2 text-sm">
              {[
                { id: "h1", k: "出勤", t: "今日 08:54" },
                { id: "h2", k: "休憩終了", t: "昨日 12:48" },
                { id: "h3", k: "休憩開始", t: "昨日 12:00" },
                { id: "h4", k: "退勤", t: "昨日 18:02" },
                { id: "h5", k: "出勤", t: "昨日 08:57" },
              ].map((x) => (
                <li key={x.id} className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-ink-50">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
                    <span className="text-ink-800">{x.k}</span>
                  </div>
                  <span className="text-ink-600 text-xs tabular-nums">{x.t}</span>
                </li>
              ))}
            </ol>
            <button className="mt-3 w-full inline-flex items-center justify-between rounded-xl border border-dashed border-ink-300 px-3 py-2 text-xs text-ink-700 hover:bg-ink-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700" data-testid="open-correction">
              打刻補正を申請する <ArrowRight size={14} aria-hidden="true" />
            </button>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
