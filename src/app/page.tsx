import Link from "next/link";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Stat } from "@/components/ui/Stat";
import { Progress } from "@/components/ui/Progress";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { toneTokens, type Tone } from "@/lib/tone";
import {
  Clock, Sun, Bell, AlarmClock, AlertTriangle, ChevronRight,
  CalendarCheck2, FileText, Sparkles, Wallet
} from "lucide-react";
import { me, monthlySummary, upcomingShifts, latestPayslip, todoList, notifications, fmtJP, today, trends } from "@/lib/demoData";

const firstName = me.name.split(/\s+/).slice(-1)[0] ?? me.name;
const deltaPct = latestPayslip.net > 0 ? Number(((latestPayslip.prevMonthDelta / latestPayslip.net) * 100).toFixed(1)) : 0;

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="sr-only">山本千夏さんのダッシュボード</h1>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-ink-200 bg-gradient-to-br from-primary-800 via-primary-700 to-info p-6 sm:p-8 text-white shadow-elevated" data-testid="hero">
        <div className="absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_20%_10%,white,transparent_40%),radial-gradient(circle_at_80%_90%,white,transparent_45%)]" aria-hidden="true" />
        <div className="relative flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div>
            <div className="text-xs font-medium tracking-widest text-white/85">{fmtJP(today)} · JST</div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
              おかえりなさい、{firstName}さん
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/90 max-w-xl">
              今日のシフトは <span className="font-semibold">09:00 – 18:00 / インバウンド受電</span>。
              モニタリングスコアは先月比 +0.3 で評価上昇中です。
            </p>
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <Link
                href="/punch"
                data-testid="cta-punch"
                className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "bg-white hover:bg-white text-primary-800 shadow-soft")}
              >
                <Clock size={16} aria-hidden="true" /> いま打刻する
              </Link>
              <Link
                href="/shifts"
                className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "text-white/90 hover:bg-white/10")}
              >
                今週のシフト <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3 self-start" aria-label="本日の天気">
            <div className="rounded-2xl bg-white/15 backdrop-blur px-4 py-3 text-sm">
              <div className="text-white/80 text-xs flex items-center gap-1.5"><Sun size={14} aria-hidden="true" /> 福岡 福津</div>
              <div className="font-semibold mt-0.5">22°C 晴れ · 湿度51%</div>
              <div className="text-xs text-white/80 mt-0.5">送迎条件: 良好</div>
            </div>
          </div>
        </div>
      </section>

      {/* Top stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4" aria-label="今月のサマリー">
        <Stat label="今月の実労働" value={monthlySummary.workedHours.toFixed(1)} unit="h" delta={3.2} icon={<Clock size={16} />} tone="primary" hint="目標 160h" trend={trends.worked} trendIntent="neutral" />
        <Stat label="残業時間" value={monthlySummary.overtimeHours.toFixed(1)} unit="h" icon={<AlarmClock size={16} />} tone="warning" hint={`法定上限まで ${100 - monthlySummary.legalLimitPct}%`} trend={trends.overtime} trendIntent="bad" />
        <Stat label="有給残" value={monthlySummary.paidLeaveRemaining} unit="日" icon={<CalendarCheck2 size={16} />} tone="success" hint={`次回失効: ${monthlySummary.paidLeaveExpire}`} trend={trends.paidLeave} trendIntent="bad" />
        <Stat label="直近給与 (差引)" value={"¥" + latestPayslip.net.toLocaleString()} delta={deltaPct} icon={<Wallet size={16} />} tone="info" hint="4月分 · 5/25支給" trend={trends.pay} trendIntent="good" />
      </section>

      {/* Two-col core */}
      <section className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle as="h2">今週のシフト</CardTitle>
              <Badge tone="primary" dot>本日強調</Badge>
            </div>
            <Link href="/shifts" className="text-xs font-medium text-primary-700 hover:underline inline-flex items-center gap-1">
              月間表示 <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </CardHeader>
          <CardBody>
            <ul className="divide-y divide-ink-100">
              {upcomingShifts.map((s, i) => {
                const isToday = i === 0;
                const off = s.role === "休";
                return (
                  <li key={s.date} className={`flex items-center gap-3 py-3 ${isToday ? "rounded-xl bg-primary-50/60 px-3 -mx-3" : ""}`}>
                    <div className="w-12 text-center">
                      <div className="text-2xs uppercase text-ink-500">{s.day}</div>
                      <div className="text-lg font-semibold tabular-nums text-ink-900">{s.date.slice(-2)}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-ink-900 truncate">{off ? "休日" : `${s.start} – ${s.end}`}</div>
                      <div className="text-xs text-ink-600 mt-0.5">{off ? "—" : `${s.role} · ${s.unit}`}</div>
                    </div>
                    {isToday ? <Badge tone="primary">本日</Badge> : off ? <Badge tone="neutral">休</Badge> : <Badge tone="info">確定</Badge>}
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center gap-2 text-xs text-ink-600">
              <Sparkles size={14} className="text-primary-500" aria-hidden="true" />
              次の出勤まで <span className="font-semibold text-ink-800 mx-1">15時間 27分</span>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">未提出 ToDo</CardTitle>
            <Badge tone="warning">{todoList.length}件</Badge>
          </CardHeader>
          <CardBody>
            <ul className="space-y-2">
              {todoList.map((t) => {
                const tone = (t.severity === "danger" ? "danger" : t.severity === "warning" ? "warning" : "info") as Tone;
                const Icon = t.severity === "danger" ? AlertTriangle : Bell;
                return (
                  <li key={t.id}>
                    <button className="group w-full text-left flex items-start gap-3 p-3 rounded-xl border border-ink-200 hover:border-primary-300 hover:bg-primary-50/40 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
                      <span className={cn("mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg", toneTokens[tone].iconBg)}>
                        <Icon size={14} aria-hidden="true" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-medium text-ink-900">{t.title}</span>
                        <span className="block text-xs text-ink-600 mt-0.5">期限: {t.due}</span>
                      </span>
                      <ChevronRight size={16} className="text-ink-500 group-hover:text-primary-600" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </CardBody>
        </Card>
      </section>

      {/* Bottom row */}
      <section className="grid lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle as="h2">労働時間 / 法定上限</CardTitle>
            <Badge tone={monthlySummary.legalLimitPct > 80 ? "danger" : "success"}>
              {monthlySummary.legalLimitPct > 80 ? "要注意" : "健全"}
            </Badge>
          </CardHeader>
          <CardBody className="space-y-4">
            <Progress value={monthlySummary.legalLimitPct} tone={monthlySummary.legalLimitPct > 80 ? "danger" : "primary"} label="月45h ベース" />
            <Progress value={monthlySummary.workedDays * 5} tone="success" label="出勤率" />
            <Progress value={68} tone="primary" label="希望シフト 提出率" />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">直近の通知</CardTitle>
            <Link href="#" className="text-xs font-medium text-primary-700 hover:underline">すべて</Link>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3">
              {notifications.map((n) => (
                <li key={n.id} className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary-500" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-ink-900">{n.title}</div>
                    <div className="text-2xs text-ink-600 mt-0.5">{n.at}</div>
                  </div>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-ink-900 to-ink-800 text-white border-ink-900">
          <CardHeader>
            <CardTitle as="h2" className="text-white/90">直近の給与明細</CardTitle>
            <Badge tone="info" className="bg-white/15 text-white ring-white/20">{latestPayslip.month}</Badge>
          </CardHeader>
          <CardBody>
            <div className="text-3xl font-bold tabular-nums">¥{latestPayslip.net.toLocaleString()}</div>
            <div className="mt-1 text-xs text-white/80">差引支給額</div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg bg-white/10 p-2.5">
                <div className="text-white/80">総支給</div>
                <div className="font-semibold tabular-nums mt-0.5">¥{latestPayslip.gross.toLocaleString()}</div>
              </div>
              <div className="rounded-lg bg-white/10 p-2.5">
                <div className="text-white/80">控除</div>
                <div className="font-semibold tabular-nums mt-0.5">¥{latestPayslip.deductions.toLocaleString()}</div>
              </div>
              <div className="rounded-lg bg-white/10 p-2.5">
                <div className="text-white/80">前月比</div>
                <div className="font-semibold tabular-nums mt-0.5 text-success">+¥{latestPayslip.prevMonthDelta.toLocaleString()}</div>
              </div>
            </div>
            <Link
              href="/payslip"
              className={cn(buttonVariants({ size: "sm", variant: "secondary" }), "mt-4 bg-white/15 hover:bg-white/25 border-white/20 text-white")}
            >
              <FileText size={14} aria-hidden="true" /> PDFを開く
            </Link>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
