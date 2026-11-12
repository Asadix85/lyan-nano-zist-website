'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from './I18nProvider';
import type { Locale } from '@/lib/i18n/dictionaries';

export default function LanguageSwitcher() {
    const { locale, setLocale, locales } = useI18n();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const current = locales.find((l) => l.code === locale) ?? locales[0];

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', onClick);
        return () => document.removeEventListener('mousedown', onClick);
    }, []);

    const onSelect = (code: Locale) => {
        setLocale(code);
        setOpen(false);
    };

    return (
        <div className="relative" ref={ref}>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-sm font-bold text-brand-dark hover:bg-white/80 transition border border-brand-dark/10"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label="Language"
            >
        <span className="text-base leading-none" aria-hidden>
          {locale === 'fa' ? '🇮🇷' : locale === 'en' ? '🇬🇧' : '🇳🇱'}
        </span>
                <span className="hidden sm:inline">{current.native}</span>
                <svg
                    className={`w-3.5 h-3.5 text-brand-muted transition ${open ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {open && (
                <ul
                    role="listbox"
                    className="absolute top-full mt-1 end-0 min-w-[9.5rem] bg-white rounded-xl border border-brand-dark/10 shadow-lg overflow-hidden z-50 py-1"
                >
                    {locales.map((l) => (
                        <li key={l.code}>
                            <button
                                type="button"
                                role="option"
                                aria-selected={l.code === locale}
                                onClick={() => onSelect(l.code)}
                                className={`w-full text-start px-3 py-2.5 text-sm font-bold flex items-center gap-2 transition ${
                                    l.code === locale
                                        ? 'bg-brand-soft text-brand-cyan'
                                        : 'text-brand-dark hover:bg-brand-cream'
                                }`}
                            >
                                <span aria-hidden>{l.code === 'fa' ? '🇮🇷' : l.code === 'en' ? '🇬🇧' : '🇳🇱'}</span>
                                {l.native}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
