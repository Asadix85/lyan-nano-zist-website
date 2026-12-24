'use client';
import { useEffect, useRef } from 'react';
import { useI18n } from './I18nProvider';

export default function PhageVisual() {
    const { t } = useI18n();
    const wrapRef = useRef<HTMLDivElement>(null);
    const tiltRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const tilt = tiltRef.current;
        if (!wrap || !tilt) return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let tx = 0;
        let ty = 0;
        let cx = 0;
        let cy = 0;
        let raf = 0;

        const onMove = (e: PointerEvent) => {
            const r = wrap.getBoundingClientRect();
            ty = ((e.clientX - r.left) / r.width - 0.5) * 13;
            tx = -((e.clientY - r.top) / r.height - 0.5) * 11;
        };
        const onLeave = () => {
            tx = 0;
            ty = 0;
        };
        const loop = () => {
            cx += (tx - cx) * 0.08;
            cy += (ty - cy) * 0.08;
            tilt.style.transform = `rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
            raf = requestAnimationFrame(loop);
        };

        wrap.addEventListener('pointermove', onMove);
        wrap.addEventListener('pointerleave', onLeave);
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            wrap.removeEventListener('pointermove', onMove);
            wrap.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <div ref={wrapRef} className="relative" style={{ perspective: '950px' }}>
            <div ref={tiltRef} className="relative w-[290px] h-[400px] sm:w-[360px] sm:h-[470px]" style={{ transformStyle: 'preserve-3d' }}>
                <div className="absolute top-[4%] inset-x-0 mx-auto w-[88%] aspect-square rounded-[26%] border-2 border-brand-glow/20 animate-spin-slow pointer-events-none" style={{ animationDuration: '60s' }} />
                <div className="absolute top-[10%] inset-x-0 mx-auto w-[76%] aspect-square rounded-[24%] border border-brand-gold/20 animate-spin-reverse pointer-events-none" style={{ animationDuration: '46s' }} />
                <div className="absolute inset-0 animate-float">
                    <svg viewBox="0 0 420 540" role="img" aria-label={t.home.phageName} className="w-full h-full">
                        <defs>
                            <linearGradient id="hHead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f8585" /><stop offset="1" stopColor="#053f3f" /></linearGradient>
                            <linearGradient id="hTail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e6d6d" /><stop offset="1" stopColor="#064a4a" /></linearGradient>
                            <filter id="hGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                        </defs>
                        <g filter="url(#hGlow)">
                            <polygon points="210,86 268,120 268,186 210,222 152,186 152,120" fill="url(#hHead)" stroke="#17e3d4" strokeWidth="2.5" />
                            <g stroke="rgba(23,227,212,.3)" strokeWidth="1.4"><path d="M210 86 L210 154 M268 120 L210 154 M268 186 L210 154 M210 222 L210 154 M152 186 L210 154 M152 120 L210 154" /></g>
                            <g className="dna" stroke="#ffcc66" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity=".92">
                                <path d="M184 126 C198 116 222 136 236 126" /><path d="M184 150 C198 140 222 160 236 150" /><path d="M184 174 C198 164 222 184 236 174" />
                            </g>
                            <rect x="196" y="222" width="28" height="14" rx="4" fill="#0e6d6d" stroke="rgba(23,227,212,.6)" strokeWidth="1.5" />
                            <rect x="199" y="236" width="22" height="118" rx="6" fill="url(#hTail)" stroke="rgba(23,227,212,.55)" strokeWidth="1.5" />
                            <g stroke="rgba(1,42,42,.6)" strokeWidth="3"><path d="M200 252 h20 M200 266 h20 M200 280 h20 M200 294 h20 M200 308 h20 M200 322 h20 M200 336 h20" /></g>
                            <line x1="210" y1="238" x2="210" y2="352" stroke="rgba(255,204,102,.5)" strokeWidth="3" />
                            <polygon points="186,354 234,354 246,368 210,380 174,368" fill="#0e6d6d" stroke="#17e3d4" strokeWidth="2" />
                        </g>
                        <g stroke="#17e3d4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".9">
                            <path className="leg" d="M182 362 L142 402 L112 462" />
                            <path className="leg leg-2" d="M190 368 L166 416 L146 470" />
                            <path className="leg leg-3" d="M200 372 L192 424 L184 476" />
                            <path className="leg leg-4" d="M238 362 L278 402 L308 462" />
                            <path className="leg leg-5" d="M230 368 L254 416 L274 470" />
                            <path className="leg leg-6" d="M220 372 L228 424 L236 476" />
                        </g>
                        <g stroke="rgba(255,204,102,.6)" strokeWidth="2" strokeLinecap="round"><path d="M210 380 L196 430 M210 380 L210 436 M210 380 L224 430" /></g>
                    </svg>
                </div>
                <div className="absolute top-[13%] start-[-4%] flex items-center gap-2 bg-brand-deep/75 border border-brand-glow/35 text-brand-cream text-[11px] font-bold px-3.5 py-2 rounded-full backdrop-blur-md shadow-xl animate-float whitespace-nowrap z-10">
                    <i className="w-1.5 h-1.5 rounded-full bg-brand-gold shadow-[0_0_10px_#ffcc66]" />{t.home.heroChip1}
                </div>
                <div className="absolute bottom-[24%] end-[-3%] flex items-center gap-2 bg-brand-deep/75 border border-brand-glow/35 text-brand-cream text-[11px] font-bold px-3.5 py-2 rounded-full backdrop-blur-md shadow-xl animate-float whitespace-nowrap z-10" style={{ animationDelay: '1.4s' }}>
                    <i className="w-1.5 h-1.5 rounded-full bg-brand-gold shadow-[0_0_10px_#ffcc66]" />{t.home.heroChip2}
                </div>
            </div>
            <div className="text-center mt-2">
                <b className="block text-[10px] tracking-[0.22em] text-brand-glow/75 font-bold">BACTERIOPHAGE · T4-LIKE SCHEMATIC</b>
                <span className="text-[11px] text-white/40">{t.home.heroModelNote}</span>
            </div>
        </div>
    );
}