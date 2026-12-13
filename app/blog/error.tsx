'use client';
import Link from 'next/link';

export default function BlogError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
      <div className="min-h-[70vh] flex items-center justify-center px-6 py-24 bg-scientific">
        <div className="text-center max-w-md bg-white/80 backdrop-blur-sm rounded-[2rem] border border-brand-dark/5 shadow-xl p-10">
          <svg className="w-20 h-20 mx-auto mb-6 text-brand-cyan" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
            <polygon points="60,18 86,33 86,63 60,78 34,63 34,33" fill="rgba(0,153,153,.08)" />
            <path d="M60 78v16M60 94l-18 16M60 94l18 16" />
            <path d="M50 38l20 24M70 38l-20 24" stroke="#d64545" strokeWidth={5} />
          </svg>
          <h1 className="text-2xl font-black text-brand-dark mb-3">خطا در بارگذاری مقالات</h1>
          <p className="text-brand-muted font-medium mb-8 leading-relaxed">امکان دریافت فهرست مقالات وجود ندارد. لطفاً دوباره تلاش کنید.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button type="button" onClick={reset} className="btn-shimmer text-brand-deep px-6 py-3 rounded-xl font-black text-sm hover:-translate-y-0.5 transition shadow-md">تلاش مجدد</button>
            <Link href="/" className="bg-white text-brand-dark border-[1.5px] border-brand-dark/10 px-6 py-3 rounded-xl font-bold text-sm hover:border-brand-cyan hover:text-brand-cyan transition">صفحه اصلی</Link>
          </div>
        </div>
      </div>
  );
}