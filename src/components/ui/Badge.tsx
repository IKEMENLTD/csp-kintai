import * as React from "react";
import { cn } from "@/lib/cn";
import { toneTokens, type Tone } from "@/lib/tone";

export function Badge({
  tone = "neutral",
  className,
  children,
  dot = false,
  ...rest
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  dot?: boolean;
} & React.HTMLAttributes<HTMLSpanElement>) {
  const t = toneTokens[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        t.soft,
        t.text,
        t.ring,
        className
      )}
      {...rest}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}
