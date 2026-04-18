import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const anon = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anon) {
  console.warn('[stillpoint] Missing PUBLIC_SUPABASE_URL or PUBLIC_SUPABASE_ANON_KEY');
}

export const supabase = createClient(url ?? '', anon ?? '', {
  auth: { persistSession: false },
});

export type WaitlistRow = {
  id: string;
  email: string;
  created_at: string;
  user_agent: string | null;
  referrer: string | null;
  confirmed: boolean;
};
