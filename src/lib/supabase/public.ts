import "server-only";
import { createClient } from "@supabase/supabase-js";
import { assertSupabaseEnv, SUPABASE_KEY, SUPABASE_URL } from "./env";

/** Read-only client without a user session, for cached public pages. */
export function publicClient() {
  assertSupabaseEnv();
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    // The "use cache" functions in lib/db.ts own the caching (tag "store"). Skipping the separate
    // fetch cache means a dashboard save is never answered with an older copy of the rows.
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
}
