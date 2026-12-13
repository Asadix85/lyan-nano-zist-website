'use client';
import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { getDictionary } from '@/lib/i18n/dictionaries';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import LogoMark from '../components/LogoMark';

const UI = {
    fa: {
        chips: ['تیم میان‌رشته‌ای', 'همکاری دانشگاهی', 'دانش‌بنیان'],
        capEyebrow: 'توانمندی‌ها', capTitle: 'زیرساختی که به آن تکیه می‌کنیم',
        caps: [
            { t: 'بانک سویه بومی', d: 'جدایه‌های اختصاصی از اقلیم و فرآیندهای ایران' },
            { t: 'آزمایشگاه R&D', d: 'تست تیتر، اختصاصیت و پایداری در ماتریس واقعی' },
            { t: 'اعتبارسنجی میدانی', d: 'اجرای پایلوت روی خط تولید مشتری' },
            { t: 'پشتیبانی مستمر', d: 'پایش دوره‌ای و به‌روزرسانی کوکتل' },
        ],
    },
    en: {
        chips: ['Interdisciplinary team', 'Academic partnerships', 'Knowledge-based'],
        capEyebrow: 'Capabilities', capTitle: 'The infrastructure we rely on',
        caps: [
            { t: 'Native strain bank', d: 'Proprietary isolates from Iranian climates and processes' },
            { t: 'R&D laboratory', d: 'Titer, specificity and stability testing in real matrices' },
            { t: 'Field validation', d: 'Pilots run on the client’s production line' },
            { t: 'Continuous support', d: 'Periodic monitoring and cocktail updates' },
        ],
    },
};
const ValueIcons = [
    <svg key="0" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6.3L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9.3V3" /><path d="M7.5 15h9" /></svg>,
    <svg key="1" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.8.6 1.5 1.6 1.5 2.6h4c0-1 .7-2 1.5-2.6A6 6 0 0 0 12 3Z" /></svg>,
    <svg key="2" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6l8-3Z" /><path d="M9 12l2 2 4-4" /></svg>,
    <svg key="3" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5" /><path d="M8.5 12.5 7 21l5-2.5L17 21l-1.5-8.5" /></svg>,
];
const CapIcons = [
    <svg key="0" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>,
    <svg key="1" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6.3L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9.3V3" /><circle cx="11" cy="17.5" r=".8" fill="currentColor" /></svg>,
    <svg key="2" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></svg>,
    <svg key="3" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 0-10-10" /><path d="M2 12h4l2-5 3 10 2-5h5" /></svg>,
];

export default function AboutPage() {
    const { t, locale } = useI18n();
    const a = t.about ?? getDictionary(locale).about ?? getDictionary('fa').about;
    const L = UI[locale === 'fa' ? 'fa' : 'en'];
    if (!a) return <div className="min-h-[50vh] flex items-center justify-center text-brand-muted">Loading…</div>;
    const values = [
        { title: a.v1Title, description: a.v1Desc },
        { title: a.v2Title, description: a.v2Desc },
        { title: a.v3Title, description: a.v3Desc },
        { title: a.v4Title, description: a.v4Desc },
    ];
    const vStyles = [
        'bg-gradient-to-br from-[#003333] to-[#009999] text-white',
        'bg-gradient-to-br from-[#F7E8CB] to-white text-brand-dark border border-brand-cyan/15',
        'bg-gradient-to-br from-[#009999] to-[#003333] text-white',
        'bg-gradient-to-br from-white to-[#E8F5F5] text-brand-dark border border-brand-dark/5',
    ];

    return (
        <div className="flex flex-col overflow-hidden">
            <PageHero eyebrow={a.eyebrow} title={a.title} accent={a.titleHighlight} intro={a.intro} />

            {/* STORY + MISSION/VISION */}
            <section className="bg-brand-cream py-20 lg:py-24" style={{ backgroundImage: 'radial-gradient(circle at 90% 8%, rgba(255,204,102,.18), transparent 42%)' }}>
                <div className="container mx-auto px-6">
                    <Reveal>
                        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                            <div className="lg:col-span-7 space-y-5">
                                <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase">{a.storyEyebrow}</span>
                                <h2 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight">{a.storyTitle}</h2>
                                <p className="text-brand-muted font-medium leading-relaxed">{a.storyP1}</p>
                                <p className="text-brand-muted font-medium leading-relaxed">{a.storyP2}</p>
                                <div className="flex flex-wrap gap-2.5 pt-2">
                                    {L.chips.map((c, i) => (
                                        <span key={i} className="inline-flex items-center gap-2 bg-white border border-brand-cyan/20 text-brand-cyan text-xs font-extrabold px-4 py-2 rounded-full">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                                            {c}
                    </span>
                                    ))}
                                </div>
                            </div>
                            <div className="lg:col-span-5 flex flex-col gap-5">
                                <div className="reveal-child bg-brand-soft rounded-[2rem] p-8 border border-brand-cyan/15" style={{ '--rd': '0ms' } as React.CSSProperties}>
                                    <h3 className="text-brand-cyan font-black text-lg mb-2 flex items-center gap-2.5">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></svg>
                                        {a.missionTitle}
                                    </h3>
                                    <p className="text-sm text-brand-muted font-medium leading-relaxed">{a.missionText}</p>
                                </div>
                                <div className="reveal-child relative overflow-hidden bg-gradient-to-br from-brand-dark to-[#004d4d] text-white rounded-[2rem] p-8" style={{ '--rd': '140ms' } as React.CSSProperties}>
                                    <div className="absolute -bottom-10 -end-10 w-36 h-36 rounded-full bg-brand-gold/15 blur-2xl" />
                                    <h3 className="text-brand-gold font-black text-lg mb-2 flex items-center gap-2.5 relative z-10">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="2.6" /></svg>
                                        {a.visionTitle}
                                    </h3>
                                    <p className="text-sm text-white/70 font-medium leading-relaxed relative z-10">{a.visionText}</p>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* CAPABILITIES */}
            <section className="bg-brand-dark bg-dark-scientific py-16 lg:py-20 text-white">
                <div className="container mx-auto px-6">
                    <Reveal>
                        <div className="text-center mb-10">
                            <span className="text-brand-glow font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{L.capEyebrow}</span>
                            <h2 className="text-3xl md:text-4xl font-black">{L.capTitle}</h2>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
                            {L.caps.map((c, i) => (
                                <div key={i} className="reveal-child bg-white/[0.04] border border-white/10 rounded-3xl p-6 card-lift hover:border-brand-glow/40" style={{ '--rd': `${i * 100}ms` } as React.CSSProperties}>
                                    <div className="w-11 h-11 rounded-xl bg-brand-glow/15 text-brand-glow flex items-center justify-center mb-4">{CapIcons[i]}</div>
                                    <h3 className="font-black mb-1.5">{c.t}</h3>
                                    <p className="text-white/55 text-sm font-medium leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* VALUES */}
            <section className="bg-brand-paper py-20" style={{ backgroundImage: 'radial-gradient(circle at 8% 15%, rgba(0,153,153,.08), transparent 42%)' }}>
                <div className="container mx-auto px-6">
                    <Reveal>
                        <div className="text-center mb-12">
                            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{a.valuesEyebrow}</span>
                            <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{a.valuesTitle}</h2>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {values.map((v, i) => (
                                <div key={i} className={`reveal-child rounded-3xl p-7 card-lift relative overflow-hidden ${vStyles[i]}`} style={{ '--rd': `${i * 100}ms` } as React.CSSProperties}>
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${i % 2 === 0 ? 'bg-brand-gold/20 text-brand-gold' : 'bg-brand-cyan/12 text-brand-cyan'}`}>{ValueIcons[i]}</div>
                                    <h3 className="font-black mb-2">{v.title}</h3>
                                    <p className={`text-sm font-medium leading-relaxed ${i % 2 === 0 ? 'text-white/70' : 'text-brand-muted'}`}>{v.description}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-dark bg-dark-scientific py-16">
                <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl">
                    <div className="flex items-center gap-4">
                        <LogoMark className="w-14 h-14" />
                        <div>
                            <h2 className="text-xl md:text-2xl font-black text-white">{a.ctaTitle}</h2>
                            <p className="text-white/55 text-sm font-medium mt-1">{a.ctaDesc}</p>
                        </div>
                    </div>
                    <Link href="/contact" className="btn-shimmer text-brand-deep px-8 py-4 rounded-2xl font-black text-sm hover:-translate-y-0.5 transition shadow-xl shadow-brand-gold/20 whitespace-nowrap">{a.ctaBtn}</Link>
                </div>
            </section>
        </div>
    );
}