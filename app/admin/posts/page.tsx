import Link from 'next/link';

export const metadata = { title: 'مدیریت مقالات | لیان نانو زیست' };

export default function AdminPostsUnavailable() {
  return (
    <main className="min-h-screen bg-brand-paper px-5 pt-32 pb-20">
      <section className="mx-auto max-w-2xl rounded-3xl border border-brand-dark/10 bg-white p-8 text-center shadow-xl">
        <h1 className="mb-4 text-2xl font-black text-brand-dark">مدیریت مقالات</h1>
        <p className="mb-7 leading-8 text-brand-muted">
          پنل مدیریت در نسخه فعلی وب‌سایت فعال نیست. برای مدیریت محتوا با مدیر سایت تماس بگیرید.
        </p>
        <Link href="/" className="inline-flex rounded-xl bg-brand-dark px-6 py-3 font-bold text-white transition hover:bg-brand-cyan">
          بازگشت به صفحه اصلی
        </Link>
      </section>
    </main>
  );
}
