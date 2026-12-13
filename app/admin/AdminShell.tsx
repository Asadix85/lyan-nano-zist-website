'use client';
import Link from 'next/link';
import LogoMark from '../components/LogoMark';

const NAV = [
    { href: '/admin', key: 'messages', label: 'صندوق پیام‌ها', d: 'M2 7l10 7L22 7M2 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7Z' },
    { href: '/admin/posts', key: 'posts', label: 'مدیریت مقالات', d: 'M4 4h11l5 5v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM14 4v6h6M7 14h9M7 17h6' },
];

export default function AdminShell({ email, active, onLogout, children }: {
    email: string; active: 'messages' | 'posts'; onLogout: () => void; children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-brand-paper pt-[72px] lg:ps-72">
            <aside className="hidden lg:flex fixed top-[72px] bottom-0 start-0 w-72 flex-col bg-brand-deep text-brand-cream border-e border-white/10"
                   style={{ backgroundImage: 'radial-gradient(circle at 80% 8%, rgba(0,153,153,.22), transparent 55%)' }}>
                <div className="p-6 flex items-center gap-3 border-b border-white/10">
                    <LogoMark className="w-11 h-11" />
                    <div>
                        <div className="font-black text-white leading-tight">پنل مدیریت</div>
                        <div className="text-[9px] tracking-[0.2em] text-brand-glow font-extrabold mt-0.5">LYAN NANO ZIST</div>
                    </div>
                </div>
                <nav className="p-4 space-y-1.5 flex-1">
                    {NAV.map((n) => (
                        <Link key={n.key} href={n.href} aria-current={active === n.key ? 'page' : undefined}
                              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition ${active === n.key ? 'bg-brand-gold text-brand-deep shadow-lg' : 'text-brand-cream/70 hover:bg-white/8 hover:text-white'}`}>
                            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round"><path d={n.d} /></svg>
                            {n.label}
                        </Link>
                    ))}
                    <Link href="/" target="_blank" className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-brand-cream/70 hover:bg-white/8 hover:text-white transition">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
                        مشاهده سایت
                    </Link>
                </nav>
                <div className="p-4 border-t border-white/10">
                    <div className="text-[11px] text-brand-cream/45 font-bold mb-1">وارد شده به‌عنوان</div>
                    <div className="text-xs font-bold text-brand-glow truncate mb-3" dir="ltr">{email}</div>
                    <button type="button" onClick={onLogout} className="w-full py-2.5 rounded-xl bg-white/8 hover:bg-brand-danger text-brand-cream text-sm font-extrabold transition">خروج از حساب</button>
                </div>
            </aside>

            <div className="lg:hidden sticky top-[72px] z-40 bg-brand-deep text-brand-cream border-b border-white/10">
                <div className="flex items-center gap-2 px-4 py-2.5 overflow-x-auto pop-scroll">
                    {NAV.map((n) => (
                        <Link key={n.key} href={n.href}
                              className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${active === n.key ? 'bg-brand-gold text-brand-deep' : 'bg-white/8 text-brand-cream/75'}`}>
                            {n.label}
                        </Link>
                    ))}
                    <Link href="/" target="_blank" className="px-4 py-2 rounded-xl text-xs font-extrabold bg-white/8 text-brand-cream/75 whitespace-nowrap">سایت</Link>
                    <button type="button" onClick={onLogout} className="ms-auto px-4 py-2 rounded-xl text-xs font-extrabold bg-brand-danger/20 text-[#ffb3b3] whitespace-nowrap">خروج</button>
                </div>
            </div>

            <main className="p-5 sm:p-8 max-w-6xl mx-auto">{children}</main>
        </div>
    );
}