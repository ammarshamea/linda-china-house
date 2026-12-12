// Supabase connection settings. Set them in .env.local (local) and in the Vercel project settings.
// Without settings, the site uses the cloud project "linda-china-house". Both values are public by design
// (they reach every visitor's browser); data is protected by row level security in the database.
const CLOUD_URL = "https://jogtzylklnobdiwykopq.supabase.co";
const CLOUD_KEY = "sb_publishable_mQGiaEXdKN0W-lRsRKxBPA_D4OUZl2S";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || CLOUD_URL;
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || CLOUD_KEY;


export function assertSupabaseEnv() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error(
      "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (see README).",
    );
  }
}
