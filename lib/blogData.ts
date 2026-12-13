import { unstable_cache } from 'next/cache';
import { getPublishedPostBySlug, listPublishedPostsPaginated, BLOG_PAGE_SIZE } from '@/lib/posts';

export { BLOG_PAGE_SIZE };

export const getBlogPage = unstable_cache(
    async (page: number) => listPublishedPostsPaginated(page, BLOG_PAGE_SIZE),
    ['blog-page-v1'],
    { revalidate: 300, tags: ['posts'] }
);

export const getBlogPost = unstable_cache(
    async (slug: string) => getPublishedPostBySlug(slug),
    ['blog-post-v1'],
    { revalidate: 300, tags: ['posts'] }
);