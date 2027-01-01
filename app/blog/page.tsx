import Link from 'next/link';

export const metadata = {
  title: 'بلاگ | لیان نانو زیست',
  description: 'بخش مقالات لیان نانو زیست به‌زودی در دسترس خواهد بود.',
};

export default function BlogPage() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-brand-cream px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="text-sm font-bold text-brand-cyan mb-3">LYAN NANO ZIST</p>
        <h1 className="text-3xl font-black text-brand-deep mb-4">بلاگ به‌زودی منتشر می‌شود</h1>
        <p className="text-brand-muted leading-8 mb-8">در حال آماده‌سازی مطالب تخصصی زیست‌فناوری و ایمنی صنایع غذایی هستیم.</p>
        <Link href="/" className="inline-flex rounded-xl bg-brand-deep text-white px-6 py-3 font-bold">بازگشت به صفحه اصلی</Link>
      </div>
    </section>
  );
}
