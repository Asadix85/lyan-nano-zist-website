import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const siteUrl = 'https://lyannanozist.ir';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/services`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/products`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/contact`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/brand`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
