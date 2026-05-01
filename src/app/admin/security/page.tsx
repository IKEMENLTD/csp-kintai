import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { sloHealth } from "@/lib/demoData";
import { ShieldCheck, KeyRound, Eye, AlarmClock, FileLock2 } from "lucide-react";

export default function SecurityPage() {
  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs text-ink-500">セキュリティ / SRE</div>
        <h1 className="text-2xl font-bold text-ink-900">SLO ヘルス & 統制ダッシュボード</h1>
      </div>

      <section className="grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle as="h2">SLO ヘルス</CardTitle>
            <Badge tone="success" dot>緑</Badge>
          </CardHeader>
          <CardBody className="space-y-3">
            {sloHealth.map((s) => (
              <div key={s.name} className="rounded-xl border border-ink-200 px-4 py-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-800 font-medium">{s.name}</span>
                  <span className="tabular-nums text-ink-900 font-semibold">
                    {s.value}{s.unit ?? "%"}
                  </span>
                </div>
                <div className="mt-2">
                  <Progress
                    value={s.unit === "ms" ? Math.min(100, (s.target - s.value) / s.target * 100 + 50) : Math.min(100, s.value)}
                    tone={s.ok ? "success" : "danger"}
                  />
                </div>
                <div className="mt-1 text-2xs text-ink-500">目標: {s.target}{s.unit ?? "%"} · Burn Rate 2%/1h 監視中</div>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">監査・統制</CardTitle>
            <Badge tone="primary"><ShieldCheck size={12} className="mr-1" /> Pマーク準拠</Badge>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3">
              <Item icon={<KeyRound size={14} />} title="マイナンバー復号" desc="本日 0件 / 直近30日 4件 (全件 fresh MFA + IP allowlist)"/>
              <Item icon={<Eye size={14} />} title="audit_logs 閲覧" desc="2件 / すべて admin · 監査ログ 自身も記録"/>
              <Item icon={<AlarmClock size={14} />} title="SoD 違反検知" desc="0 件 (maker_id != ANY(checker_ids) 制約有効)"/>
              <Item icon={<FileLock2 size={14} />} title="DLP エクスポート" desc="本日 1件 / 透かし入り / 取得者: hr-002"/>
            </ul>
          </CardBody>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>脆弱性 SLA</CardTitle>
          <Badge tone="success">期限内 100%</Badge>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <SLA tone="danger" label="Critical" days="7日以内" count={0} max={0} />
            <SLA tone="warning" label="High" days="30日以内" count={1} max={2} />
            <SLA tone="info" label="Medium" days="90日以内" count={4} max={5} />
            <SLA tone="neutral" label="Low" days="180日以内" count={12} max={20} />
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

function Item({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <li className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-ink-50">
      <div className="mt-0.5 h-7 w-7 grid place-items-center rounded-lg bg-primary-50 text-primary-700">{icon}</div>
      <div>
        <div className="text-sm font-medium text-ink-900">{title}</div>
        <div className="text-2xs text-ink-500 mt-0.5">{desc}</div>
      </div>
    </li>
  );
}

function SLA({ tone, label, days, count, max }: { tone: "danger" | "warning" | "info" | "neutral"; label: string; days: string; count: number; max: number }) {
  const map: Record<string, string> = {
    danger: "from-danger/15 to-white ring-danger/30 text-danger",
    warning: "from-warning/15 to-white ring-warning/30 text-warning",
    info: "from-info/15 to-white ring-info/30 text-info",
    neutral: "from-ink-100 to-white ring-ink-200 text-ink-700",
  };
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${map[tone]} ring-1 p-4`}>
      <div className="text-xs font-medium">{label}</div>
      <div className="mt-1 text-3xl font-bold tabular-nums text-ink-900">{count}<span className="text-sm font-medium text-ink-600"> / {max || "0"}</span></div>
      <div className="mt-1 text-2xs text-ink-600">{days} · 自動アラート</div>
    </div>
  );
}
