'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useI18n } from './I18nProvider';
import LanguageSwitcher from './LanguageSwitcher';
import LogoMark from './LogoMark';
import { useWorldPercent } from './WorldBackdrop';

const DARK_ROUTES = ['/', '/about', '/services', '/products', '/contact'];
const SPY: Record<string, string> = { studio: '/', kit: '/products', lytic: '/services', industries: '/about', consultation: '/contact' };

export default function Header() {
    const { t } = useI18n();
    const pathname = usePathname();
    const isHome = pathname === '/';
    const pct = useWorldPercent();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [section, setSection] = useState('studio');

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!isHome) return;
        const io = new IntersectionObserver((es) => {
            es.forEach((e) => { if (e.isIntersecting) setSection(e.target.id); });
        }, { rootMargin: '-45% 0px -50% 0px' });
        Object.keys(SPY).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
        return () => io.disconnect();
    }, [isHome]);

    useEffect(() => { setOpen(false); }, [pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
    }, [open]);

    const lab = isHome ? pct / 100 : 0;
    const overDark = !isHome && DARK_ROUTES.includes(pathname) && !scrolled && !open;
    const links = [
        { href: '/', label: t.nav.home }, { href: '/about', label: t.nav.about },
        { href: '/services', label: t.nav.services }, { href: '/products', label: t.nav.products },
        { href: '/blog', label: t.nav.blog }, { href: '/contact', label: t.nav.contact },
    ];
    const activeHref = isHome ? SPY[section] ?? '/' : pathname;

    const shell: React.CSSProperties = isHome
        ? { background: 'var(--nav-bg)', color: 'var(--nav-ink)', borderColor: 'var(--nav-line)' }
        : overDark
            ? { background: 'rgba(1,42,42,.55)', color: '#f7e8cb', borderColor: 'rgba(255,255,255,.08)' }
            : { background: 'rgba(247,232,203,.92)', color: '#012a2a', borderColor: 'rgba(1,42,42,.1)' };

    return (
        <>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-4 focus:z-[100] focus:bg-brand-gold focus:text-brand-deep focus:font-extrabold focus:px-4 focus:py-2 focus:rounded-xl">
                {t.nav.home}
            </a>
            <header className="fixed top-0 inset-x-0 z-50 h-[72px] flex items-center border-b backdrop-blur-xl transition-colors duration-300" style={shell}>
                <div className="container mx-auto px-5 sm:px-6 flex justify-between items-center gap-3">
                    <Link href="/" className="flex items-center gap-3 group shrink-0">
                        <LogoMark className="w-11 h-11" />
                        <span className="flex flex-col leading-none">
              <span className="editorial text-lg sm:text-xl font-black">{t.brand.name}</span>
              <span className="text-[9px] font-extrabold tracking-[0.18em] mt-1" style={{ color: lab > 0.5 || overDark ? '#17e3d4' : '#009999' }}>
                {t.brand.nameEn}
              </span>
            </span>
                    </Link>

                    <nav className="hidden lg:flex items-center font-bold text-sm" aria-label="Main">
                        {links.map((l, i) => (
                            <span key={l.href} className="flex items-center">
                <Link href={l.href} aria-current={activeHref === l.href ? 'page' : undefined}
                      className="px-3 py-2 rounded-xl transition-all duration-200 hover:opacity-70"
                      style={activeHref === l.href ? { color: lab > 0.5 || overDark ? '#ffcc66' : '#009999', textDecoration: 'underline', textUnderlineOffset: '6px' } : undefined}>
                  {l.label}
                </Link>
                                {isHome && i < links.length - 1 && (
                                    <span className="editorial opacity-40 select-none" style={{ opacity: (1 - lab) * 0.45 }}>,</span>
                                )}
              </span>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {isHome && (
                            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-extrabold" style={{ borderColor: 'var(--nav-line)' }}>
                                <span className="opacity-60">{lab < 0.5 ? 'BARN' : 'LAB'}</span>
                                <span className="relative w-14 h-1 rounded bg-current/20 overflow-hidden">
                  <span className="absolute inset-y-0 start-0 rounded bg-brand-gold" style={{ width: `${pct}%` }} />
                </span>
                                <span dir="ltr" className="text-brand-gold">{pct}%</span>
                            </div>
                        )}
                        <LanguageSwitcher onDark={lab > 0.5 || overDark || open} />
                        <Link href={isHome ? '#consultation' : '/#consultation'}
                              className="hidden sm:inline-flex bg-brand-gold text-brand-deep px-4 sm:px-5 py-2.5 rounded-xl font-extrabold text-sm hover:-translate-y-0.5 transition shadow-[0_6px_18px_-6px_rgba(255,204,102,.5)]">
                            {t.nav.consult}
                        </Link>
                        <button type="button" className="lg:hidden p-2 rounded-xl hover:opacity-70 transition" onClick={() => setOpen(!open)} aria-label={t.nav.menu} aria-expanded={open}>
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                                {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
                            </svg>
                        </button>
                    </div>
                </div>
            </header>

            <div className={`lg:hidden fixed inset-0 z-40 flex flex-col justify-center px-8 pt-24 pb-12 transition-all duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                 style={{ background: 'radial-gradient(circle at 80% 15%, rgba(0,153,153,.28), transparent 50%), #012a2a' }} aria-hidden={!open}>
                <nav className="flex flex-col gap-1">
                    {links.map((l, i) => (
                        <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                              className={`flex items-baseline gap-4 py-2.5 text-2xl font-black text-brand-cream hover:text-brand-gold transition-all duration-500 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                              style={{ transitionDelay: `${70 + i * 55}ms` }}>
                            <small className="text-[10px] text-brand-glow font-bold tracking-[0.2em]">{String(i + 1).padStart(2, '0')}</small>
                            {l.label}
                        </Link>
                    ))}
                </nav>
                <Link href="/#consultation" onClick={() => setOpen(false)}
                      className={`mt-7 btn-shimmer text-brand-deep text-center px-6 py-4 rounded-2xl font-black transition-all duration-500 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                      style={{ transitionDelay: '420ms' }}>
                    {t.nav.consult}
                </Link>
            </div>
        </>
    );
}