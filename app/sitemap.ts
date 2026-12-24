import type { MetadataRoute } from 'next';
import { listPublishedPostsPaginated, BLOG_PAGE_SIZE } from '@/lib/posts';

const siteUrl = 'https://lyannanozist.com';

// Refresh the sitemap periodically so newly published articles are discoverable.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticRoutes: MetadataRoute.Sitemap = [
        { url: siteUrl, changeFrequency: 'weekly', priority: 1 },
        { url: `${siteUrl}/about`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/services`, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${siteUrl}/products`, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${siteUrl}/blog`, changeFrequency: 'daily', priority: 0.8 },
        { url: `${siteUrl}/contact`, changeFrequency: 'monthly', priority: 0.6 },
        { url: `${siteUrl}/brand`, changeFrequency: 'yearly', priority: 0.3 },
    ];

    const firstPage = await listPublishedPostsPaginated(1, BLOG_PAGE_SIZE);
    const posts = [...firstPage.posts];

    for (let page = 2; page <= firstPage.totalPages; page += 1) {
        const result = await listPublishedPostsPaginated(page, BLOG_PAGE_SIZE);
        posts.push(...result.posts);
    }

    const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${siteUrl}/blog/${encodeURIComponent(post.slug)}`,
        lastModified: post.created_at ? new Date(post.created_at) : undefined,
        changeFrequency: 'yearly',
        priority: 0.6,
    }));

    return [...staticRoutes, ...postRoutes];
}
