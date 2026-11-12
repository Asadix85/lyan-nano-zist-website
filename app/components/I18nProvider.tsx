'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import {
    defaultLocale,
    dictionaries,
    getDictionary,
    locales,
    type Dictionary,
    type Locale,
} from '@/lib/i18n/dictionaries';

type I18nContextValue = {
    locale: Locale;
    dir: 'rtl' | 'ltr';
    t: Dictionary;
    setLocale: (locale: Locale) => void;
    locales: typeof locales;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = 'lyan-locale';

function applyDocumentLocale(locale: Locale) {
    const meta = locales.find((l) => l.code === locale) ?? locales[0];
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale;
    document.documentElement.dir = meta.dir;
}

/** ادغام با فارسی برای کلیدهای صفحه‌ای که ممکن است در دیکشنری ناقص باشند */
function resolveDictionary(locale: Locale): Dictionary {
    const base = getDictionary('fa');
    const current = getDictionary(locale);
    return {
        ...base,
        ...current,
        nav: { ...base.nav, ...current.nav },
        brand: { ...base.brand, ...current.brand },
        home: { ...base.home, ...current.home },
        form: { ...base.form, ...current.form },
        footer: { ...base.footer, ...current.footer },
        about: { ...base.about, ...(current.about ?? {}) },
        products: { ...base.products, ...(current.products ?? {}) },
        services: { ...base.services, ...(current.services ?? {}) },
        contact: { ...base.contact, ...(current.contact ?? {}) },
        blog: { ...base.blog, ...(current.blog ?? {}) },
    };
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(defaultLocale);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
            if (saved && dictionaries[saved]) {
                setLocaleState(saved);
                applyDocumentLocale(saved);
            } else {
                applyDocumentLocale(defaultLocale);
            }
        } catch {
            applyDocumentLocale(defaultLocale);
        }
        setReady(true);
    }, []);

    const setLocale = useCallback((next: Locale) => {
        setLocaleState(next);
        applyDocumentLocale(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            /* ignore */
        }
    }, []);

    const value = useMemo<I18nContextValue>(() => {
        const meta = locales.find((l) => l.code === locale) ?? locales[0];
        return {
            locale,
            dir: meta.dir,
            t: resolveDictionary(locale),
            setLocale,
            locales,
        };
    }, [locale, setLocale]);

    return (
        <I18nContext.Provider value={value}>
            <div dir={value.dir} lang={locale}>
                {children}
            </div>
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const ctx = useContext(I18nContext);
    if (!ctx) {
        throw new Error('useI18n must be used within I18nProvider');
    }
    return ctx;
}
