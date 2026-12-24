import type { Metadata } from 'next';
import { Suspense } from 'react';
import BlogClient from './BlogClient';
import BlogHero from './BlogHero';
import { getBlogPage } from '@/lib/blogData';

export const metadata: Metadata = {
  title: 'مقالات و دانش‌نامه زیست‌فناوری',
  description: 'مقالات تخصصی لیان نانو زیست درباره باکتریوفاژها، تشخیص سریع آلودگی‌های غذایی و لبنی، ایمنی مواد غذایی و زیست‌فناوری.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'مقالات و دانش‌نامه زیست‌فناوری | لیان نانو زیست',
    description: 'دانش و تازه‌های تخصصی درباره باکتریوفاژ، تشخیص میکروبی و ایمنی صنایع غذایی.',
    url: '/blog',
    type: 'website',
  },
};
export const revalidate = 300;

type Props = { searchParams: Promise<{ page?: string }> };

function ListSkeleton() {
  return (
      <div className="bg-white" aria-hidden>
        <div className="sticky top-[72px] z-30 bg-brand-cream/90 border-b border-brand-dark/10">
          <div className="container mx-auto px-6 py-3.5 flex gap-3">
            <div className="h-11 flex-1 max-w-md rounded-xl bg-white animate-pulse" />
            <div className="h-11 w-40 rounded-xl bg-white animate-pulse" />
            <div className="h-11 w-24 rounded-xl bg-white animate-pulse" />
          </div>
        </div>
        <div className="container mx-auto px-6 py-12 lg:py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-3xl border border-brand-dark/5 overflow-hidden shadow-sm">
                <div className="h-48 bg-brand-soft animate-pulse" />
                <div className="p-6 space-y-3">
                  <div className="h-5 w-3/4 rounded-lg bg-brand-soft animate-pulse" />
                  <div className="h-4 w-full rounded-lg bg-brand-soft/70 animate-pulse" />
                  <div className="h-4 w-2/3 rounded-lg bg-brand-soft/70 animate-pulse" />
                </div>
              </div>
          ))}
        </div>
      </div>
  );
}

async function PostList({ page }: { page: number }) {
  const { posts, totalPages, page: current } = await getBlogPage(page);
  return <BlogClient posts={posts} page={current} totalPages={totalPages || 1} />;
}

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = Number(params?.page);
  const page = Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
  return (
      <div className="flex flex-col overflow-hidden">
        <BlogHero />
        <Suspense fallback={<ListSkeleton />}>
          <PostList page={page} />
        </Suspense>
      </div>
  );
}