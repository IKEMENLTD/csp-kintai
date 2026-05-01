// audit logger stub. Today: console only. Tomorrow: insert into public.audit_logs via Supabase RPC.

export type AuditAction =
  | "auth.login" | "auth.logout" | "auth.mfa.enroll" | "auth.mfa.fail"
  | "punch.clock_in" | "punch.clock_out" | "punch.break_start" | "punch.break_end" | "punch.correction"
  | "shift.create" | "shift.update" | "shift.swap.request" | "shift.swap.approve"
  | "payroll.calculate" | "payroll.lock" | "payroll.export.csv" | "payroll.export.pdf"
  | "my_number.decrypt" | "audit.view"
  | "data.export" | "data.import"
  | "config.change";

export type AuditEntry = {
  action: AuditAction;
  actorId?: string;
  targetTable?: string;
  targetId?: string;
  reason?: string;
  ip?: string;
  ua?: string;
  at?: string;
  meta?: Record<string, unknown>;
};

export async function audit(entry: AuditEntry): Promise<void> {
  const payload = { ...entry, at: entry.at ?? new Date().toISOString() };
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[audit]", payload);
  }
  // Phase 2: await supabase.rpc("audit_log", payload)
}
