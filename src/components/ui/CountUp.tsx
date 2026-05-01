"use client";
import * as React from "react";

export function CountUp({
  value,
  duration = 700,
  format = (n) => n.toLocaleString(),
  className,
}: {
  value: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const [n, setN] = React.useState(value);
  const startRef = React.useRef<number | null>(null);
  const fromRef = React.useRef(value);
  const reduceMotion = React.useRef(false);

  React.useEffect(() => {
    reduceMotion.current = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  }, []);

  React.useEffect(() => {
    if (reduceMotion.current) { setN(value); return; }
    fromRef.current = n;
    startRef.current = null;
    let raf = 0;
    const step = (t: number) => {
      if (startRef.current === null) startRef.current = t;
      const p = Math.min(1, (t - startRef.current) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = fromRef.current + (value - fromRef.current) * eased;
      setN(cur);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return <span className={className} suppressHydrationWarning>{format(n)}</span>;
}
