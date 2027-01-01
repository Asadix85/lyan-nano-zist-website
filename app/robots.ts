import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            // Keep private pages crawlable so search engines can see their noindex headers.
            // API endpoints are not useful search results.
            disallow: ['/api/'],
        },
        sitemap: 'https://lyannanozist.ir/sitemap.xml',
        host: 'https://lyannanozist.ir',
    };
}
