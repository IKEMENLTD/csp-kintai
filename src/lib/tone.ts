// Centralized tone token map (static class strings to keep Tailwind JIT happy).

export type Tone = "neutral" | "primary" | "success" | "warning" | "danger" | "info";

export const toneTokens: Record<
  Tone,
  {
    bg: string;
    soft: string;
    text: string;
    ring: string;
    iconBg: string;
    gradFrom: string;
  }
> = {
  neutral: { bg: "bg-ink-100", soft: "bg-ink-100", text: "text-ink-700", ring: "ring-ink-200", iconBg: "bg-ink-50 text-ink-600", gradFrom: "from-ink-200/40 to-ink-200/0" },
  primary: { bg: "bg-primary-100", soft: "bg-primary-50", text: "text-primary-700", ring: "ring-primary-200", iconBg: "bg-primary-50 text-primary-700", gradFrom: "from-primary-500/10 to-primary-500/0" },
  success: { bg: "bg-success", soft: "bg-success-soft", text: "text-success", ring: "ring-success/20", iconBg: "bg-success-soft text-success", gradFrom: "from-success/15 to-success/0" },
  warning: { bg: "bg-warning", soft: "bg-warning-soft", text: "text-warning", ring: "ring-warning/30", iconBg: "bg-warning-soft text-warning", gradFrom: "from-warning/15 to-warning/0" },
  danger: { bg: "bg-danger", soft: "bg-danger-soft", text: "text-danger", ring: "ring-danger/20", iconBg: "bg-danger-soft text-danger", gradFrom: "from-danger/15 to-danger/0" },
  info: { bg: "bg-info", soft: "bg-info-soft", text: "text-info", ring: "ring-info/20", iconBg: "bg-info-soft text-info", gradFrom: "from-info/15 to-info/0" },
};

// CSV M06 business_units.type enum
export type BusinessUnitCode = "callcenter" | "ec" | "realestate" | "foodservice";

export const unitLabel: Record<BusinessUnitCode, string> = {
  callcenter: "コールセンター",
  ec: "通販",
  realestate: "賃貸",
  foodservice: "THE PARK",
};

export const unitDotByCode: Record<BusinessUnitCode, string> = {
  callcenter: "bg-primary-500",
  ec: "bg-info",
  realestate: "bg-warning",
  foodservice: "bg-success",
};

// Backward-compat: dot color keyed by display label.
export const unitDot: Record<string, string> = {
  "コールセンター": unitDotByCode.callcenter,
  "通販": unitDotByCode.ec,
  "賃貸": unitDotByCode.realestate,
  "THE PARK": unitDotByCode.foodservice,
  "その他": "bg-ink-400",
};
