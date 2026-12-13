'use client';

/**
 * Root-level error UI (replaces root layout when a critical error occurs).
 * Must include its own html/body tags.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen flex items-center justify-center bg-white px-6 font-sans">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-black text-slate-900 mb-3">خطای سیستمی</h1>
          <p className="text-slate-600 mb-8 text-sm leading-relaxed">
            یک خطای غیرمنتظره رخ داد. لطفاً صفحه را مجدداً بارگذاری کنید.
            {error.digest ? (
              <span className="block mt-2 text-xs text-slate-400" dir="ltr">
                ref: {error.digest}
              </span>
            ) : null}
          </p>
          <button
            type="button"
            onClick={reset}
            className="bg-teal-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-900 transition"
          >
            تلاش مجدد
          </button>
        </div>
      </body>
    </html>
  );
}
