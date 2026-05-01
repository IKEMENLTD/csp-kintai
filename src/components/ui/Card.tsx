import * as React from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-ink-200/70 bg-white shadow-card",
        "transition-shadow duration-200 hover:shadow-elevated",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5 sm:p-6 flex items-center justify-between gap-3", className)} {...props} />;
}
type HeadingTag = "h2" | "h3" | "h4";
export function CardTitle({ as: Tag = "h2", className, ...props }: React.HTMLAttributes<HTMLHeadingElement> & { as?: HeadingTag }) {
  return <Tag className={cn("text-sm font-semibold text-ink-700 tracking-wide", className)} {...props} />;
}
export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 pb-5 sm:px-6 sm:pb-6", className)} {...props} />;
}
