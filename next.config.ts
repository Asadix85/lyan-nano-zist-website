import type { NextConfig } from 'next';

/**
 * تنظیمات انتشار استاتیک برای هاست اشتراکی ایران‌هاست.
 * این شاخه فقط برای نسخه عمومی سایت است؛ قابلیت‌های نیازمند Node.js
 * (API Routes، پنل مدیریت و داده‌های زنده بلاگ) جداگانه بررسی می‌شوند.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: '**.googleusercontent.com' },
    ],
  },
};

export default nextConfig;
