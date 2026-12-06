import { createClient } from "@supabase/supabase-js";

// Server-only Supabase client. Never import this from a client component.
//
// Prefer the project's secret key (Supabase dashboard -> Project Settings -> API Keys -> Secret
// keys), kept in SUPABASE_SECRET_KEY without a NEXT_PUBLIC_ prefix so it never reaches the
// browser. Once every environment has it, the public key's insert permission on
// admission_requests can be removed, so the website's API becomes the only way to add a lead.
// Until then it falls back to the publishable key.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);
