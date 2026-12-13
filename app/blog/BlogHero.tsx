'use client';
import { useI18n } from '../components/I18nProvider';
import LogoMark from '../components/LogoMark';
import DeferredParticles from '../components/DeferredParticles';

export default function BlogHero() {
    const { t } = useI18n();
    const b = t.blog;
    return (
        <section className="relative bg-brand-deep text-white overflow-hidden"
                 style={{ backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(0,153,153,.22), transparent 46%), radial-gradient(circle at 10% 85%, rgba(255,204,102,.09), transparent 40%), repeating-linear-gradient(-18deg, transparent 0, transparent 48px, rgba(23,227,212,.03) 48px, rgba(23,227,212,.03) 49px), linear-gradient(180deg,#012a2a,#003333)' }}>
            <DeferredParticles />
            <div className="aurora-blob animate-drift w-[380px] h-[380px] -top-28 -start-24 bg-brand-cyan/20" />
            <div className="aurora-blob animate-drift-rev w-[300px] h-[300px] bottom-0 -end-20 bg-brand-gold/10" />
            <div className="container mx-auto px-6 pt-32 pb-16 lg:pt-36 lg:pb-20 relative z-10 text-center max-w-3xl">
                <div className="inline-flex items-center gap-2.5 bg-brand-glow/10 text-brand-gold px-4 py-2 rounded-full text-xs font-bold border border-brand-gold/25 backdrop-blur-sm animate-fade-in-up">
                    <LogoMark variant="gold" className="w-[18px] h-[18px]" />
                    {b.eyebrow}
                </div>
                <h1 className="text-4xl md:text-5xl font-black mt-5 mb-5 leading-tight animate-fade-in-up" style={{ animationDelay: '120ms' }}>{b.title}</h1>
                <p className="text-white/65 text-lg font-medium leading-relaxed animate-fade-in-up" style={{ animationDelay: '240ms' }}>{b.intro}</p>
            </div>
        </section>
    );
}