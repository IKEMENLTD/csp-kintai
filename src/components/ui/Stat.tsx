import * as React from "react";
import { cn } from "@/lib/cn";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { toneTokens, type Tone } from "@/lib/tone";
import { Sparkline } from "./Sparkline";

export function Stat({
  label,
  value,
  unit,
  delta,
  deltaSuffix,
  hint,
  icon,
  tone = "primary",
  trend,
  trendIntent = "neutral",
  className,
}: {
  label: string;
  value: React.ReactNode;
  unit?: string;
  delta?: number;
  deltaSuffix?: string;
  hint?: string;
  icon?: React.ReactNode;
  tone?: Tone;
  trend?: number[];
  /** "good"=rising-up is positive, "bad"=rising-up is warning, "neutral"=tone color */
  trendIntent?: "good" | "bad" | "neutral";
  className?: string;
}) {
  const t = toneTokens[tone];
  // Determine sparkline color
  const trendRising = trend && trend.length > 1 && trend[trend.length - 1] > trend[0];
  let sparkClass = t.text;
  if (trendIntent === "bad" && trendRising) sparkClass = toneTokens.danger.text;
  if (trendIntent === "good" && trendRising) sparkClass = toneTokens.success.text;
  const showDelta = typeof delta === "number" && Number.isFinite(delta);
  const suffix = deltaSuffix ?? "%";
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-ink-200 bg-white p-5", className)}>
      <div className={cn("absolute -top-12 -right-10 h-32 w-32 rounded-full bg-gradient-to-br blur-2xl opacity-70", t.gradFrom)} aria-hidden="true" />
      <div className="flex items-center gap-3">
        <div className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 ring-ink-200", t.iconBg)} aria-hidden="true">
          {icon}
        </div>
        <div className="text-xs font-medium text-ink-600 tracking-wide">{label}</div>
      </div>
      <div className="mt-3 flex items-end gap-3">
        <div className="text-3xl font-semibold tabular-nums text-ink-900">{value}</div>
        {unit && <div className="text-sm text-ink-600 mb-1">{unit}</div>}
        {trend && trend.length > 1 && (
          <div className={cn("ml-auto", sparkClass)}>
            <Sparkline data={trend} ariaLabel={`${label} の推移`} stroke="currentColor" fill="currentColor" />
          </div>
        )}
      </div>
      <div className="mt-1 flex items-center gap-2 text-xs text-ink-600">
        {showDelta && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium",
              delta! >= 0 ? "bg-success-soft text-success" : "bg-danger-soft text-danger"
            )}
          >
            {delta! >= 0 ? <ArrowUpRight size={12} aria-hidden="true" /> : <ArrowDownRight size={12} aria-hidden="true" />}
            {Math.abs(delta!).toFixed(1)}{suffix}
          </span>
        )}
        {hint && <span>{hint}</span>}
      </div>
    </div>
  );
}
