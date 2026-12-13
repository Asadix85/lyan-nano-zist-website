'use client';
import { useState } from 'react';
import { useI18n } from './I18nProvider';

export default function FaqAccordion() {
    const { t } = useI18n();
    const [open, setOpen] = useState(0);
    return (
        <div>
            {t.home.faqItems.map((item, i) => {
                const isOpen = open === i;
                return (
                    <div key={i} className={`bg-white border border-brand-dark/10 rounded-2xl mb-3 overflow-hidden transition-shadow ${isOpen ? 'shadow-[0_14px_34px_-18px_rgba(0,51,51,0.2)]' : ''}`}>
                        <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}
                                className="w-full flex items-center justify-between gap-4 text-start px-6 py-5 font-extrabold text-[15px] text-brand-dark">
                            {item.q}
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-500 ${isOpen ? 'rotate-180 bg-brand-gold text-brand-deep' : 'bg-brand-soft text-brand-cyan'}`}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </span>
                        </button>
                        <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                            <div className="overflow-hidden">
                                <p className="px-6 pb-5 text-sm text-brand-muted font-medium leading-relaxed">{item.a}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}