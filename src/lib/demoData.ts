// Read-only demo data for preview UI (no Supabase wired yet).
export type EmployeeMini = {
  id: string;
  code: string;
  name: string;
  kana: string;
  unit: "コールセンター" | "通販" | "賃貸" | "THE PARK";
  role: "admin" | "hr" | "manager" | "staff";
  status: "出勤中" | "休憩中" | "退勤済" | "未出勤";
};

// Server-deterministic date so SSR and CSR agree.
export const today = new Date(2026, 4, 1, 9, 30); // 2026-05-01 09:30 JST (demo fixed)
export const fmtJP = (d: Date) =>
  new Intl.DateTimeFormat("ja-JP", { month: "long", day: "numeric", weekday: "short" }).format(d);
export const fmtTime = (d: Date) =>
  new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit" }).format(d);

export const me = {
  id: "u-001",
  name: "山本 千夏",
  kana: "ヤマモト チナツ",
  code: "EMP-1042",
  unit: "コールセンター" as const,
  role: "staff" as const,
  joinedOn: "2021-04-01",
};

export const monthlySummary = {
  workedHours: 142.5,
  overtimeHours: 18.0,
  lateNightHours: 4.5,
  legalLimitPct: 73,
  workedDays: 17,
  paidLeaveRemaining: 9.5,
  paidLeaveExpire: "2026-09-30",
};

// 30-day trend mock series (deterministic for SSR)
export const trends = {
  worked: [120, 124, 121, 130, 128, 134, 130, 132, 128, 135, 138, 132, 136, 140, 138, 141, 138, 140, 139, 141, 140, 139, 141, 140, 139, 141, 142, 142, 143, 142.5],
  overtime: [12, 11, 13, 10, 12, 14, 14, 15, 13, 16, 14, 13, 15, 16, 17, 15, 16, 17, 16, 18, 17, 18, 17, 17, 18, 17, 18, 17, 18, 18],
  paidLeave: [12, 12, 12, 11.5, 11.5, 11, 11, 11, 11, 11, 11, 10.5, 10.5, 10.5, 10.5, 10, 10, 10, 10, 10, 10, 10, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5, 9.5],
  pay: [251000, 248000, 250000, 246000, 248000, 245000, 249000, 250000, 247000, 251000, 249000, 252000, 250000, 253000, 248000, 254000, 251000, 253000, 254000, 252000, 254000, 253000, 251000, 254000, 253000, 254000, 254000, 255000, 255500, 256180],
};

export const upcomingShifts = [
  { date: "2026-05-02", day: "金", start: "09:00", end: "18:00", role: "インバウンド受電", unit: "コールセンター" },
  { date: "2026-05-03", day: "土", start: "10:00", end: "16:00", role: "モニタリング", unit: "コールセンター" },
  { date: "2026-05-04", day: "日", start: "—", end: "—", role: "休", unit: "—" },
  { date: "2026-05-05", day: "月", start: "13:00", end: "22:00", role: "送迎ドライバー", unit: "THE PARK" },
];

export const latestPayslip = {
  month: "2026-04",
  gross: 312_540,
  net: 256_180,
  deductions: 56_360,
  monitoringScoreBonus: 5_000,
  prevMonthDelta: +4_280,
};

export const todoList = [
  { id: "t1", title: "希望シフト未提出 (5月後半)", severity: "warning" as const, due: "5/8" },
  { id: "t2", title: "MFA バックアップコード未保存", severity: "danger" as const, due: "今すぐ" },
  { id: "t3", title: "年末調整 申告書記入", severity: "notice" as const, due: "11/30" },
];

export const notifications = [
  { id: "n1", title: "5/2 のシフトが確定しました", at: "10分前", severity: "notice" as const },
  { id: "n2", title: "前日リマインダ: 5/2 09:00 出勤", at: "1時間前", severity: "info" as const },
  { id: "n3", title: "給与明細(4月分)が発行されました", at: "昨日 10:02", severity: "notice" as const },
  { id: "n4", title: "モニタリングスコアが先月比 +0.3 上昇", at: "3日前", severity: "info" as const },
];

export const adminToday = {
  totalScheduled: 187,
  clockedIn: 142,
  notClockedIn: 8,
  onBreak: 23,
  alertOvertime45h: 4,
  alertNoClockOut24h: 1,
  shuttleTripsToday: 6,
  weather: { label: "晴れ 22°C / 湿度 51%", source: "OpenWeatherMap" },
  byUnit: [
    { unit: "コールセンター", scheduled: 96, clockedIn: 78, sla: 99.4 },
    { unit: "通販", scheduled: 30, clockedIn: 22, sla: 99.1 },
    { unit: "賃貸", scheduled: 12, clockedIn: 9, sla: 100.0 },
    { unit: "THE PARK", scheduled: 49, clockedIn: 33, sla: 98.7 },
  ],
};

export const employees: EmployeeMini[] = [
  { id: "e1", code: "CC-101", name: "佐藤 美咲", kana: "サトウ ミサキ", unit: "コールセンター", role: "staff", status: "出勤中" },
  { id: "e2", code: "CC-102", name: "田中 拓海", kana: "タナカ タクミ", unit: "コールセンター", role: "manager", status: "出勤中" },
  { id: "e3", code: "EC-201", name: "鈴木 葵", kana: "スズキ アオイ", unit: "通販", role: "staff", status: "休憩中" },
  { id: "e4", code: "RE-301", name: "高橋 隼人", kana: "タカハシ ハヤト", unit: "賃貸", role: "staff", status: "出勤中" },
  { id: "e5", code: "TP-401", name: "中村 莉子", kana: "ナカムラ リコ", unit: "THE PARK", role: "manager", status: "未出勤" },
  { id: "e6", code: "TP-402", name: "小林 翔", kana: "コバヤシ ショウ", unit: "THE PARK", role: "staff", status: "退勤済" },
];

export const sloHealth = [
  { name: "打刻 成功率(30日)", value: 99.94, target: 99.9, ok: true },
  { name: "給与計算 成功率(月)", value: 100.0, target: 99.5, ok: true },
  { name: "シフト最適化 成功率(週)", value: 99.6, target: 99.0, ok: true },
  { name: "API p95 (打刻)", value: 312, target: 500, unit: "ms", ok: true },
  { name: "RLS 拒否率", value: 0.04, target: 0.5, ok: true },
];
