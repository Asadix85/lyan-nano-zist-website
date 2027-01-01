import Link from 'next/link';

export const metadata = { title: 'پنل مدیریت | لیان نانو زیست', robots: { index: false, follow: false } };

export default function DisabledPage() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-brand-cream px-6 py-24">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-black text-brand-deep mb-4">پنل مدیریت موقتاً غیرفعال است</h1>
        <p className="text-brand-muted leading-8 mb-8">این بخش در نسخه اولیه سایت فعال نیست.</p>
        <Link href="/" className="inline-flex rounded-xl bg-brand-deep text-white px-6 py-3 font-bold">بازگشت به صفحه اصلی</Link>
      </div>
    </section>
  );
}
