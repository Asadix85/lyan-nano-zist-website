'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from './I18nProvider';

const DUR = [4200, 4400, 4800, 3800, 4800];
const PHN = [1, 1, 9, 26, 120];
const LOAD = [100, 96, 82, 30, 6];
const SPEEDS = [1, 2, 0.5];

const bact = '<rect x="230" y="262" width="180" height="96" rx="48" fill="url(#gBact)" stroke="rgba(255,138,122,.8)" stroke-width="3"/>';
const nucleoid = '<path class="host-dna" d="M268 306 C283 290 298 322 313 306 C328 290 343 322 358 306" stroke="rgba(247,232,203,.5)" stroke-width="3" fill="none" stroke-linecap="round"/>';
const label = (s: string) => `<text x="150" y="66" fill="rgba(247,232,203,.45)" font-size="12" letter-spacing="3" font-weight="700" font-family="Vazirmatn,sans-serif">${s}</text>`;
const miniAt = (x: number, y: number, d: number) => `<g transform="translate(${x},${y})" class="mini-pop" style="animation-delay:${d}ms"><use href="#miniPhage"/></g>`;

const SCENES: (() => string)[] = [
    () => label('01 · ADSORPTION') + bact + nucleoid
        + '<line class="guide" x1="320" y1="40" x2="320" y2="248" stroke="rgba(23,227,212,.5)" stroke-width="1.5"/>'
        + '<circle class="receptor" cx="296" cy="264" r="4" fill="#ffcc66"/><circle class="receptor" cx="320" cy="260" r="4" fill="#ffcc66" style="animation-delay:.3s"/><circle class="receptor" cx="344" cy="264" r="4" fill="#ffcc66" style="animation-delay:.6s"/>'
        + '<g class="s1-phage"><use href="#phageUnit"/></g>',
    () => label('02 · INJECTION') + bact + nucleoid
        + '<g transform="translate(320,84)"><use href="#phageUnit"/><g class="head-empty"><path d="M-14 -18 C-5 -25 5 -11 14 -18 M-14 0 C-5 -7 5 7 14 0" stroke="#0a5252" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>'
        + '<path class="inject-dna" d="M320 62 L320 258 C320 288 348 288 352 310" stroke="#ffcc66" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
        + '<circle cx="320" cy="262" r="6" fill="none" stroke="#ffcc66" stroke-width="2" class="receptor"/>',
    () => {
        let s = label('03 · REPLICATION') + bact + nucleoid + '<g class="phage-ghost" transform="translate(320,84)"><use href="#phageUnit"/></g>';
        [[272, 290], [300, 286], [328, 288], [356, 292], [282, 318], [310, 322], [338, 318], [366, 314], [320, 302]].forEach((p, i) => { s += miniAt(p[0], p[1], 300 + i * 220); });
        return s;
    },
    () => label('04 · LYSIS')
        + '<g class="half-l"><path d="M320 262 H278 A48 48 0 0 0 278 358 H320 Z" fill="url(#gBact)" stroke="rgba(255,138,122,.8)" stroke-width="3"/></g>'
        + '<g class="half-r"><path d="M320 262 H362 A48 48 0 0 1 362 358 H320 Z" fill="url(#gBact)" stroke="rgba(255,138,122,.8)" stroke-width="3"/></g>'
        + '<polyline class="crack" points="320,262 312,286 328,306 314,330 322,358" stroke="#ffcc66" stroke-width="3" fill="none" stroke-linecap="round"/>'
        + '<g class="burst" stroke="#ff8a7a" stroke-width="2.5" stroke-linecap="round">'
        + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return `<line x1="${(320 + 42 * Math.cos(r)).toFixed(1)}" y1="${(310 + 42 * Math.sin(r)).toFixed(1)}" x2="${(320 + 72 * Math.cos(r)).toFixed(1)}" y2="${(310 + 72 * Math.sin(r)).toFixed(1)}"/>`; }).join('')
        + '</g>' + miniAt(288, 296, 700) + miniAt(320, 290, 850) + miniAt(352, 298, 1000) + miniAt(300, 330, 1150) + miniAt(340, 330, 1300),
    () => {
        let s = label('05 · RELEASE') + '<rect x="230" y="262" width="180" height="96" rx="48" fill="none" stroke="rgba(255,138,122,.25)" stroke-width="2.5" stroke-dasharray="7 8"/>';
        [[-150, -120], [150, -110], [-170, 10], [170, 20], [-90, -155], [90, -150], [-60, 80], [60, 85], [-130, -60], [130, -55]].forEach((v, i) => {
            s += `<g class="release-m" style="--dx:${v[0]}px;--dy:${v[1]}px;animation-delay:${i * 140}ms"><g transform="translate(320,306)"><g class="bob" style="animation-delay:${i * 260}ms"><use href="#miniPhage"/></g></g></g>`;
        });
        return s;
    },
];

export default function LyticSimulator() {
    const { t, locale } = useI18n();
    const h = t.home;
    const fmt = (n: number) => new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(n);

    const [stage, setStage] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [speed, setSpeed] = useState(1);
    const [cycle, setCycle] = useState(1);

    const rootRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<SVGGElement>(null);
    const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const st = useRef({ stage: 0, playing: true, speed: 1, elapsed: 0, visible: false, started: false });

    useEffect(() => {
        st.current.stage = stage;
        st.current.playing = playing;
        st.current.speed = speed;
    }, [stage, playing, speed]);

    useLayoutEffect(() => {
        if (sceneRef.current) sceneRef.current.innerHTML = SCENES[stage]();
        barRefs.current.forEach((b, i) => { if (b) b.style.width = i < stage ? '100%' : '0%'; });
    }, [stage]);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
        const root = rootRef.current;
        if (!root) return;
        const io = new IntersectionObserver((es) => {
            st.current.visible = es[0].isIntersecting;
            if (es[0].isIntersecting) st.current.started = true;
        }, { threshold: 0.2 });
        io.observe(root);
        let raf = 0, last = performance.now();
        const loop = (now: number) => {
            const dt = Math.min(50, now - last); last = now;
            const s = st.current;
            if (s.started && s.playing && s.visible && !document.hidden) {
                s.elapsed += dt * s.speed;
                const bar = barRefs.current[s.stage];
                if (bar) bar.style.width = Math.min(100, (s.elapsed / DUR[s.stage]) * 100) + '%';
                if (s.elapsed >= DUR[s.stage]) {
                    s.elapsed = 0;
                    if (s.stage === 4) setCycle((c) => c + 1);
                    setStage((s.stage + 1) % 5);
                }
            }
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => { cancelAnimationFrame(raf); io.disconnect(); };
    }, []);

    const go = (i: number) => { st.current.elapsed = 0; setStage(((i % 5) + 5) % 5); };
    const ctl = 'w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white flex items-center justify-center transition hover:border-brand-glow hover:text-brand-glow hover:-translate-y-0.5';

    return (
        <div ref={rootRef} className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 flex flex-col gap-2.5" role="tablist" aria-label={h.techTitle}>
                {h.simStages.map((s, i) => (
                    <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={stage === i}
                        onClick={() => go(i)}
                        className={`relative flex items-center gap-3.5 text-start px-4 py-3.5 rounded-2xl border overflow-hidden transition w-full ${
                            stage === i ? 'border-brand-glow/55 bg-brand-glow/10 shadow-[0_8px_26px_-10px_rgba(23,227,212,0.25)]' : 'border-white/10 bg-white/[0.03] hover:border-brand-glow/40 hover:bg-brand-glow/5'
                        }`}
                    >
            <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 transition ${stage === i ? 'bg-brand-gold text-brand-deep' : i < stage ? 'bg-brand-glow/20 text-brand-glow' : 'bg-white/10 text-white/60'}`}>
              {fmt(i + 1).padStart(2, locale === 'fa' ? '۰' : '0')}
            </span>
                        <span>
              <b className="block font-extrabold text-[15px] text-white">{s.t}</b>
              <small className="block text-[9px] tracking-[0.22em] text-white/40 font-bold" dir="ltr">{s.en}</small>
            </span>
                        <span ref={(el) => { barRefs.current[i] = el; }} className="absolute bottom-0 start-0 h-[3px] w-0 rounded bg-gradient-to-r from-brand-glow to-brand-gold" />
                    </button>
                ))}
            </div>

            <div className="lg:col-span-8 rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.045] to-brand-deep/50 overflow-hidden">
                <div className="relative" style={{ background: 'radial-gradient(circle at 50% 45%, rgba(0,153,153,.12), transparent 65%)' }}>
                    <span className="absolute top-3.5 end-4 text-[10px] text-white/35 font-medium bg-brand-deep/50 border border-white/10 px-2.5 py-1 rounded-full">{h.simNote}</span>
                    <svg viewBox="0 0 640 440" className="w-full h-auto" role="img" aria-label={h.techTitle}>
                        <defs>
                            <radialGradient id="gAgar" cx="50%" cy="45%"><stop offset="0" stopColor="#0b4a4a" /><stop offset="1" stopColor="#053535" /></radialGradient>
                            <linearGradient id="gBact" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a04038" /><stop offset="1" stopColor="#5c2420" /></linearGradient>
                            <linearGradient id="gHead2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f8585" /><stop offset="1" stopColor="#0a5252" /></linearGradient>
                            <g id="miniPhage">
                                <polygon points="0,-9 8,-4.5 8,4.5 0,9 -8,4.5 -8,-4.5" fill="#17e3d4" stroke="#0b6b6b" strokeWidth="1" />
                                <line x1="0" y1="9" x2="0" y2="18" stroke="#17e3d4" strokeWidth="2.4" />
                                <path d="M0 18 L-6 25 M0 18 L6 25" stroke="#17e3d4" strokeWidth="2" strokeLinecap="round" fill="none" />
                                <circle cx="0" cy="-1" r="2.4" fill="#ffcc66" />
                            </g>
                            <g id="phageUnit">
                                <polygon points="0,-40 27,-24 27,18 0,36 -27,18 -27,-24" fill="url(#gHead2)" stroke="#17e3d4" strokeWidth="2" />
                                <g stroke="#ffcc66" strokeWidth="2.6" strokeLinecap="round" fill="none"><path d="M-14 -18 C-5 -25 5 -11 14 -18" /><path d="M-14 0 C-5 -7 5 7 14 0" /></g>
                                <rect x="-9" y="36" width="18" height="8" rx="3" fill="#0e6d6d" stroke="rgba(23,227,212,.6)" />
                                <rect x="-8" y="44" width="16" height="64" rx="4" fill="#0a5a5a" stroke="rgba(23,227,212,.5)" />
                                <g stroke="rgba(1,42,42,.6)" strokeWidth="2.4"><path d="M-7 56 h14 M-7 68 h14 M-7 80 h14 M-7 92 h14" /></g>
                                <polygon points="-20,108 20,108 26,118 0,126 -26,118" fill="#0e6d6d" stroke="#17e3d4" strokeWidth="1.6" />
                                <g stroke="#17e3d4" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                                    <path d="M-16 112 L-38 138 L-52 168" /><path d="M-8 118 L-18 148 L-24 176" /><path d="M16 112 L38 138 L52 168" /><path d="M8 118 L18 148 L24 176" />
                                </g>
                                <path d="M0 126 L0 178" stroke="rgba(255,204,102,.65)" strokeWidth="2.2" strokeLinecap="round" />
                            </g>
                        </defs>
                        <circle cx="320" cy="220" r="200" fill="url(#gAgar)" stroke="rgba(23,227,212,.3)" strokeWidth="2" />
                        <circle className="dish-ring" cx="320" cy="220" r="188" fill="none" stroke="rgba(23,227,212,.14)" strokeWidth="1.5" strokeDasharray="4 14" />
                        <g fill="rgba(23,227,212,.2)">
                            <circle className="amb" cx="180" cy="130" r="3" /><circle className="amb" cx="470" cy="150" r="2.5" style={{ animationDelay: '1s' }} />
                            <circle className="amb" cx="160" cy="300" r="2.5" style={{ animationDelay: '2s' }} /><circle className="amb" cx="480" cy="310" r="3" style={{ animationDelay: '.5s' }} />
                            <circle className="amb" cx="250" cy="80" r="2" style={{ animationDelay: '1.6s' }} /><circle className="amb" cx="400" cy="90" r="2" style={{ animationDelay: '2.4s' }} />
                        </g>
                        <g ref={sceneRef} />
                    </svg>
                </div>

                <div className="px-6 pt-5 pb-1.5 flex gap-3.5 items-start">
                    <span className="text-3xl font-black text-brand-gold leading-none" dir="ltr">{String(stage + 1).padStart(2, '0')}</span>
                    <div>
                        <div className="font-black text-lg text-white">{h.simStages[stage].t}</div>
                        <p className="text-[13px] text-white/60 font-medium mt-0.5">{h.simStages[stage].d}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 px-6 py-4">
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3">
                        <small className="block text-[10px] text-white/45 font-bold mb-1">{h.simPhage}</small>
                        <b key={`p${stage}-${locale}`} className="text-xl font-black text-brand-glow pop-anim">{fmt(PHN[stage])}</b>
                    </div>
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3">
                        <small className="block text-[10px] text-white/45 font-bold mb-1">{h.simLoad}</small>
                        <b className="text-sm font-black text-[#ff9d8a]">{fmt(LOAD[stage])}{locale === 'fa' ? '٪' : '%'}</b>
                        <div className="h-2 rounded bg-white/10 overflow-hidden mt-1.5">
                            <div className="h-full rounded bg-gradient-to-r from-brand-coral to-[#ff8a7a] transition-all duration-1000" style={{ width: `${LOAD[stage]}%` }} />
                        </div>
                    </div>
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3">
                        <small className="block text-[10px] text-white/45 font-bold mb-1">{h.simCycle}</small>
                        <b key={`c${cycle}-${locale}`} className="text-xl font-black text-brand-gold pop-anim">{fmt(cycle)}</b>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 px-6 pb-6 pt-3.5 border-t border-white/10">
                    <button type="button" className={ctl} onClick={() => go(stage - 1)} aria-label={h.simPrev}>
                        <svg className="w-[18px] h-[18px] rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
                    </button>
                    <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? h.simPause : h.simPlay}
                            className="w-[52px] h-[52px] rounded-2xl bg-brand-gold text-brand-deep flex items-center justify-center transition hover:-translate-y-0.5 hover:scale-105 shadow-[0_8px_22px_-6px_rgba(255,204,102,0.5)]">
                        {playing ? (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1.5" /><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" /></svg>
                        ) : (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
                        )}
                    </button>
                    <button type="button" className={ctl} onClick={() => { if (stage === 4) setCycle((c) => c + 1); go(stage + 1); }} aria-label={h.simNext}>
                        <svg className="w-[18px] h-[18px] rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
                    </button>
                    <button type="button" className={ctl} onClick={() => { setCycle(1); go(0); setPlaying(true); }} aria-label={h.simReplay}>
                        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
                    </button>
                    <button type="button" className={`${ctl} w-auto px-4 font-extrabold text-sm`} onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])} aria-label={h.simSpeed}>
                        {fmt(speed)}×
                    </button>
                    <span className="ms-auto text-xs text-white/50 font-bold">{h.simStageWord} {fmt(stage + 1)} / {fmt(5)}</span>
                </div>
            </div>
        </div>
    );
}