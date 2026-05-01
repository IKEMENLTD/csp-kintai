// audit logger stub — Phase 1 scope only.
// Tomorrow: insert into public.audit_logs via Supabase RPC. Today: dev console.

export type AuditAction =
  | "auth.login" | "auth.logout" | "auth.mfa.enroll" | "auth.mfa.fail"
  | "punch.clock_in" | "punch.clock_out" | "punch.break_start" | "punch.break_end"
  | "shift.preference.submit" | "shift.swap.request"
  | "data.export";

export type AuditEntry = {
  action: AuditAction;
  actorId?: string;
  reason?: string;
  meta?: Record<string, unknown>;
  at?: string;
};

export async function audit(entry: AuditEntry): Promise<void> {
  const payload = { ...entry, at: entry.at ?? new Date().toISOString() };
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[audit]", payload);
  }
  // Phase 2: await supabase.rpc("audit_log", payload)
}
