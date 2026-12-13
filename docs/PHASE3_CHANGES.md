# Phase 3 — Performance

## Implemented

### Images
- `app/components/SafeImage.tsx` — next/image for local + allowed remotes; lazy `<img>` fallback for arbitrary cover URLs
- Blog list cards and post detail covers use SafeImage with explicit `sizes` and aspect ratio (less CLS)
- Header/Footer/home logos: explicit `sizes` attributes
- `next.config.ts` remotePatterns expanded: `**.supabase.co`, Unsplash, Google user content
- Admin cover preview remains plain `<img>` (arbitrary user URL) with `loading="lazy"`

### Queries & pagination
- `listPublishedPostsPaginated` with `count: 'exact'` and `.range()`
- Blog page: `?page=` server pagination, 9 posts per page
- Pagination UI in `BlogClient` (prev/next)

### Bundle / client JS
- Homepage `ConsultationForm` loaded via `next/dynamic` (`ssr: false`) so the form chunk is not in the initial bundle
- Reveal already respects `prefers-reduced-motion` (unchanged, verified)

### Caching
- Blog pages keep `revalidate = 60`
- Static sitemap includes `/blog`

## Not changed (by design)
- Marketing pages (`about`, `products`, `services`, home) remain client components because they depend on `useI18n` — splitting would require a larger i18n architecture change
- Visual design and layout preserved

## Residual
- Full Lighthouse / bundle analysis needs a successful local `npm run build`
- Dynamic sitemap for individual post URLs can be added later via `app/sitemap.ts`
