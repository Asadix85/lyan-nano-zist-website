'use client';
import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { getDictionary } from '@/lib/i18n/dictionaries';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const UI = {
    fa: { cardCta: 'درخواست این خدمت', badge: '۴ خط خدمت یکپارچه' },
    en: { cardCta: 'Request this service', badge: '4 integrated service lines' },
};
const ServiceIcons = [
    <svg key="0" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V10l8-6 8 6v11" /><path d="M9 21v-6h6v6" /><path d="M2 10h20" /><path d="M12 4v3" /></svg>,
    <svg key="1" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6.3L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9.3V3" /><path d="M7.5 15h9" /><circle cx="11" cy="17.5" r=".8" fill="currentColor" /><circle cx="14" cy="18.5" r=".6" fill="currentColor" /></svg>,
    <svg key="2" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M7 3c0 4 10 4 10 8s-10 4-10 8" /><path d="M17 3c0 4-10 4-10 8s10 4 10 8" /><path d="M8 6h8M8 18h8M9.5 12h5" /></svg>,
    <svg key="3" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 4 2 9l10 5 10-5-10-5Z" /><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" /><path d="M22 9v5" /></svg>,
];

export default function ServicesPage() {
    const { t, locale } = useI18n();
    const s = t.services ?? getDictionary(locale).services ?? getDictionary('fa').services;
    const L = UI[locale === 'fa' ? 'fa' : 'en'];
    if (!s) return <div className="min-h-[50vh] flex items-center justify-center text-brand-muted">Loading…</div>;
    const items = [
        { title: s.s1Title, desc: s.s1Desc },
        { title: s.s2Title, desc: s.s2Desc },
        { title: s.s3Title, desc: s.s3Desc },
        { title: s.s4Title, desc: s.s4Desc },
    ];
    const steps = [
        { n: '01', title: s.step1, desc: s.step1Desc },
        { n: '02', title: s.step2, desc: s.step2Desc },
        { n: '03', title: s.step3, desc: s.step3Desc },
        { n: '04', title: s.step4, desc: s.step4Desc },
    ];
    const why = [s.why1, s.why2, s.why3];
    const gradients = [
        'bg-gradient-to-br from-[#003333] via-[#004d4d] to-[#009999] text-white',
        'bg-gradient-to-br from-[#F7E8CB] via-white to-[#E8F5F5] text-brand-dark border border-brand-cyan/15',
        'bg-gradient-to-br from-[#009999] via-[#007a7a] to-[#003333] text-white',
        'bg-gradient-to-br from-[#FFCC66]/30 via-[#F7E8CB] to-white text-brand-dark border border-brand-gold/25',
    ];

    return (
        <div className="flex flex-col overflow-hidden">
            <PageHero eyebrow={s.eyebrow} title={s.title} intro={s.intro}>
        <span className="inline-flex items-center gap-2 bg-white/5 border border-white/15 text-white/70 text-xs font-bold px-4 py-2 rounded-full backdrop-blur-sm">
          <i className="w-1.5 h-1.5 rounded-full bg-brand-glow shadow-[0_0_8px_#17e3d4]" />
            {L.badge}
        </span>
            </PageHero>

            {/* SERVICE CARDS */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-6">
                    <Reveal>
                        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
                            {items.map((item, i) => (
                                <div key={i} className={`reveal-child rounded-[2rem] p-8 card-lift relative overflow-hidden group ${gradients[i]}`} style={{ '--rd': `${i * 110}ms` } as React.CSSProperties}>
                                    <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/10 blur-2xl pointer-events-none group-hover:bg-brand-gold/20 transition" />
                                    <div className="relative z-10">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:-rotate-6 group-hover:scale-105 ${i % 2 === 0 ? 'bg-brand-gold/20 text-brand-gold' : 'bg-brand-cyan/12 text-brand-cyan'}`}>
                                            {ServiceIcons[i]}
                                        </div>
                                        <h3 className="text-xl font-black mb-2">{item.title}</h3>
                                        <p className={`text-sm font-medium leading-relaxed mb-5 ${i % 2 === 0 ? 'text-white/75' : 'text-brand-muted'}`}>{item.desc}</p>
                                        <Link href="/?product=general#consultation" className={`inline-flex items-center gap-2 text-sm font-extrabold transition group-hover:gap-3 ${i % 2 === 0 ? 'text-brand-gold' : 'text-brand-cyan'}`}>
                                            {L.cardCta}
                                            <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* PROCESS */}
            <section className="bg-brand-cream py-20" style={{ backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(255,204,102,.16), transparent 42%)' }}>
                <div className="container mx-auto px-6">
                    <Reveal>
                        <div className="text-center mb-12">
                            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{s.howEyebrow}</span>
                            <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{s.howTitle}</h2>
                        </div>
                        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
                            <div className="hidden lg:block absolute top-[26px] inset-x-[10%] h-0.5 bg-gradient-to-r from-brand-cyan to-brand-gold opacity-30" aria-hidden />
                            {steps.map((step, i) => (
                                <div key={i} className="reveal-child relative bg-white rounded-3xl p-6 border border-brand-dark/5 text-center card-lift" style={{ '--rd': `${i * 110}ms` } as React.CSSProperties}>
                                    <div className="w-[52px] h-[52px] mx-auto mb-4 rounded-full bg-brand-dark border-2 border-brand-gold text-brand-gold font-black flex items-center justify-center shadow-[0_0_0_6px_rgba(255,204,102,0.1)] relative z-10">{step.n}</div>
                                    <h3 className="font-black text-brand-dark mb-2">{step.title}</h3>
                                    <p className="text-xs text-brand-muted font-medium leading-relaxed">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* WHY US */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-6 max-w-4xl">
                    <Reveal>
                        <div className="text-center mb-10">
                            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{s.whyEyebrow}</span>
                            <h2 className="text-3xl font-black text-brand-dark">{s.whyTitle}</h2>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-5">
                            {why.map((item, i) => (
                                <div key={i} className="reveal-child bg-brand-soft/60 rounded-2xl p-6 text-center border border-brand-cyan/10 card-lift" style={{ '--rd': `${i * 100}ms` } as React.CSSProperties}>
                                    <div className="w-9 h-9 mx-auto mb-3 rounded-full bg-brand-cyan/15 text-brand-cyan flex items-center justify-center">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <p className="text-sm font-bold text-brand-dark leading-relaxed">{item}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-dark bg-dark-scientific py-16">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-black text-white mb-4">{s.ctaTitle}</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto font-medium">{s.ctaDesc}</p>
                    <Link href="/?product=general#consultation" className="inline-flex btn-shimmer text-brand-deep px-8 py-4 rounded-2xl font-black text-sm hover:-translate-y-0.5 transition shadow-xl shadow-brand-gold/20">{s.ctaBtn}</Link>
                </div>
            </section>
        </div>
    );
}