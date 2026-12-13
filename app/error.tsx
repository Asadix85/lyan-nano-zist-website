'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Operational log only — no PII
    console.error('[app-error]', error.digest ?? error.name);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6 py-16">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-black text-brand-dark mb-3">خطایی رخ داد</h1>
        <p className="text-brand-muted font-medium mb-8 leading-relaxed">
          متأسفانه در بارگذاری این بخش مشکلی پیش آمد. لطفاً دوباره تلاش کنید یا به صفحه اصلی بازگردید.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center bg-brand-cyan text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-dark transition"
          >
            تلاش مجدد
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-white text-brand-dark border border-brand-dark/10 px-6 py-3 rounded-xl font-bold hover:border-brand-cyan hover:text-brand-cyan transition"
          >
            صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
