'use client';

import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import SafeImage from '../components/SafeImage';
import type { PostListItem } from '@/lib/types';

type Props = {
  posts: PostListItem[];
  page?: number;
  totalPages?: number;
};

export default function BlogClient({ posts, page = 1, totalPages = 1 }: Props) {
  const { t, locale } = useI18n();
  const b = t.blog;

  const dateLocale = locale === 'fa' ? 'fa-IR' : locale === 'nl' ? 'nl-NL' : 'en-US';

  return (
    <div className="flex flex-col overflow-hidden">
      <section className="relative bg-brand-dark bg-dark-scientific text-white py-20 lg:py-24">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-block text-brand-gold font-bold text-sm tracking-widest uppercase mb-4">
            {b.eyebrow}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-5">{b.title}</h1>
          <p className="text-white/70 text-lg font-medium leading-relaxed">{b.intro}</p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container mx-auto px-6">
          {posts.length === 0 ? (
            <p className="text-center text-brand-muted font-medium py-16">{b.empty}</p>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group bg-white rounded-3xl border border-brand-dark/5 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                  >
                    <div className="w-full h-48 bg-brand-dark/5 relative overflow-hidden">
                      {post.cover_image ? (
                        <SafeImage
                          src={post.cover_image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-brand-cyan/40">
                          <svg
                            className="w-12 h-12"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="text-xs font-bold text-brand-cyan mb-2">
                        {post.created_at
                          ? new Date(post.created_at).toLocaleDateString(dateLocale)
                          : ''}
                      </div>
                      <h2 className="text-lg font-bold text-brand-dark group-hover:text-brand-cyan transition-colors mb-3 line-clamp-2 leading-snug">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-sm text-brand-muted font-medium leading-relaxed line-clamp-3 mb-4 flex-1">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="inline-flex items-center gap-2 text-brand-cyan font-bold text-sm mt-auto">
                        {b.readMore}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  className="mt-12 flex items-center justify-center gap-3"
                  aria-label="pagination"
                >
                  {page > 1 ? (
                    <Link
                      href={page - 1 === 1 ? '/blog' : `/blog?page=${page - 1}`}
                      className="px-4 py-2 rounded-xl border border-brand-dark/10 text-sm font-bold text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition"
                    >
                      ← قبلی
                    </Link>
                  ) : (
                    <span className="px-4 py-2 rounded-xl border border-transparent text-sm font-bold text-brand-muted/40">
                      ← قبلی
                    </span>
                  )}

                  <span className="text-sm font-bold text-brand-muted px-2">
                    {page} / {totalPages}
                  </span>

                  {page < totalPages ? (
                    <Link
                      href={`/blog?page=${page + 1}`}
                      className="px-4 py-2 rounded-xl border border-brand-dark/10 text-sm font-bold text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition"
                    >
                      بعدی →
                    </Link>
                  ) : (
                    <span className="px-4 py-2 rounded-xl border border-transparent text-sm font-bold text-brand-muted/40">
                      بعدی →
                    </span>
                  )}
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
