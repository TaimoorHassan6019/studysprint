// The ONLY place that reads the Supabase keys. "server-only" makes the build
// fail if a client component ever imports this file, so the secret key can't
// end up in the browser.
import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const REQUIRED_ENV = ["SUPABASE_URL", "SUPABASE_SECRET_KEY"] as const;

/** Names of the required environment variables that are missing or empty. */
export function missingEnvVars(): string[] {
  return REQUIRED_ENV.filter((name) => !process.env[name]?.trim());
}

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;
  const missing = missingEnvVars();
  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}`);
  }
  client = createClient(process.env.SUPABASE_URL!.trim(), process.env.SUPABASE_SECRET_KEY!.trim(), {
    // Server-to-database only: no user sessions to store or refresh.
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
