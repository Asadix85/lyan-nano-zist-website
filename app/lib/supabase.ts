/**
 * Backward-compatible export for existing client components.
 * Prefer `@/lib/supabase/client` (browser) or `@/lib/supabase/server` (server) in new code.
 */
export { createBrowserClient, supabase } from './supabase/client';
