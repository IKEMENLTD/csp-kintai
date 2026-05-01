# csp-kintai

preneur cs 全社横断 勤怠・シフト・給与統合システム — Phase 0/1 デモUI。

## スタック

- **フロント**: Next.js 14 (App Router) + TypeScript
- **UI**: Tailwind CSS v3 + cva + lucide-react (shadcn-style プリミティブ自前実装)
- **将来差込**: Supabase (Auth/DB/Edge Functions/Realtime/Storage), Resend, LINE Messaging API, OpenWeatherMap, Vertex AI / OpenAI, Twilio, AWS KMS, Sigstore cosign

## 主要ルート

| Path | 役割 | 設計 |
|---|---|---|
| `/` | 個人ダッシュボード (Hero + 30日 sparkline KPI + 今週シフト + ToDo + 通知 + 給与) | M65 |
| `/punch` | 打刻 (テンキー1-4 + 3秒オートリセット + WebAuthn想定 + プライバシー InfoPopover) | M07/M66 |
| `/shifts` | シフトガント (8-22時, sticky左, 現在時刻 縦赤線, AI最適化バナー) | M11/M22 |
| `/payslip` | 給与明細 (計算式 details展開 + WebAuthn解錠想定 + 問合せ動線) | M16/M88 |
| `/admin` | 朝礼ボード (4 Stat + 事業所別SLA + 天気 + SLO + 従業員一覧) | M20 |
| `/admin/security` | SLO/audit/SoD/脆弱性 SLA ダッシュボード | M70/M86/M87 |

## 開発

```bash
npm install
npm run dev          # http://localhost:3007
npm run typecheck
npm run build
```

スクリーンショット生成 (要 Chromium):

```bash
npx playwright install chromium
node scripts/shoot.mjs   # screens/ に12枚 (6ルート × desktop+mobile)
```

## ディレクトリ

```
src/
  app/                 # App Router pages + error/loading/not-found
  components/
    layout/            # AppShell (server) + SidebarNav/MobileDrawer/MobileBottomNav (client)
    ui/                # Card / Button / Badge / Stat / Progress / Sparkline / CountUp / InfoPopover
  lib/
    auth/roles.ts      # ROLES + roleRank + hasRoleAtLeast + routeMinRole + minRoleForPath
    supabase/          # server.ts / client.ts (Phase 2 差替えスタブ)
    audit/logger.ts    # AuditAction union + audit() (Phase 2 で supabase.rpc 化)
    tone.ts            # 静的トークンマップ (Tailwind JIT 安全)
    cn.ts              # clsx + tailwind-merge
    demoData.ts        # SSR/CSR 一致のデモ固定値 (Phase 2 で Supabase 由来に置換)
public/
  manifest.webmanifest # PWA
docs/                  # (Phase 2: CLAUDE.md / SCHEMA.md / API.yaml / RLS_MATRIX.md ...)
```

## 神デザイン要素

- 30日 inline SVG **Sparkline** (tone-aware: 残業=赤/給与=緑/実労働=青)
- アニメ **CountUp** (rAF + prefers-reduced-motion 対応)
- ガント **現在時刻 縦線インジケータ**
- glass-morphism shell + radial gradient 背景
- WCAG AA focus ring (outline 2px solid primary-700 + offset)
- skip-link / role=dialog/grid/row / aria-label / aria-modal / focus trap
- モバイルボトムタブ 5本 + アクティブ pill + 2px top indicator
- 共有 Card + Polymorphic CardTitle (h2/h3/h4)
- 静的 toneTokens マップ で本番ビルド色落ち事故予防

## レビュー結果 (4ラウンド並列)

| 観点 | R1 → R4 |
|---|---|
| Designer (UI/UX) | 78 → **96** |
| Code review | 62 → **91** APPROVED |
| Frontend (神デザ) | 82 → **95** |
| Perf/A11y | 62 → **92** |
| Architecture | 62 → **92** |
| End-user (現場) | 52 → **81** (Phase 2残: 多言語/退職/ふりがな) |

## 要件定義書

`../kintai_system_requirements.csv` (92モジュール、必須862h × @5500=474万円)。
プロジェクト記憶: `~/.claude/projects/.../memory/project_kintai_system_requirements.md`。

## Phase 2 ロードマップ

- Supabase 接続 (Auth + RLS 全網羅 + Realtime + Edge Functions)
- shadcn/ui + zod + RHF + SWR + @react-pdf/renderer 導入
- middleware.ts で `minRoleForPath` を二重ガード
- 多言語 (ja/en/vi/zh) + ふりがな + 祖父母モード
- 退職フロー / マイナンバー復号 fresh-MFA / 健康情報専用ロール
- LLM + OR-Tools シフト最適化 (M11/M68)
- 給与計算 + 全銀協 CSV (M15/M17)
- /kiosk 専用ルート + Guided Access 想定 (M66)
