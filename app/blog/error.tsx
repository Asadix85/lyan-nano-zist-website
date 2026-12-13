'use client';

import Link from 'next/link';

export default function BlogError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[50vh] flex items-center justify-center px-6 py-16">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-black text-brand-dark mb-3">خطا در بارگذاری مقالات</h1>
        <p className="text-brand-muted font-medium mb-8">
          امکان دریافت فهرست مقالات وجود ندارد. لطفاً دوباره تلاش کنید.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={reset}
            className="bg-brand-cyan text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-dark transition"
          >
            تلاش مجدد
          </button>
          <Link
            href="/"
            className="bg-white text-brand-dark border border-brand-dark/10 px-6 py-3 rounded-xl font-bold hover:border-brand-cyan transition"
          >
            صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
