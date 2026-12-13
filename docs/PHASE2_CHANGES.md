# Phase 2 — Functional Reliability

## Implemented

### Error handling
- `app/error.tsx` — segment error UI with reset
- `app/global-error.tsx` — root layout failure UI
- `app/blog/error.tsx` — blog-specific recovery UI
- Consistent API JSON shape via `lib/api-response.ts` (`ok` / `error`)
- DB error code mapping without leaking internal details

### Blog access control & queries
- Centralized accessors in `lib/posts.ts`
- Only `published = true` posts are returned to the public
- Unsafe slug rejection (path traversal, empty, oversized)
- `maybeSingle()` instead of throwing on missing rows
- Graceful empty list on Supabase outage
- Null-safe `content` and `created_at` rendering on post page
- Shared `Post` / `PostListItem` types in `lib/types.ts`

### Duplicate submission prevention
- Server-side fingerprint dedupe (`lib/dedupe.ts`) for contact & consultation
  - Same payload within 2 minutes → idempotent success (`duplicate: true`), no second DB row
- Client-side guards: ignore submit while `loading` / `isSubmitting`
- Existing rate limits remain in place

### Admin CRUD reliability
- Auth failures (401) redirect to login
- Delete failures surface an error message
- Double-submit guard on post create
- Admin APIs use shared error helpers

## Residual limitations
- Dedupe + rate limit are in-memory (single instance)
- Full verification requires `npm install && npm run build` and live Supabase RLS
