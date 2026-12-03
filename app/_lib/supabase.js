import 'server-only';
import { createClient } from '@supabase/supabase-js';
const url = process.env.SUPABASE_URL?.trim();
const key = (process.env.SUPABASE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)?.trim();
export const remote = Boolean(url && key);
export function getSupabase() {
  if (!remote) throw new Error('Configure SUPABASE_URL and SUPABASE_KEY in .env.local.');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) } });
}
export function assertConfigured() {
  if (Boolean(url) !== Boolean(key)) throw new Error('Set both Supabase environment variables.');
}
