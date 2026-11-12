import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-scientific px-6">
            <div className="text-center max-w-lg">
                <div className="relative inline-block mb-8">
          <span className="text-[8rem] md:text-[10rem] font-black text-brand-cyan/15 leading-none select-none">
            404
          </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-brand-cyan/10 flex items-center justify-center">
                            <svg className="w-10 h-10 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <h1 className="text-3xl md:text-4xl font-black text-brand-dark mb-4">
                    صفحه مورد نظر یافت نشد
                </h1>
                <p className="text-brand-muted font-medium mb-10 leading-relaxed">
                    متأسفانه صفحه‌ای که به دنبال آن بودید وجود ندارد یا حذف شده است.
                    می‌توانید به صفحه اصلی بازگردید یا از منو استفاده کنید.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center bg-brand-cyan text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-dark transition shadow-lg shadow-brand-cyan/20"
                    >
                        بازگشت به صفحه اصلی
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center bg-white text-brand-dark border-2 border-brand-dark/10 px-8 py-4 rounded-2xl font-bold hover:border-brand-cyan hover:text-brand-cyan transition"
                    >
                        تماس با ما
                    </Link>
                </div>
            </div>
        </div>
    );
}
