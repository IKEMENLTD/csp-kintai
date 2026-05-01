// Supabase server client stub. Use cookies() + service role on Edge Functions in Phase 2.

export type SupabaseServerStub = {
  ready: false;
  reason: "not-yet-implemented";
};

export async function getSupabaseServerClient(): Promise<SupabaseServerStub> {
  return { ready: false, reason: "not-yet-implemented" };
}
