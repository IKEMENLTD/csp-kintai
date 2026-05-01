import {
  LayoutDashboard,
  Clock,
  CalendarDays,
  Users,
  ReceiptJapaneseYen,
  ShieldCheck,
  Settings,
  HelpCircle,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "ダッシュボード", icon: LayoutDashboard, testid: "nav-home" },
  { href: "/punch", label: "打刻", icon: Clock, testid: "nav-punch" },
  { href: "/shifts", label: "シフト", icon: CalendarDays, testid: "nav-shifts" },
  { href: "/payslip", label: "給与明細", icon: ReceiptJapaneseYen, testid: "nav-payslip" },
  { href: "/admin", label: "管理画面", icon: Users, testid: "nav-admin" },
  { href: "/admin/security", label: "セキュリティ", icon: ShieldCheck, testid: "nav-security" },
] as const;

export const supportItems = [
  { href: "#", label: "ヘルプ / FAQ", icon: HelpCircle },
  { href: "/admin/settings", label: "設定", icon: Settings },
] as const;
