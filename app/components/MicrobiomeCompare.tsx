'use client';
import { useState } from 'react';
import { useI18n } from './I18nProvider';

const TARGET = 4;
const AFFECTED = [0, 1, 2, 3, 4, 6, 7, 9, 11];
const glyphs = [
    <svg key="c" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><circle cx="12" cy="12" r="6" /></svg>,
    <svg key="b" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><rect x="4" y="9" width="16" height="6" rx="3" /></svg>,
    <svg key="s" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="w-5 h-5"><path d="M4 12c2.5-4 5.5-4 8 0s5.5 4 8 0" /></svg>,
];

export default function MicrobiomeCompare() {
    const { t, locale } = useI18n();
    const h = t.home;
    const [mode, setMode] = useState<'phage' | 'anti'>('phage');
    const fmt = (n: number) => new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(n);
    const healthy = mode === 'phage' ? 11 : 3;

    return (
        <div>
            <div className="flex justify-center mb-8">
                <div className="flex bg-white border border-brand-dark/10 rounded-full p-1.5 shadow-[0_8px_24px_-10px_rgba(1,42,42,0.12)]">
                    <button type="button" aria-pressed={mode === 'phage'} onClick={() => setMode('phage')}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-extrabold text-sm transition ${mode === 'phage' ? 'bg-brand-dark text-brand-glow' : 'text-brand-muted hover:text-brand-dark'}`}>
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l5 3v5l-5 4-5-4V5l5-3Z" /><path d="M11 14h2v5h-2z" /><path d="M7 21l4-3M17 21l-4-3" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
                        {h.cmpModePhage}
                    </button>
                    <button type="button" aria-pressed={mode === 'anti'} onClick={() => setMode('anti')}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-extrabold text-sm transition ${mode === 'anti' ? 'bg-brand-coraldeep text-white' : 'text-brand-muted hover:text-brand-dark'}`}>
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)" /><path d="M9.2 9.2l5.6 5.6" /></svg>
                        {h.cmpModeAnti}
                    </button>
                </div>
            </div>

            <div className="max-w-3xl mx-auto bg-white border border-brand-dark/10 rounded-[28px] p-7 shadow-[0_14px_40px_-18px_rgba(1,42,42,0.14)]">
                <div className="text-xs font-extrabold text-brand-muted text-center mb-6">{h.cmpVizTitle}</div>
                <div className="flex flex-wrap justify-center gap-3.5">
                    {Array.from({ length: 12 }, (_, i) => {
                        const hit = mode === 'anti' ? AFFECTED.includes(i) : i === TARGET;
                        const target = mode === 'phage' && i === TARGET;
                        return (
                            <div key={i} style={{ transitionDelay: `${i * 40}ms` }}
                                 className={`relative w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                                     hit ? 'bg-brand-coral border-brand-coraldeep text-white/35 scale-90' : target ? 'bg-brand-cyan/15 border-brand-cyan text-brand-cyan target-pulse' : 'bg-brand-soft border-brand-cyan/25 text-brand-cyan'
                                 }`}>
                                {glyphs[i % 3]}
                                <span className={`absolute inset-0 flex items-center justify-center font-black text-white text-base transition ${hit ? 'opacity-100' : 'opacity-0'}`}>✕</span>
                                {i === TARGET && (
                                    <span className={`absolute -top-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 bg-brand-dark text-brand-glow text-[9px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap transition ${target ? 'opacity-100' : 'opacity-0'}`}>
                    {h.cmpTarget}
                  </span>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-dashed border-brand-dark/15">
                    <p className="text-[13px] font-semibold text-brand-muted max-w-md">{mode === 'phage' ? h.cmpCapPhage : h.cmpCapAnti}</p>
                    <span className={`text-xs font-extrabold px-4 py-1.5 rounded-full whitespace-nowrap transition ${mode === 'phage' ? 'bg-brand-ok/10 text-[#1d7a49]' : 'bg-brand-danger/10 text-brand-danger'}`}>
            {fmt(healthy)} {h.cmpHealthy}
          </span>
                </div>
            </div>
        </div>
    );
}