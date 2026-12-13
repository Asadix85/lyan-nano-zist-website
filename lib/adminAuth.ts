import { createClient, type SupabaseClient } from '@supabase/supabase-js';

function db(): SupabaseClient {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        { auth: { persistSession: false } }
    );
}

export async function requireAdmin(req: Request): Promise<{ email: string; db: SupabaseClient } | null> {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anon) return null;

    const bearer = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim();
    if (bearer) {
        const c = createClient(url, anon, { auth: { persistSession: false } });
        const { data, error } = await c.auth.getUser(bearer);
        if (!error && data.user) return { email: data.user.email ?? '', db: db() };
    }

    try {
        const { createServerClient } = await import('@supabase/ssr');
        const { cookies } = await import('next/headers');
        const store = await cookies();
        const ssr = createServerClient(url, anon, {
            cookies: { getAll: () => store.getAll(), setAll: () => {} },
        });
        const { data } = await ssr.auth.getUser();
        if (data.user) return { email: data.user.email ?? '', db: db() };
    } catch {}

    return null;
}

export const unauthorized = () => Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });