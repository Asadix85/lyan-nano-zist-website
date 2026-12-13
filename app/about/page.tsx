'use client';

import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { getDictionary } from '@/lib/i18n/dictionaries';

export default function AboutPage() {
    const { t, locale } = useI18n();
    const a = t.about ?? getDictionary(locale).about ?? getDictionary('fa').about;
    if (!a) {
        return <div className="min-h-[50vh] flex items-center justify-center text-brand-muted">Loading…</div>;
    }

    const values = [
        { title: a.v1Title, description: a.v1Desc },
        { title: a.v2Title, description: a.v2Desc },
        { title: a.v3Title, description: a.v3Desc },
        { title: a.v4Title, description: a.v4Desc },
    ];

    return (
        <div className="flex flex-col overflow-hidden">
            <section className="relative bg-brand-dark bg-dark-scientific text-white py-20 lg:py-28">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-brand-gold font-bold text-sm tracking-widest uppercase mb-4">
              {a.eyebrow}
            </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                            {a.title} <span className="text-brand-cyan">{a.titleHighlight}</span>
                        </h1>
                        <p className="text-white/70 text-lg leading-relaxed font-medium max-w-2xl mx-auto">
                            {a.intro}
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-white py-20 lg:py-28">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div className="space-y-6">
                            <span className="text-brand-cyan font-bold text-sm tracking-widest uppercase">{a.storyEyebrow}</span>
                            <h2 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight">{a.storyTitle}</h2>
                            <p className="text-brand-muted text-base leading-relaxed font-medium">{a.storyP1}</p>
                            <p className="text-brand-muted text-base leading-relaxed font-medium">{a.storyP2}</p>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-5">
                            <div className="bg-brand-soft rounded-3xl p-7 border border-brand-cyan/10">
                                <h3 className="text-brand-cyan font-black text-lg mb-2">{a.missionTitle}</h3>
                                <p className="text-sm text-brand-muted font-medium leading-relaxed">{a.missionText}</p>
                            </div>
                            <div className="bg-brand-dark text-white rounded-3xl p-7">
                                <h3 className="text-brand-gold font-black text-lg mb-2">{a.visionTitle}</h3>
                                <p className="text-sm text-white/70 font-medium leading-relaxed">{a.visionText}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-brand-cream py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <span className="text-brand-cyan font-bold text-sm tracking-widest uppercase mb-2 block">{a.valuesEyebrow}</span>
                        <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{a.valuesTitle}</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {values.map((v, i) => {
                            const styles = [
                                'bg-gradient-to-br from-[#003333] to-[#009999] text-white',
                                'bg-gradient-to-br from-[#F7E8CB] to-white text-brand-dark border border-brand-cyan/15',
                                'bg-gradient-to-br from-[#009999] to-[#003333] text-white',
                                'bg-gradient-to-br from-white to-[#E8F5F5] text-brand-dark border border-brand-dark/5',
                            ];
                            const desc = i % 2 === 0 ? 'text-white/70' : 'text-brand-muted';
                            return (
                                <div key={i} className={`rounded-3xl p-6 card-lift relative overflow-hidden ${styles[i % 4]}`}>
                                    <h3 className="font-black mb-2">{v.title}</h3>
                                    <p className={`text-sm font-medium leading-relaxed ${desc}`}>{v.description}</p>
                                </div>
                            );})}
                    </div>
                </div>
            </section>

            <section className="bg-brand-dark bg-dark-scientific py-16">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-black text-white mb-4">{a.ctaTitle}</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto font-medium">{a.ctaDesc}</p>
                    <Link
                        href="/contact"
                        className="inline-flex bg-brand-gold text-brand-dark px-8 py-4 rounded-2xl font-black hover:bg-white transition shadow-lg"
                    >
                        {a.ctaBtn}
                    </Link>
                </div>
            </section>
        </div>
    );
}
