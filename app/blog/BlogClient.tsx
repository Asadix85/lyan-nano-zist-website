'use client';
import Link from 'next/link';
import { useDeferredValue, useMemo, useState } from 'react';
import { useI18n } from '../components/I18nProvider';
import SafeImage from '../components/SafeImage';
import Reveal from '../components/Reveal';
import Select from '../components/Select';
import type { PostListItem } from '@/lib/types';

type Props = { posts: PostListItem[]; page?: number; totalPages?: number };
type Sort = 'new' | 'old' | 'az';
type View = 'grid' | 'list';

const UI = {
  fa: { search: 'جستجو در مقالات…', sort: 'مرتب‌سازی', newest: 'جدیدترین', oldest: 'قدیمی‌ترین', az: 'الفبایی', results: 'مقاله', noResults: 'موردی مطابق جستجوی شما یافت نشد.', clear: 'پاک کردن جستجو', featured: 'مقاله ویژه', prev: 'قبلی', next: 'بعدی', grid: 'نمای شبکه‌ای', list: 'نمای فهرستی', page: 'صفحه', of: 'از' },
  en: { search: 'Search articles…', sort: 'Sort', newest: 'Newest', oldest: 'Oldest', az: 'A → Z', results: 'articles', noResults: 'No articles match your search.', clear: 'Clear search', featured: 'Featured', prev: 'Previous', next: 'Next', grid: 'Grid view', list: 'List view', page: 'Page', of: 'of' },
};
const norm = (s: string) => s.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/\u200c/g, ' ');

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
      <svg className={`w-4 h-4 rtl:scale-x-[-1] ${flip ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
  );
}

function Cover({ post, sizes, priority = false }: { post: PostListItem; sizes: string; priority?: boolean }) {
  return post.cover_image ? (
      <SafeImage src={post.cover_image} alt={post.title} fill priority={priority} className="object-cover transition-transform duration-700 group-hover:scale-105" sizes={sizes} />
  ) : (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-deep via-brand-dark to-brand-cyan/60">
        <svg className="w-14 h-14 text-brand-glow/50" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
          <polygon points="60,20 84,34 84,62 60,76 36,62 36,34" fill="rgba(23,227,212,.12)" />
          <path d="M60 76v18M60 94l-16 14M60 94l16 14M60 94v18" />
          <path d="M48 42c6-5 18 5 24 0M48 54c6-5 18 5 24 0" stroke="#ffcc66" strokeWidth={3} />
        </svg>
      </div>
  );
}

export default function BlogClient({ posts, page = 1, totalPages = 1 }: Props) {
  const { t, locale } = useI18n();
  const b = t.blog;
  const L = UI[locale === 'fa' ? 'fa' : 'en'];
  const dateLocale = locale === 'fa' ? 'fa-IR' : 'en-US';
  const fmt = (n: number) => new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(n);
  const date = (d?: string | null) => (d ? new Date(d).toLocaleDateString(dateLocale) : '');

  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [sort, setSort] = useState<Sort>('new');
  const [view, setView] = useState<View>('grid');

  const filtered = useMemo(() => {
    const q = norm(deferredQuery.trim());
    const list = q ? posts.filter((p) => norm(p.title).includes(q) || norm(p.excerpt || '').includes(q)) : [...posts];
    list.sort((a, z) => {
      if (sort === 'az') return a.title.localeCompare(z.title, locale === 'fa' ? 'fa' : 'en');
      const da = a.created_at ? +new Date(a.created_at) : 0;
      const dz = z.created_at ? +new Date(z.created_at) : 0;
      return sort === 'new' ? dz - da : da - dz;
    });
    return list;
  }, [posts, deferredQuery, sort, locale]);

  const showFeatured = page === 1 && !deferredQuery.trim() && sort === 'new' && view === 'grid' && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const rest = featured ? filtered.slice(1) : filtered;

  return (
      <section className="bg-white">
        <div className="sticky top-[72px] z-30 bg-brand-cream/90 backdrop-blur-xl border-b border-brand-dark/10 shadow-[0_8px_24px_-16px_rgba(1,42,42,0.25)]">
          <div className="container mx-auto px-6 py-3.5 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <svg className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L.search} aria-label={L.search}
                     className="w-full ps-10 pe-9 py-3 rounded-xl border-[1.5px] border-brand-dark/15 bg-white focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 outline-none text-sm font-semibold transition" />
              {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label={L.clear}
                          className="absolute end-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-brand-dark/10 hover:bg-brand-danger hover:text-white text-brand-muted flex items-center justify-center transition">
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
              )}
            </div>
            <Select value={sort} onChange={(v) => setSort(v as Sort)} ariaLabel={L.sort} className="w-40" buttonClassName="bg-white py-3"
                    options={[{ value: 'new', label: L.newest }, { value: 'old', label: L.oldest }, { value: 'az', label: L.az }]} />
            <div className="flex rounded-xl border-[1.5px] border-brand-dark/15 bg-white overflow-hidden" role="group" aria-label={L.grid + ' / ' + L.list}>
              <button type="button" onClick={() => setView('grid')} aria-pressed={view === 'grid'} aria-label={L.grid}
                      className={`p-3 transition ${view === 'grid' ? 'bg-brand-dark text-brand-gold' : 'text-brand-muted hover:bg-brand-soft'}`}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
              </button>
              <button type="button" onClick={() => setView('list')} aria-pressed={view === 'list'} aria-label={L.list}
                      className={`p-3 transition ${view === 'list' ? 'bg-brand-dark text-brand-gold' : 'text-brand-muted hover:bg-brand-soft'}`}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
            </div>
            <span className="ms-auto text-xs font-extrabold text-brand-muted whitespace-nowrap">{fmt(filtered.length)} {L.results}</span>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12 lg:py-16">
          {posts.length === 0 ? (
              <p className="text-center text-brand-muted font-medium py-16">{b.empty}</p>
          ) : filtered.length === 0 ? (
              <div className="text-center py-16">
                <svg className="w-16 h-16 mx-auto mb-5 text-brand-cyan/40" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="60,20 84,34 84,62 60,76 36,62 36,34" /><path d="M60 76v18M60 94l-16 14M60 94l16 14" /><path d="M46 46l28 20M74 46l-28 20" stroke="#d64545" />
                </svg>
                <p className="text-brand-muted font-bold mb-5">{L.noResults}</p>
                <button type="button" onClick={() => setQuery('')} className="bg-brand-cyan text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-brand-dark transition">{L.clear}</button>
              </div>
          ) : (
              <>
                {featured && (
                    <Reveal className="mb-10">
                      <Link href={`/blog/${featured.slug}`}
                            className="group grid lg:grid-cols-2 rounded-[2rem] overflow-hidden border border-brand-dark/10 bg-gradient-to-br from-brand-deep via-brand-dark to-[#004d4d] text-white card-lift shadow-xl">
                        <div className="relative min-h-[240px] lg:min-h-[320px] overflow-hidden">
                          <Cover post={featured} priority sizes="(max-width: 1024px) 100vw, 50vw" />
                          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-brand-deep/70 to-transparent" />
                          <span className="absolute top-4 start-4 bg-brand-gold text-brand-deep text-[10px] font-black px-3 py-1 rounded-full tracking-wide shadow-lg">{L.featured}</span>
                        </div>
                        <div className="p-8 lg:p-10 flex flex-col justify-center relative">
                          <div className="absolute -bottom-10 -end-10 w-40 h-40 rounded-full bg-brand-gold/10 blur-2xl" />
                          <div className="text-xs font-bold text-brand-glow mb-3">{date(featured.created_at)}</div>
                          <h2 className="text-2xl lg:text-3xl font-black leading-snug mb-4 group-hover:text-brand-gold transition-colors">{featured.title}</h2>
                          {featured.excerpt && <p className="text-white/65 text-sm font-medium leading-relaxed line-clamp-3 mb-6">{featured.excerpt}</p>}
                          <span className="inline-flex items-center gap-2 text-brand-gold font-extrabold text-sm mt-auto">
                      {b.readMore}
                            <svg className="w-4 h-4 rtl:scale-x-[-1] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                        </div>
                      </Link>
                    </Reveal>
                )}

                {view === 'grid' ? (
                    <Reveal>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {rest.map((post, i) => (
                            <Link key={post.id} href={`/blog/${post.slug}`}
                                  className="reveal-child group bg-white rounded-3xl border border-brand-dark/5 overflow-hidden shadow-sm card-lift flex flex-col"
                                  style={{ '--rd': `${(i % 6) * 90}ms` } as React.CSSProperties}>
                              <div className="w-full h-48 relative overflow-hidden bg-brand-deep">
                                <Cover post={post} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/60 via-transparent to-transparent" />
                                <span className="absolute bottom-3 start-3 bg-brand-deep/80 backdrop-blur-sm text-brand-glow text-[10px] font-bold px-2.5 py-1 rounded-full border border-brand-glow/25">{date(post.created_at)}</span>
                              </div>
                              <div className="p-6 flex flex-col flex-1">
                                <h2 className="text-lg font-bold text-brand-dark group-hover:text-brand-cyan transition-colors mb-3 line-clamp-2 leading-snug">{post.title}</h2>
                                {post.excerpt && <p className="text-sm text-brand-muted font-medium leading-relaxed line-clamp-3 mb-4 flex-1">{post.excerpt}</p>}
                                <span className="inline-flex items-center gap-2 text-brand-cyan font-bold text-sm mt-auto">
                          {b.readMore}
                                  <svg className="w-4 h-4 rtl:scale-x-[-1] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                              </div>
                            </Link>
                        ))}
                      </div>
                    </Reveal>
                ) : (
                    <Reveal>
                      <div className="flex flex-col gap-4 max-w-4xl mx-auto">
                        {rest.map((post, i) => (
                            <Link key={post.id} href={`/blog/${post.slug}`}
                                  className="reveal-child group flex gap-5 p-4 bg-white rounded-2xl border border-brand-dark/5 shadow-sm card-lift items-center"
                                  style={{ '--rd': `${(i % 8) * 70}ms` } as React.CSSProperties}>
                              <div className="relative w-32 sm:w-48 h-[88px] sm:h-28 rounded-xl overflow-hidden shrink-0 bg-brand-deep">
                                <Cover post={post} sizes="192px" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-bold text-brand-cyan mb-1.5">{date(post.created_at)}</div>
                                <h2 className="text-base sm:text-lg font-bold text-brand-dark group-hover:text-brand-cyan transition-colors line-clamp-2 leading-snug mb-1.5">{post.title}</h2>
                                {post.excerpt && <p className="hidden sm:block text-sm text-brand-muted font-medium line-clamp-2">{post.excerpt}</p>}
                              </div>
                              <svg className="w-5 h-5 text-brand-cyan shrink-0 rtl:scale-x-[-1] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
                            </Link>
                        ))}
                      </div>
                    </Reveal>
                )}

                {totalPages > 1 && (
                    <nav className="mt-14 flex items-center justify-center gap-3" aria-label="pagination">
                      {page > 1 ? (
                          <Link href={page - 1 === 1 ? '/blog' : `/blog?page=${page - 1}`}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-[1.5px] border-brand-dark/10 bg-white text-sm font-bold text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition">
                            <Chevron flip />{L.prev}
                          </Link>
                      ) : (
                          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-[1.5px] border-transparent text-sm font-bold text-brand-muted/40"><Chevron flip />{L.prev}</span>
                      )}
                      <span className="text-sm font-extrabold text-brand-muted px-3 py-2 bg-brand-soft rounded-xl">
                  {L.page} {fmt(page)} {L.of} {fmt(totalPages)}
                </span>
                      {page < totalPages ? (
                          <Link href={`/blog?page=${page + 1}`}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-[1.5px] border-brand-dark/10 bg-white text-sm font-bold text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition">
                            {L.next}<Chevron />
                          </Link>
                      ) : (
                          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-[1.5px] border-transparent text-sm font-bold text-brand-muted/40">{L.next}<Chevron /></span>
                      )}
                    </nav>
                )}
              </>
          )}
        </div>
      </section>
  );
}