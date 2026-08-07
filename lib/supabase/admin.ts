import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Server-only client using the service role key.
// Bypasses RLS (used for trusted server-side storage operations only).
export function createAdminClient(): SupabaseClient {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}