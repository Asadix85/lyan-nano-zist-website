/**
 * Runtime environment helpers.
 * Call assertServerEnv() from API routes that require Supabase.
 */

export type PublicEnv = {
  supabaseUrl: string;
  supabaseAnonKey: string;
  siteUrl: string;
};

export function getPublicEnv(): PublicEnv {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    '';
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://lyannanozist.com';

  return { supabaseUrl, supabaseAnonKey, siteUrl };
}

/**
 * Throws if critical server env vars are missing.
 * Safe to call only on the server.
 */
export function assertServerEnv(): void {
  const { supabaseUrl, supabaseAnonKey } = getPublicEnv();
  const missing: string[] = [];
  if (!supabaseUrl) missing.push('NEXT_PUBLIC_SUPABASE_URL');
  if (!supabaseAnonKey) {
    missing.push(
      'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY'
    );
  }
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

export function hasGoogleScript(): boolean {
  return Boolean(
    process.env.GOOGLE_SCRIPT_URL || process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL
  );
}
