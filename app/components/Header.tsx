'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useI18n } from './I18nProvider';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { t } = useI18n();

    const navLinks = [
        { href: '/', label: t.nav.home },
        { href: '/about', label: t.nav.about },
        { href: '/services', label: t.nav.services },
        { href: '/products', label: t.nav.products },
        { href: '/blog', label: t.nav.blog },
        { href: '/contact', label: t.nav.contact },
    ];

    return (
        <header className="bg-brand-cream/95 backdrop-blur-md border-b border-brand-dark/8 sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-5 sm:px-6 py-3 flex justify-between items-center gap-3">
                <Link href="/" className="flex items-center gap-3 group shrink-0">
                    <Image
                        src="/logo.final-1.png"
                        alt={t.brand.tagline}
                        width={80}
                        height={80}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                        priority
                        sizes="80px"
                    />
                    <div className="flex flex-col justify-center leading-none">
            <span className="text-xl sm:text-2xl font-black text-brand-dark group-hover:text-brand-cyan transition-colors">
              {t.brand.name}
            </span>
                        <span className="text-[10px] sm:text-[11px] text-brand-cyan font-bold tracking-[0.12em] mt-1">
              {t.brand.nameEn}
            </span>
                    </div>
                </Link>

                <nav className="hidden lg:flex items-center gap-0.5 font-bold text-brand-dark text-sm">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="px-3.5 py-2 rounded-xl hover:bg-white/80 hover:text-brand-cyan transition-all duration-200"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-3">
                    <LanguageSwitcher />

                    <Link
                        href="/#consultation"
                        className="hidden sm:inline-flex bg-brand-dark text-brand-cream px-4 sm:px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-brand-cyan transition-all duration-300 shadow-md"
                    >
                        {t.nav.consult}
                    </Link>

                    <button
                        type="button"
                        className="lg:hidden p-2 rounded-xl text-brand-dark hover:bg-white/80 transition"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={t.nav.menu}
                    >
                        {mobileOpen ? (
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="lg:hidden border-t border-brand-dark/8 bg-brand-cream">
                    <nav className="container mx-auto px-6 py-4 flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="px-4 py-3 rounded-xl font-bold text-brand-dark hover:bg-white hover:text-brand-cyan transition"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/#consultation"
                            onClick={() => setMobileOpen(false)}
                            className="mt-2 mx-4 text-center bg-brand-dark text-brand-cream px-5 py-3 rounded-xl font-bold text-sm"
                        >
                            {t.nav.consult}
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
