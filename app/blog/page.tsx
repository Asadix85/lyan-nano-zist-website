import type { Metadata } from 'next';
import BlogClient from './BlogClient';
import { BLOG_PAGE_SIZE, listPublishedPostsPaginated } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'اخبار و مقالات | Blog',
  description:
    'Articles and news from Lyan Nano Zist on biotechnology and bacteriophage diagnostics.',
};

export const revalidate = 60;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = Number(params?.page);
  const page = Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;

  const { posts, totalPages, page: current } = await listPublishedPostsPaginated(
    page,
    BLOG_PAGE_SIZE
  );

  return (
    <BlogClient posts={posts} page={current} totalPages={totalPages || 1} />
  );
}
