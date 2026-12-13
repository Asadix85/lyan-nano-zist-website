/**
 * Browser Supabase client (anon / publishable key only).
 * Use only in Client Components or event handlers.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseAnonKey, getSupabaseUrl } from './env';

let browserClient: SupabaseClient | null = null;

export function createBrowserClient(): SupabaseClient {
  if (typeof window === 'undefined') {
    // Should not be called on the server; return a non-persisting client as a safe fallback
    return createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  if (browserClient) return browserClient;
  browserClient = createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
  return browserClient;
}

/**
 * Lazy proxy for legacy `import { supabase } from '@/lib/supabase'`.
 * Avoids creating a client at module evaluation time on the server.
 */
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    const client = createBrowserClient();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});
