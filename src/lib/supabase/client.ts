// Supabase browser client stub. Wire @supabase/supabase-js + @supabase/ssr in Phase 2.
// Keeping the surface stable lets pages import from here without rewrites later.

export type SupabaseClientStub = {
  ready: false;
  reason: "not-yet-implemented";
};

export function getSupabaseBrowserClient(): SupabaseClientStub {
  return { ready: false, reason: "not-yet-implemented" };
}
