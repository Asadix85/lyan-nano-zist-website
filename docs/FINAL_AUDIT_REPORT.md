# Production-Readiness Audit Report — Lyan Nano Zist Website

**Date:** 2026-12-13  
**Scope:** Security, reliability, performance, maintainability, verification  
**Principle:** Repair and harden — no visual redesign

---

## A. Issues Found (initial audit)

| Severity | Issue | Affected area |
|----------|--------|----------------|
| Critical | Admin auth only on client (`getSession` in useEffect) | `app/admin/*`, middleware |
| Critical | Form Google Script used `mode: 'no-cors'` (false success) | `ConsultationForm` |
| Critical | Direct client inserts to `messages` / `posts` without server checks | forms, admin |
| High | Client-only rate limit (localStorage) | `lib/security.ts` |
| High | Single Supabase client for browser + server | `lib/supabase.ts` |
| High | CSP included `unsafe-eval` | `next.config.ts` |
| Medium | `select('*')`, no pagination on blog | blog pages |
| Medium | Raw `<img>` for covers, weak sizes | blog, admin |
| Medium | `any` types on admin collections | admin pages |
| Medium | Duplicate `app/lib/i18n` dictionary | dead code |
| Medium | No error boundaries | app root |
| Low | Sitemap missing `/blog` | `public/sitemap.xml` |

---

## B. Fixes Implemented

### Phase 1 — Security
- Server API routes for consultation, contact, admin messages, admin posts
- JWT verification on every admin API (`getAuthFromRequest`)
- Browser/server Supabase client split
- Server validation + body size limit
- Server rate limit + honeypot handling
- Google Script called server-to-server with timeout and response check
- CSP: removed `unsafe-eval`
- `.env.example` + `docs/RLS_POLICIES.md`

### Phase 2 — Reliability
- Error boundaries (`error.tsx`, `global-error.tsx`, `blog/error.tsx`)
- Consistent API responses (`lib/api-response.ts`)
- Blog accessors (`lib/posts.ts`) with published-only filter
- Duplicate submission fingerprint (`lib/dedupe.ts`)
- Null-safe post content rendering
- Double-submit guards on forms and admin create

### Phase 3 — Performance
- `SafeImage` + `sizes` / aspect ratio for covers
- Blog pagination (9 per page, `?page=`)
- Dynamic import of homepage consultation form
- Expanded `remotePatterns`
- Sitemap includes `/blog`

### Phase 4 — Maintainability
- Shared domain types (`lib/types.ts`)
- Env helpers (`lib/env.ts`) + `assertServerEnv` on server client
- Removed dead `app/lib` duplicate dictionaries
- npm scripts: `typecheck`, `lint`, `smoke`, `check`
- Removed unused `@supabase/ssr` until cookie middleware is adopted
- Smoke tests for pure validation helpers

---

## C. Security Status

| Item | Status |
|------|--------|
| Form persistence confirmation | Fixed in code |
| Admin mutations require valid JWT | Fixed in code |
| Secret/service role not in client | Fixed in code |
| Server validation / rate limit | Fixed in code (in-memory, single instance) |
| RLS on Supabase tables | **Requires Dashboard** — see `docs/RLS_POLICIES.md` |
| Distributed rate limiting | **Requires Redis/Upstash** for multi-instance |
| Cookie-based middleware session gate | **Optional follow-up** (`@supabase/ssr`) |

---

## D. Performance Improvements

- Blog no longer loads unbounded post lists (paginated, limited columns)
- Form JS deferred on homepage via dynamic import
- Image `sizes` and optimized formats configured in Next config
- **No synthetic Lighthouse percentages claimed** — measure after local `npm run build`

---

## E. Tests Executed

| Command | Result |
|---------|--------|
| `node scripts/smoke-validation.mjs` | **Passed** (sanitize, email, phone, fingerprint) |
| `npm install` | Attempted in sandbox; **timed out / incomplete** — must be run on your machine |
| `npm run typecheck` | **Not executed** (dependencies incomplete in sandbox) |
| `npm run lint` | **Not executed** (same) |
| `npm run build` | **Not executed** (same) |
| Live Supabase / auth E2E | **Not executed** (no credentials) |

---

## F. Remaining Manual Tasks

1. On your machine from `lyan-website/`:
   ```bash
   npm install
   npm run smoke
   npm run typecheck
   npm run lint
   npm run build
   ```
2. Copy `.env.example` → `.env.local` and set real values.
3. Apply SQL in `docs/RLS_POLICIES.md` in Supabase SQL Editor.
4. Prefer `GOOGLE_SCRIPT_URL` (server-only) over public script URL.
5. Optionally add Upstash Redis rate limiting for production multi-instance.
6. Optionally migrate session to cookies with `@supabase/ssr` for middleware hard-gate of `/admin`.

---

## G. Deployment Recommendation

**Conditionally ready for production.**

Ready after you:
- complete `npm run build` successfully with real env vars,
- apply RLS policies,
- smoke-test login, admin message list, post CRUD, consultation and contact forms.

Not fully verified in this environment due to incomplete dependency install and lack of live Supabase credentials.
