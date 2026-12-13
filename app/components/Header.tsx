'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useI18n } from './I18nProvider';
import LanguageSwitcher from './LanguageSwitcher';
import LogoMark from './LogoMark';

const DARK_HERO_ROUTES = ['/', '/about', '/services', '/products', '/contact'];

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { t } = useI18n();
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
    }, [mobileOpen]);

    useEffect(() => { setMobileOpen(false); }, [pathname]);

    const overDark = DARK_HERO_ROUTES.includes(pathname) && !scrolled && !mobileOpen;
    const navLinks = [
        { href: '/', label: t.nav.home },
        { href: '/about', label: t.nav.about },
        { href: '/services', label: t.nav.services },
        { href: '/products', label: t.nav.products },
        { href: '/blog', label: t.nav.blog },
        { href: '/contact', label: t.nav.contact },
    ];

    return (
        <>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-4 focus:z-[100] focus:bg-brand-gold focus:text-brand-deep focus:font-extrabold focus:px-4 focus:py-2 focus:rounded-xl">
                {t.nav.skip}
            </a>
            <header
                className={`fixed top-0 inset-x-0 z-50 h-[72px] flex items-center border-b backdrop-blur-xl transition-colors duration-500 ${
                    overDark ? 'bg-brand-deep/55 border-white/10 text-brand-cream' : 'bg-brand-cream/90 border-brand-dark/10 text-brand-dark shadow-[0_8px_30px_-12px_rgba(1,42,42,0.18)]'
                }`}
            >
                <div className="container mx-auto px-5 sm:px-6 flex justify-between items-center gap-3">
                    <Link href="/" className="flex items-center gap-3 group shrink-0">
                        <LogoMark className="w-11 h-11" />
                        <span className="flex flex-col leading-none">
              <span className={`text-lg sm:text-xl font-black transition-colors ${overDark ? 'text-white group-hover:text-brand-glow' : 'text-brand-dark group-hover:text-brand-cyan'}`}>
                {t.brand.name}
              </span>
              <span className={`text-[9px] sm:text-[10px] font-extrabold tracking-[0.18em] mt-1 ${overDark ? 'text-brand-glow' : 'text-brand-cyan'}`}>
                {t.brand.nameEn}
              </span>
            </span>
                    </Link>

                    <nav className="hidden lg:flex items-center gap-0.5 font-bold text-sm" aria-label="Main">
                        {navLinks.map((link) => {
                            const active = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`px-3.5 py-2 rounded-xl transition-all duration-200 ${
                                        active
                                            ? overDark ? 'text-brand-glow bg-brand-glow/10' : 'text-brand-cyan bg-brand-cyan/10'
                                            : overDark ? 'hover:bg-white/10' : 'hover:bg-white/80 hover:text-brand-cyan'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <LanguageSwitcher onDark={overDark || mobileOpen} />
                        <Link
                            href="/#consultation"
                            className="hidden sm:inline-flex bg-brand-gold text-brand-deep px-4 sm:px-5 py-2.5 rounded-xl font-extrabold text-sm hover:-translate-y-0.5 transition-all duration-300 shadow-[0_6px_18px_-6px_rgba(255,204,102,0.5)]"
                        >
                            {t.nav.consult}
                        </Link>
                        <button
                            type="button"
                            className={`lg:hidden p-2 rounded-xl transition ${overDark || mobileOpen ? 'hover:bg-white/10' : 'hover:bg-white/80'}`}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={t.nav.menu}
                            aria-expanded={mobileOpen}
                        >
                            {mobileOpen ? (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* منوی موبایل تمام‌صفحه */}
            <div
                className={`lg:hidden fixed inset-0 z-40 flex flex-col justify-center px-8 pt-24 pb-12 transition-all duration-400 ${mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                style={{ background: 'radial-gradient(circle at 80% 15%, rgba(0,153,153,.28), transparent 50%), radial-gradient(circle at 15% 85%, rgba(255,204,102,.12), transparent 45%), #012a2a' }}
                aria-hidden={!mobileOpen}
            >
                <nav className="flex flex-col gap-1">
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-baseline gap-4 py-2.5 text-2xl font-black text-brand-cream hover:text-brand-gold transition-all duration-500 ${mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                            style={{ transitionDelay: `${80 + i * 60}ms` }}
                        >
                            <small className="text-[10px] text-brand-glow font-bold tracking-[0.2em]">{String(i + 1).padStart(2, '0')}</small>
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <Link
                    href="/#consultation"
                    onClick={() => setMobileOpen(false)}
                    className={`mt-7 btn-shimmer text-brand-deep text-center px-6 py-4 rounded-2xl font-black transition-all duration-500 ${mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: '460ms' }}
                >
                    {t.nav.consult}
                </Link>
            </div>
        </>
    );
}