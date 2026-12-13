# Phase 1 Security Hardening — Change Log

## Fixed in code

1. **Form submissions moved server-side**
   - `POST /api/consultation` and `POST /api/contact`
   - No more `mode: 'no-cors'` to Google Apps Script from the browser
   - Success is returned only when persistence is confirmed (Supabase and/or Script)
   - Honeypot handled on server
   - Body size limit (16 KB)
   - Server-side validation and sanitization

2. **Admin mutations go through authenticated API routes**
   - `GET/PATCH /api/admin/messages`
   - `GET/POST/PATCH/DELETE /api/admin/posts`
   - Every request verifies the Supabase JWT via `getUser(accessToken)`
   - Client no longer performs privileged DB writes directly

3. **Supabase client separation**
   - `lib/supabase/client.ts` — browser only
   - `lib/supabase/server.ts` — server / API routes
   - Service-role key support (optional, never public)

4. **Rate limiting (server)**
   - In-memory fixed window on public form endpoints
   - **Limitation:** not distributed; use Upstash Redis for multi-instance production

5. **CSP**
   - Removed `unsafe-eval` from `script-src`

6. **Blog queries**
   - Explicit column select, `published = true`, `revalidate = 60`, limit 50

## Requires manual action (Supabase Dashboard)

See `docs/RLS_POLICIES.md`. Without RLS, authenticated API checks still help but
anonymous clients with the publishable key could still read/write if policies are open.

## Environment

Copy `.env.example` → `.env.local` and fill values.
Prefer `GOOGLE_SCRIPT_URL` (server-only) over `NEXT_PUBLIC_GOOGLE_SCRIPT_URL`.
