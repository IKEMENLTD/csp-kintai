import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Stat } from "@/components/ui/Stat";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { adminToday, employees } from "@/lib/demoData";
import { unitDot } from "@/lib/tone";
import {
  CheckCircle2, Users, AlertTriangle, Bus, Cloud, Activity, AlarmClock, Filter, Download,
  ChevronRight
} from "lucide-react";

export default function AdminPage() {
  return (
    <div className="space-y-5">
      {/* Title */}
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <div className="text-xs text-ink-500">管理画面 / 当日サマリー</div>
          <h1 className="text-2xl font-bold text-ink-900">2026年5月2日 (金) · 朝礼ボード</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm"><Filter size={14} />事業所</Button>
          <Button size="sm"><Download size={14} /> 朝礼PDF</Button>
        </div>
      </div>

      {/* Stat row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="本日の予定" value={adminToday.totalScheduled} unit="名" icon={<Users size={16} />} tone="primary" hint="5事業所合算" />
        <Stat label="出勤済" value={adminToday.clockedIn} unit="名" icon={<CheckCircle2 size={16} />} tone="success" delta={+2} hint="前週比" />
        <Stat label="未出勤" value={adminToday.notClockedIn} unit="名" icon={<AlarmClock size={16} />} tone="warning" hint="9:00 時点" />
        <Stat label="長時間労働アラート" value={adminToday.alertOvertime45h} unit="件" icon={<AlertTriangle size={16} />} tone="danger" hint="月45h超 見込" />
      </section>

      {/* By unit + Weather/SLO */}
      <section className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle as="h2">事業所別の状況</CardTitle>
            <Badge tone="primary">SLA 平均 99.3%</Badge>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-2xs text-ink-500">
                    <th className="text-left font-medium py-2">事業所</th>
                    <th className="text-right font-medium py-2">予定</th>
                    <th className="text-right font-medium py-2">出勤済</th>
                    <th className="text-right font-medium py-2">出勤率</th>
                    <th className="text-right font-medium py-2">SLA</th>
                    <th className="text-right font-medium py-2">対応</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {adminToday.byUnit.map((u) => {
                    const rate = Math.round((u.clockedIn / u.scheduled) * 100);
                    return (
                      <tr key={u.unit} className="hover:bg-ink-50">
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${unitDot[u.unit as keyof typeof unitDot] ?? unitDot["その他"]}`} />
                            <span className="font-medium text-ink-900">{u.unit}</span>
                          </div>
                        </td>
                        <td className="py-3 text-right tabular-nums text-ink-700">{u.scheduled}</td>
                        <td className="py-3 text-right tabular-nums text-ink-900">{u.clockedIn}</td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <span className="tabular-nums text-ink-700 w-9 text-right">{rate}%</span>
                            <div className="w-24 h-1.5 rounded-full bg-ink-100 overflow-hidden">
                              <div className={`h-full ${rate > 90 ? "bg-success" : rate > 70 ? "bg-primary-500" : "bg-warning"}`} style={{ width: `${rate}%` }} />
                            </div>
                          </div>
                        </td>
                        <td className="py-3 text-right tabular-nums text-ink-900">{u.sla.toFixed(1)}%</td>
                        <td className="py-3 text-right">
                          <button className="text-xs text-primary-700 hover:underline inline-flex items-center gap-1">
                            詳細 <ChevronRight size={12} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">外部条件</CardTitle>
            <Badge tone="info"><Cloud size={12} className="mr-1" /> 天気</Badge>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="rounded-xl bg-gradient-to-br from-info/15 to-primary-50 p-4">
              <div className="text-xs text-ink-500">福津 / 福岡</div>
              <div className="text-2xl font-bold mt-1">22°C 晴れ</div>
              <div className="text-2xs text-ink-500 mt-1">送迎条件: 良好 / 海況: 微風 1.2m</div>
            </div>
            <div>
              <div className="text-xs text-ink-500 mb-2">送迎便</div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-ink-100 grid place-items-center"><Bus size={16} className="text-ink-700" /></div>
                <div>
                  <div className="text-sm font-medium">本日 {adminToday.shuttleTripsToday} 便運行</div>
                  <div className="text-2xs text-ink-500">マイクロバス 2台 / 重複なし</div>
                </div>
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-500 mb-2">SLO ヘルス</div>
              <Progress label="打刻成功率 (30日)" value={99.94} max={100} tone="success" />
              <div className="h-2" />
              <Progress label="API p95 / 500ms目標" value={62} tone="primary" />
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Employee list */}
      <Card>
        <CardHeader>
          <CardTitle>従業員 一覧</CardTitle>
          <Badge tone="primary">{employees.length} 名 表示</Badge>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" aria-describedby="emp-cap">
              <caption id="emp-cap" className="sr-only">従業員一覧 — 氏名・社員コード・事業所・役割・状態</caption>
              <thead className="text-2xs text-ink-600">
                <tr className="border-b border-ink-200">
                  <th scope="col" className="text-left font-medium py-2">氏名</th>
                  <th scope="col" className="text-left font-medium py-2 hidden sm:table-cell">社員コード</th>
                  <th scope="col" className="text-left font-medium py-2">事業所</th>
                  <th scope="col" className="text-left font-medium py-2 hidden md:table-cell">役割</th>
                  <th scope="col" className="text-left font-medium py-2">状態</th>
                  <th scope="col" className="text-right font-medium py-2">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {employees.map((e) => (
                  <tr key={e.id} className="hover:bg-ink-50">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-500 to-info grid place-items-center text-white text-2xs font-semibold">
                          {e.name.split(" ").map((p) => p[0]).join("")}
                        </div>
                        <div>
                          <div className="font-medium text-ink-900">{e.name}</div>
                          <div className="text-2xs text-ink-500">{e.kana}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 hidden sm:table-cell text-ink-700 tabular-nums">{e.code}</td>
                    <td className="py-3 text-ink-700">{e.unit}</td>
                    <td className="py-3 hidden md:table-cell text-ink-700">{e.role}</td>
                    <td className="py-3">
                      <Badge
                        tone={
                          e.status === "出勤中" ? "success" :
                          e.status === "休憩中" ? "info" :
                          e.status === "未出勤" ? "warning" : "neutral"
                        }
                        dot
                      >
                        {e.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      <button aria-label={`${e.name}の詳細を開く`} className="text-xs text-primary-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 rounded">詳細</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
