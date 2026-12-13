'use client';
import ParticleField from './ParticleField';
import LogoMark from './LogoMark';

export default function PageHero({
                                     eyebrow, title, accent, intro, children,
                                 }: {
    eyebrow: string; title: string; accent?: string; intro: string; children?: React.ReactNode;
}) {
    return (
        <section
            className="relative bg-brand-deep text-white overflow-hidden"
            style={{ backgroundImage: 'radial-gradient(circle at 85% 12%, rgba(0,153,153,.22), transparent 46%), radial-gradient(circle at 8% 85%, rgba(255,204,102,.09), transparent 40%), repeating-linear-gradient(-18deg, transparent 0, transparent 48px, rgba(23,227,212,.03) 48px, rgba(23,227,212,.03) 49px), linear-gradient(180deg,#012a2a,#003333)' }}
        >
            <ParticleField />
            <div className="aurora-blob animate-drift w-[380px] h-[380px] -top-28 -start-24 bg-brand-cyan/20" />
            <div className="aurora-blob animate-drift-rev w-[300px] h-[300px] bottom-0 -end-20 bg-brand-gold/10" />
            <div className="container mx-auto px-6 pt-32 pb-16 lg:pt-36 lg:pb-20 relative z-10 text-center max-w-3xl">
                <div className="inline-flex items-center gap-2.5 bg-brand-glow/10 text-brand-gold px-4 py-2 rounded-full text-xs font-bold border border-brand-gold/25 backdrop-blur-sm animate-fade-in-up">
                    <LogoMark variant="gold" className="w-[18px] h-[18px]" />
                    {eyebrow}
                </div>
                <h1 className="text-4xl md:text-5xl font-black mt-5 mb-5 leading-tight animate-fade-in-up" style={{ animationDelay: '120ms' }}>
                    {title} {accent && <span className="text-brand-gold">{accent}</span>}
                </h1>
                <p className="text-white/65 text-lg font-medium leading-relaxed animate-fade-in-up" style={{ animationDelay: '240ms' }}>{intro}</p>
                {children && <div className="mt-7 animate-fade-in-up" style={{ animationDelay: '360ms' }}>{children}</div>}
            </div>
        </section>
    );
}