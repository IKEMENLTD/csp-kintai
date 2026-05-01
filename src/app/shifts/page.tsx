import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Calendar, Filter, Sparkles, Users, ArrowLeftRight } from "lucide-react";

// Demo "now" line: 12:30 → 9.0% to 100% scale of 8..22 (14 hours)
function CurrentTimeLine() {
  const nowHourFloat = 12 + 30 / 60; // 12.5
  const left = ((nowHourFloat - 8) / 14) * 100;
  const offsetPct = (180 / 820) * 100; // approx left header offset on min-w
  if (nowHourFloat < 8 || nowHourFloat > 22) return null;
  return (
    <div className="pointer-events-none absolute inset-y-0 left-0 right-0" aria-hidden="true">
      <div
        className="absolute top-12 bottom-0 w-px bg-danger/70"
        style={{ left: `calc(180px + (100% - 180px) * ${left / 100})` }}
      >
        <span className="absolute -top-2 -translate-x-1/2 inline-flex h-4 px-1.5 items-center rounded-full bg-danger text-white text-[10px] font-medium tabular-nums">
          12:30
        </span>
      </div>
    </div>
  );
}

const hours = Array.from({ length: 15 }, (_, i) => 8 + i); // 8..22
type Tone = "primary" | "info" | "success" | "warning";
type Shift = { name: string; unit: string; role: string; start: number; end: number; tone: Tone };
const rows: { name: string; unit: string; tone: Tone; shift: Shift }[] = [
  { name: "佐藤 美咲", unit: "コールセンター", tone: "primary", shift: { name: "佐藤", unit: "CC", role: "受電", start: 9, end: 18, tone: "primary" } },
  { name: "田中 拓海", unit: "コールセンター", tone: "primary", shift: { name: "田中", unit: "CC", role: "SV", start: 8, end: 17, tone: "primary" } },
  { name: "鈴木 葵", unit: "通販", tone: "info", shift: { name: "鈴木", unit: "EC", role: "受注", start: 10, end: 19, tone: "info" } },
  { name: "高橋 隼人", unit: "賃貸", tone: "warning", shift: { name: "高橋", unit: "RE", role: "営業", start: 11, end: 20, tone: "warning" } },
  { name: "中村 莉子", unit: "THE PARK", tone: "success", shift: { name: "中村", unit: "TP", role: "ホール", start: 14, end: 22, tone: "success" } },
  { name: "小林 翔", unit: "THE PARK", tone: "success", shift: { name: "小林", unit: "TP", role: "送迎", start: 16, end: 22, tone: "success" } },
];

export default function ShiftsPage() {
  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <div className="text-xs text-ink-500">2026 年</div>
          <h1 className="text-2xl font-bold text-ink-900">5月のシフト</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm"><Filter size={14} />絞り込み</Button>
          <Button variant="secondary" size="sm"><Calendar size={14} />月間</Button>
          <Button size="sm"><Sparkles size={14} /> AI 自動振分</Button>
        </div>
      </div>

      {/* AI suggestion banner */}
      <div className="rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50 to-info/10 p-4 sm:p-5 flex items-start gap-3">
        <div className="h-10 w-10 grid place-items-center rounded-xl bg-white border border-primary-200 text-primary-600">
          <Sparkles size={18} />
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-ink-900">AI最適化案 (3案) が準備できました</div>
          <p className="text-xs text-ink-600 mt-0.5">
            コールセンターの過去30日通話量とTHE PARK予約数から、5月15-21週の必要人員を再計算しました。
            制約違反 0件、推定人件費 ¥8,420,000 (現案比 -2.3%)
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Button size="sm">案Aを採用</Button>
            <Button size="sm" variant="secondary">3案を比較</Button>
            <span className="text-2xs text-ink-500 ml-2">説明可能性: 各アサインの根拠を表示できます</span>
          </div>
        </div>
      </div>

      {/* Gantt */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle as="h2">本日のガント · 5月2日 (金)</CardTitle>
            <Badge tone="primary"><Users size={12} className="mr-1" /> 6名</Badge>
          </div>
          <ul className="flex flex-wrap items-center gap-x-2 gap-y-1 text-2xs text-ink-600" aria-label="事業所カラー凡例">
            <li className="inline-flex items-center gap-1"><span className="h-2 w-3 rounded bg-primary-500" aria-hidden="true" />CC</li>
            <li className="inline-flex items-center gap-1"><span className="h-2 w-3 rounded bg-info" aria-hidden="true" />通販</li>
            <li className="inline-flex items-center gap-1"><span className="h-2 w-3 rounded bg-warning" aria-hidden="true" />賃貸</li>
            <li className="inline-flex items-center gap-1"><span className="h-2 w-3 rounded bg-success" aria-hidden="true" />THE PARK</li>
          </ul>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto relative">
            <div className="absolute right-0 top-0 bottom-0 w-8 lg:hidden bg-gradient-to-l from-white to-transparent pointer-events-none z-20" aria-hidden="true" />
            <div className="min-w-[820px] relative" role="grid" aria-label="本日のシフトガント">
              {/* timeline header */}
              <div className="grid" style={{ gridTemplateColumns: "180px repeat(15, minmax(40px, 1fr))" }} role="row">
                <div className="sticky left-0 z-10 bg-white" aria-hidden="true" />
                {hours.map((h) => (
                  <div key={h} className="text-2xs text-ink-500 text-center tabular-nums border-l border-ink-100 py-1" role="columnheader">
                    {h.toString().padStart(2, "0")}
                  </div>
                ))}
              </div>

              {/* current-time vertical indicator (demo: 12:30 = midday) */}
              <CurrentTimeLine />
              <div className="space-y-1.5">
                {rows.map((r) => {
                  const s = r.shift;
                  const span = s.end - s.start;
                  const offset = s.start - 8;
                  const toneBg: Record<Tone, string> = {
                    primary: "bg-primary-500/90 text-white",
                    info: "bg-info/90 text-white",
                    warning: "bg-warning/90 text-white",
                    success: "bg-success/90 text-white",
                  };
                  return (
                    <div
                      key={r.name}
                      className="grid items-center"
                      style={{ gridTemplateColumns: "180px repeat(15, minmax(40px, 1fr))" }}
                      role="row"
                      aria-label={`${r.name} ${r.unit} ${s.role} ${s.start}時から${s.end}時`}
                    >
                      <div className="sticky left-0 z-10 bg-white pr-2 truncate" role="rowheader">
                        <div className="text-sm font-medium text-ink-900">{r.name}</div>
                        <div className="text-2xs text-ink-600">{r.unit}</div>
                      </div>
                      <div className="col-start-2 col-end-[17] relative h-9 rounded-lg bg-ink-50 border border-ink-100">
                        <div
                          className={`absolute top-1 bottom-1 rounded-md shadow-soft ${toneBg[s.tone]} px-2 flex items-center text-2xs font-medium`}
                          style={{ left: `${(offset / 14) * 100}%`, width: `${(span / 14) * 100}%` }}
                        >
                          {s.role} · {s.start}:00 – {s.end}:00
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between flex-wrap gap-3 text-xs text-ink-500">
            <div className="inline-flex items-center gap-2">
              <ArrowLeftRight size={14} className="text-ink-400" />
              ドラッグで時間調整 / 別人にドラッグでスワップ申請
            </div>
            <div className="inline-flex items-center gap-2">
              <Badge tone="warning">未承認 1</Badge>
              <Badge tone="success">最低催行 OK</Badge>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
