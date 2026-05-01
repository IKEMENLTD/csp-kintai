import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { latestPayslip } from "@/lib/demoData";
import { Download, Printer, ChevronDown, ShieldCheck, Sparkles, ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function PayslipPage() {
  const items = [
    { label: "基本給", val: 220_000, kind: "earn" as const, hint: "時給 1,375 × 160h" },
    { label: "残業手当 (25%増)", val: 41_250, kind: "earn" as const, hint: "12h × 2,750円" },
    { label: "深夜手当 (25%増)", val: 6_188, kind: "earn" as const, hint: "4.5h × 1,375円" },
    { label: "モニタリングスコア手当", val: 5_000, kind: "earn" as const, hint: "スコア 82.4 (Gold階段)" },
    { label: "通勤費 (非課税)", val: 12_320, kind: "earn" as const, hint: "1ヶ月定期" },
    { label: "皆勤手当", val: 5_000, kind: "earn" as const, hint: "—" },
    { label: "健康保険料", val: 15_234, kind: "deduct" as const, hint: "標準報酬月額 26等級" },
    { label: "厚生年金保険料", val: 27_450, kind: "deduct" as const, hint: "標準報酬月額 22等級" },
    { label: "雇用保険料", val: 1_320, kind: "deduct" as const, hint: "0.6%" },
    { label: "所得税 (源泉)", val: 3_210, kind: "deduct" as const, hint: "甲欄 扶養1名" },
    { label: "住民税", val: 8_500, kind: "deduct" as const, hint: "前年確定額" },
  ];
  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <div className="text-xs text-ink-500">給与明細</div>
          <h1 className="text-2xl font-bold text-ink-900">2026年4月分 · 5/25 支給</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm"><Printer size={14} /> 印刷</Button>
          <Button size="sm"><Download size={14} /> PDF ダウンロード</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-5">
        {/* Detail */}
        <Card>
          <CardHeader>
            <CardTitle as="h2">支給・控除の内訳</CardTitle>
            <Badge tone="info"><Sparkles size={12} className="mr-1" /> 計算式を展開できます</Badge>
          </CardHeader>
          <CardBody>
            <div className="rounded-2xl border border-ink-200 divide-y divide-ink-100">
              {items.map((it) => (
                <details key={it.label} className="group">
                  <summary className="flex items-center justify-between gap-3 py-3 px-4 cursor-pointer hover:bg-ink-50 transition-colors">
                    <div className="flex items-center gap-2">
                      {it.kind === "earn" ? (
                        <ArrowUpRight size={14} className="text-success" />
                      ) : (
                        <ArrowDownRight size={14} className="text-danger" />
                      )}
                      <span className="text-sm text-ink-800">{it.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`tabular-nums font-semibold ${it.kind === "earn" ? "text-ink-900" : "text-danger"}`}>
                        {it.kind === "earn" ? "" : "−"}¥{it.val.toLocaleString()}
                      </span>
                      <ChevronDown size={14} className="text-ink-400 transition-transform group-open:rotate-180" />
                    </div>
                  </summary>
                  <div className="px-4 pb-3 -mt-1 text-xs text-ink-500">{it.hint}</div>
                </details>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <SumCard label="総支給額" value={latestPayslip.gross} tone="primary" />
              <SumCard label="控除合計" value={latestPayslip.deductions} tone="danger" sign="-" />
              <SumCard label="差引支給額" value={latestPayslip.net} tone="success" highlight />
            </div>
          </CardBody>
        </Card>

        {/* Side */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-primary-700 to-info text-white border-primary-800">
            <CardHeader>
              <CardTitle className="text-white/90">差引支給額</CardTitle>
              <Badge tone="info" className="bg-white/15 text-white ring-white/20">¥{latestPayslip.prevMonthDelta.toLocaleString()} 前月比</Badge>
            </CardHeader>
            <CardBody>
              <div className="text-4xl font-bold tabular-nums">¥{latestPayslip.net.toLocaleString()}</div>
              <div className="mt-1 text-xs opacity-80">5/25 (月) 振込予定</div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-white/10 p-2.5">
                  <div className="opacity-70">振込先</div>
                  <div className="font-semibold mt-0.5">福岡銀行 ****1234</div>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5">
                  <div className="opacity-70">勤務日数</div>
                  <div className="font-semibold mt-0.5">17 日 / 21 日</div>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle as="h2">計算が違うかも？</CardTitle>
            </CardHeader>
            <CardBody>
              <p className="text-xs text-ink-600 leading-relaxed">
                金額に疑問がある場合、テンプレに沿って人事に問い合わせができます。72時間以内に回答が届きます。
              </p>
              <Button size="sm" variant="secondary" className="mt-3">問い合わせを開始</Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle as="h2">セキュリティ</CardTitle>
              <Badge tone="success" dot>WebAuthn 解錠済</Badge>
            </CardHeader>
            <CardBody>
              <ul className="text-xs text-ink-600 space-y-2">
                <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-success" /> 給与情報は短期署名URL (15分) でのみDL可能</li>
                <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-success" /> 電子帳簿保存法準拠で10年保管</li>
                <li className="flex items-center gap-2"><ShieldCheck size={14} className="text-success" /> 取得操作は監査ログに記録されます</li>
              </ul>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SumCard({ label, value, tone, sign, highlight }: { label: string; value: number; tone: "primary" | "danger" | "success"; sign?: string; highlight?: boolean }) {
  const toneClass: Record<string, string> = {
    primary: "from-primary-50 to-white text-primary-800 border-primary-200",
    danger: "from-danger-soft to-white text-danger border-danger/20",
    success: "from-success-soft to-white text-success border-success/30",
  };
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${toneClass[tone]} border p-4 ${highlight ? "ring-2 ring-success/40 shadow-soft" : ""}`}>
      <div className="text-xs">{label}</div>
      <div className="mt-1 text-2xl font-bold tabular-nums">{sign ?? ""}¥{value.toLocaleString()}</div>
    </div>
  );
}
