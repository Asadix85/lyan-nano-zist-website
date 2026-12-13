'use client';
import { useI18n } from './I18nProvider';

export default function LanguageSwitcher({ onDark = false }: { onDark?: boolean }) {
    const { locale, setLocale } = useI18n();
    return (
        <div
            role="group"
            aria-label="Language"
            className={`flex rounded-full overflow-hidden border text-[11px] font-extrabold tracking-wider ${onDark ? 'border-white/25' : 'border-brand-dark/20'}`}
        >
            {(['fa', 'en'] as const).map((l) => (
                <button
                    key={l}
                    type="button"
                    onClick={() => setLocale(l)}
                    aria-pressed={locale === l}
                    className={`px-2.5 py-1.5 transition-colors ${locale === l ? 'bg-brand-gold text-brand-deep' : onDark ? 'text-brand-cream/80 hover:bg-white/10' : 'text-brand-muted hover:bg-white/70'}`}
                >
                    {l.toUpperCase()}
                </button>
            ))}
        </div>
    );
}