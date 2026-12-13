'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaults, deepMerge, type Extras } from '@/lib/i18n/defaults';

export type Locale = 'fa' | 'en';
type Merged = ReturnType<typeof getDictionary> & Extras;
type I18nCtx = { locale: Locale; t: Merged; setLocale: (l: Locale) => void };

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>('fa');

    useEffect(() => {
        try {
            const saved = localStorage.getItem('lyan-locale');
            if (saved === 'fa' || saved === 'en') setLocaleState(saved);
        } catch {}
    }, []);

    useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
        try { localStorage.setItem('lyan-locale', locale); } catch {}
    }, [locale]);

    const value = useMemo<I18nCtx>(() => {
        const t = deepMerge(defaults[locale], getDictionary(locale)) as Merged;
        return { locale, t, setLocale: setLocaleState };
    }, [locale]);

    return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18nCtx {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error('useI18n must be used within I18nProvider');
    return ctx;
}