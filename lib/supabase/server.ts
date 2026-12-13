/**
 * Server-side Supabase clients.
 * - createServerAnonClient: uses publishable key (respects RLS)
 * - createAuthenticatedClient: attaches a user JWT so RLS sees auth.uid()
 * - createServiceClient: service-role (bypasses RLS) — use only when required and never in browser
 */
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import {
  getSupabaseAnonKey,
  getSupabaseServiceRoleKey,
  getSupabaseUrl,
} from './env';
import { assertServerEnv } from '@/lib/env';

export function createServerAnonClient(): SupabaseClient {
  assertServerEnv();
  return createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Client scoped to a specific user JWT (from Authorization header).
 * RLS policies that use auth.uid() will evaluate correctly.
 */
export function createAuthenticatedClient(accessToken: string): SupabaseClient {
  return createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Service-role client. Only available when SUPABASE_SERVICE_ROLE_KEY is set.
 * Never import this into client components.
 */
export function createServiceClient(): SupabaseClient | null {
  const key = getSupabaseServiceRoleKey();
  if (!key) return null;
  return createClient(getSupabaseUrl(), key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Extract Bearer token from Request and return verified user + client.
 * Returns null if missing/invalid token.
 */
export async function getAuthFromRequest(
  request: Request
): Promise<{ user: User; client: SupabaseClient; accessToken: string } | null> {
  const header = request.headers.get('authorization') || request.headers.get('Authorization');
  if (!header?.startsWith('Bearer ')) return null;

  const accessToken = header.slice(7).trim();
  if (!accessToken || accessToken.length < 20) return null;

  const client = createAuthenticatedClient(accessToken);
  const {
    data: { user },
    error,
  } = await client.auth.getUser(accessToken);

  if (error || !user) return null;
  return { user, client, accessToken };
}
