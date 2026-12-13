'use client';

import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { getDictionary } from '@/lib/i18n/dictionaries';

export default function ProductsPage() {
    const { t, locale } = useI18n();
    // fallback اگر دیکشنری ناقص بود
    const p = t.products ?? getDictionary(locale).products ?? getDictionary('fa').products;

    if (!p) {
        return (
            <div className="min-h-[50vh] flex items-center justify-center text-brand-muted font-medium">
                Loading…
            </div>
        );
    }

    return (
        <div className="flex flex-col overflow-hidden">
            <section className="relative bg-brand-dark bg-dark-scientific text-white py-20 lg:py-28">
                <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="inline-block text-brand-gold font-bold text-sm tracking-widest uppercase mb-4">
            {p.eyebrow}
          </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
                        <span className="text-brand-cyan">{p.title}</span>
                    </h1>
                    <p className="text-white/70 max-w-2xl mx-auto text-lg font-medium leading-relaxed">{p.intro}</p>
                </div>
            </section>

            <section className="bg-brand-cream border-b border-brand-dark/5 py-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                        {[
                            { value: p.stat1, label: p.stat1Label },
                            { value: p.stat2, label: p.stat2Label },
                            { value: p.stat3, label: p.stat3Label },
                        ].map((s, i) => (
                            <div key={i}>
                                <div className="text-3xl font-black text-brand-dark">{s.value}</div>
                                <div className="text-sm text-brand-muted font-medium mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-20">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                        <div className="space-y-5">
                            <span className="text-brand-cyan font-bold text-sm tracking-widest uppercase">{p.whatEyebrow}</span>
                            <h2 className="text-3xl font-black text-brand-dark">{p.whatTitle}</h2>
                            <p className="text-brand-muted font-medium leading-relaxed">{p.whatP1}</p>
                            <p className="text-brand-muted font-medium leading-relaxed">{p.whatP2}</p>
                            <a
                                href="/#consultation"
                                className="inline-flex items-center gap-2 bg-brand-cyan text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-brand-dark transition"
                            >
                                {p.pilotBtn}
                            </a>
                        </div>

                        <div className="bg-brand-soft rounded-3xl p-8 border border-brand-cyan/15 space-y-4">
                            {[p.feature1, p.feature2, p.feature3, p.feature4, p.feature5].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand-cyan/15 text-brand-cyan flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                                    <span className="font-bold text-brand-dark text-sm">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-3xl overflow-hidden border border-brand-dark/10 shadow-md">
                        <div className="bg-brand-dark text-white px-6 py-4 font-bold text-center">{p.compareTitle}</div>
                        <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-brand-dark/10">
                            <div className="p-6 bg-brand-soft/50">
                                <div className="text-brand-cyan font-black mb-3">{p.phageCol}</div>
                                <ul className="space-y-2 text-sm font-medium text-brand-dark">
                                    <li>• {p.p1}</li>
                                    <li>• {p.p2}</li>
                                    <li>• {p.p3}</li>
                                    <li>• {p.p4}</li>
                                </ul>
                            </div>
                            <div className="p-6 bg-white">
                                <div className="text-brand-muted font-black mb-3">{p.antiCol}</div>
                                <ul className="space-y-2 text-sm font-medium text-brand-muted">
                                    <li>• {p.a1}</li>
                                    <li>• {p.a2}</li>
                                    <li>• {p.a3}</li>
                                    <li>• {p.a4}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-brand-dark bg-dark-scientific py-16">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-black text-white mb-4">{p.ctaTitle}</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto font-medium">{p.ctaDesc}</p>
                    <a
                        href="/#consultation"
                        className="inline-flex bg-brand-gold text-brand-dark px-8 py-4 rounded-2xl font-black hover:bg-white transition shadow-lg"
                    >
                        {p.ctaBtn}
                    </a>
                </div>
            </section>
        </div>
    );
}
