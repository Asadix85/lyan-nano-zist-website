'use client';

import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { getDictionary } from '@/lib/i18n/dictionaries';

export default function ServicesPage() {
    const { t, locale } = useI18n();
    const s = t.services ?? getDictionary(locale).services ?? getDictionary('fa').services;
    if (!s) {
        return <div className="min-h-[50vh] flex items-center justify-center text-brand-muted">Loading…</div>;
    }

    const items = [
        { title: s.s1Title, desc: s.s1Desc, icon: '🐄' },
        { title: s.s2Title, desc: s.s2Desc, icon: '🧪' },
        { title: s.s3Title, desc: s.s3Desc, icon: '🧬' },
        { title: s.s4Title, desc: s.s4Desc, icon: '📘' },
    ];

    const steps = [
        { n: '01', title: s.step1, desc: s.step1Desc },
        { n: '02', title: s.step2, desc: s.step2Desc },
        { n: '03', title: s.step3, desc: s.step3Desc },
        { n: '04', title: s.step4, desc: s.step4Desc },
    ];

    const why = [s.why1, s.why2, s.why3];

    return (
        <div className="flex flex-col overflow-hidden">
            {/* Hero */}
            <section className="relative bg-brand-dark bg-dark-scientific text-white py-20 lg:py-28">
                <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-block text-brand-gold font-bold text-sm tracking-widest uppercase mb-4">
            {s.eyebrow}
          </span>
                    <h1 className="text-4xl md:text-5xl font-black mb-6">{s.title}</h1>
                    <p className="text-white/70 text-lg font-medium leading-relaxed">{s.intro}</p>
                </div>
            </section>

            {/* Service cards */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-6">
                    <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {items.map((item, i) => {
                            const gradients = [
                                'bg-gradient-to-br from-[#003333] via-[#004d4d] to-[#009999] text-white',
                                'bg-gradient-to-br from-[#F7E8CB] via-white to-[#E8F5F5] text-brand-dark border border-brand-cyan/15',
                                'bg-gradient-to-br from-[#009999] via-[#007a7a] to-[#003333] text-white',
                                'bg-gradient-to-br from-[#FFCC66]/30 via-[#F7E8CB] to-white text-brand-dark border border-brand-gold/25',
                            ];
                            const muted = i % 2 === 0 ? 'text-white/75' : 'text-brand-muted';
                            return (
                                <div
                                    key={i}
                                    className={`rounded-3xl p-8 card-lift relative overflow-hidden ${gradients[i % 4]}`}
                                >
                                    <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                                    <div className="relative z-10">
                                        <div className="text-3xl mb-4">{item.icon}</div>
                                        <h3 className="text-xl font-black mb-2">{item.title}</h3>
                                        <p className={`text-sm font-medium leading-relaxed ${muted}`}>{item.desc}</p>
                                    </div>
                                </div>
                            );})}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="bg-brand-cream py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">
              {s.howEyebrow}
            </span>
                        <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{s.howTitle}</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
                        {steps.map((step, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-3xl p-6 border border-brand-dark/5 text-center card-lift"
                            >
                                <div className="text-brand-gold font-black text-2xl mb-2">{step.n}</div>
                                <h3 className="font-black text-brand-dark mb-2">{step.title}</h3>
                                <p className="text-xs text-brand-muted font-medium leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why us */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="text-center mb-10">
            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">
              {s.whyEyebrow}
            </span>
                        <h2 className="text-3xl font-black text-brand-dark">{s.whyTitle}</h2>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-5">
                        {why.map((item, i) => (
                            <div
                                key={i}
                                className="bg-brand-soft/60 rounded-2xl p-6 text-center border border-brand-cyan/10"
                            >
                                <div className="w-8 h-8 mx-auto mb-3 rounded-full bg-brand-cyan/15 text-brand-cyan flex items-center justify-center font-black text-sm">
                                    {i + 1}
                                </div>
                                <p className="text-sm font-bold text-brand-dark leading-relaxed">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-dark bg-dark-scientific py-16">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-black text-white mb-4">{s.ctaTitle}</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto font-medium">{s.ctaDesc}</p>
                    <Link
                        href="/#consultation"
                        className="inline-flex bg-brand-gold text-brand-dark px-8 py-4 rounded-2xl font-black hover:bg-white transition shadow-lg"
                    >
                        {s.ctaBtn}
                    </Link>
                </div>
            </section>
        </div>
    );
}
