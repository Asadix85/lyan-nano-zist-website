'use client';
import { useEffect, useRef, useState } from 'react';

const T = {
    fa: {
        eyebrow: 'فناوری اختصاصی', title: 'چرخهٔ لیتیک، با اسکرولِ شما',
        lead: 'پنج مرحله؛ با پایین رفتن صفحه جلو می‌رود و با بالا رفتن برمی‌گردد.',
        phage: 'فاژهای فعال', load: 'بار باکتریایی', stage: 'مرحله',
        stages: [
            { t: 'اتصال', en: 'ADSORPTION', d: 'فاژ فقط به گیرندهٔ سویهٔ هدف می‌چسبد؛ باکتری‌های مفید دیده نمی‌شوند.' },
            { t: 'تزریق', en: 'INJECTION', d: 'ژنوم فاژ از کانال دُم وارد سلول میزبان می‌شود.' },
            { t: 'تکثیر', en: 'REPLICATION', d: 'سلول به کارخانهٔ فاژسازی تبدیل می‌شود؛ ده‌ها نسخهٔ تازه اسمبل می‌شود.' },
            { t: 'لیز', en: 'LYSIS', d: 'آنزیم‌ها دیواره را می‌شکنند؛ سلول متلاشی و بار باکتریایی سقوط می‌کند.' },
            { t: 'رهاسازی', en: 'RELEASE', d: 'فاژهای تازه آزاد می‌شوند؛ چرخهٔ خودتکثیر ادامه پیدا می‌کند.' },
        ],
    },
    en: {
        eyebrow: 'Proprietary technology', title: 'The lytic cycle, scrubbed by your scroll',
        lead: 'Five stages; scroll down to advance, scroll up to rewind.',
        phage: 'Active phages', load: 'Bacterial load', stage: 'Stage',
        stages: [
            { t: 'Adsorption', en: 'ADSORPTION', d: 'The phage binds only the target strain receptor; beneficial bacteria go untouched.' },
            { t: 'Injection', en: 'INJECTION', d: 'The phage genome enters the host cell through the tail channel.' },
            { t: 'Replication', en: 'REPLICATION', d: 'The cell becomes a phage factory; dozens of new particles assemble.' },
            { t: 'Lysis', en: 'LYSIS', d: 'Enzymes break the wall; the cell bursts and bacterial load collapses.' },
            { t: 'Release', en: 'RELEASE', d: 'Fresh phages are released; the self-amplifying cycle continues.' },
        ],
    },
};
const PHN = [1, 1, 9, 26, 120];
const LOAD = [100, 96, 82, 30, 6];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export default function LyticScroll({ locale }: { locale: 'fa' | 'en' }) {
    const L = T[locale];
    const wrap = useRef<HTMLDivElement>(null);
    const [p, setP] = useState(0);
    const fmt = (n: number) => new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(n);

    useEffect(() => {
        let raf = 0, queued = false;
        const read = () => {
            queued = false;
            const el = wrap.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            const total = r.height - window.innerHeight;
            setP(clamp((-r.top) / Math.max(1, total)));
        };
        const onScroll = () => { if (!queued) { queued = true; raf = requestAnimationFrame(read); } };
        read();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
    }, []);

    const idx = Math.min(4, Math.floor(p * 5));
    const lt = clamp(p * 5 - idx);
    const e = ease(lt);
    const dockY = 84, startY = -110;
    const phageY = idx === 0 ? startY + (dockY - startY) * e : dockY;
    const phageOp = idx === 0 ? clamp(lt * 3) : idx >= 2 ? 0.28 : 1;
    const dnaLen = 300;
    const dnaOff = idx < 1 ? dnaLen : idx === 1 ? dnaLen * (1 - e) : 0;
    const hostOp = idx < 2 ? 1 : idx === 2 ? 1 - e : 0.08;
    const split = idx === 3 ? e : idx > 3 ? 1 : 0;
    const rel = idx === 4 ? e : 0;
    const minis = idx < 2 ? 0 : idx === 2 ? e : 1;
    const load = LOAD[idx] + ((idx < 4 ? LOAD[idx + 1] : LOAD[4]) - LOAD[idx]) * e;
    const count = Math.round(PHN[idx] + ((idx < 4 ? PHN[idx + 1] : PHN[4]) - PHN[idx]) * e);

    const miniPos = [[272, 290], [300, 286], [328, 288], [356, 292], [282, 318], [310, 322], [338, 318], [366, 314], [320, 302]];
    const vecs = [[-150, -120], [150, -110], [-170, 10], [170, 20], [-90, -155], [90, -150], [-60, 80], [60, 85], [-130, -60]];

    return (
        <section id="lytic" ref={wrap} className="relative scroll-mt-24" style={{ height: '300vh' }}>
            <div className="sticky top-[72px] h-[calc(100svh-72px)] flex items-center">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-6">
                        <span className="lab-eyebrow justify-center">{L.eyebrow}</span>
                        <h2 className="text-2xl md:text-4xl font-black text-white mt-3">{L.title}</h2>
                        <p className="text-white/55 text-sm font-medium mt-2">{L.lead}</p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-5 items-start max-w-6xl mx-auto">
                        <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pop-scroll pb-1">
                            {L.stages.map((s, i) => (
                                <div key={s.en} className={`relative shrink-0 lg:shrink flex items-center gap-3 px-4 py-3 rounded-2xl border overflow-hidden transition ${i === idx ? 'border-brand-glow/55 bg-brand-glow/10' : 'border-white/10 bg-white/[0.03]'}`}>
                                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${i === idx ? 'bg-brand-gold text-brand-deep' : i < idx ? 'bg-brand-glow/20 text-brand-glow' : 'bg-white/10 text-white/50'}`}>{fmt(i + 1)}</span>
                                    <span className="min-w-0">
                    <b className="block text-white text-sm font-extrabold whitespace-nowrap">{s.t}</b>
                    <small className="block text-[8px] tracking-[0.2em] text-white/40 font-bold" dir="ltr">{s.en}</small>
                  </span>
                                    <span className="absolute bottom-0 start-0 h-[3px] bg-gradient-to-r from-brand-glow to-brand-gold"
                                          style={{ width: `${i < idx ? 100 : i === idx ? lt * 100 : 0}%` }} />
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-8 glass-dark rounded-[28px] overflow-hidden">
                            <svg viewBox="0 0 640 440" className="w-full h-auto" role="img" aria-label={L.stages[idx].t}>
                                <defs>
                                    <radialGradient id="lAgar" cx="50%" cy="45%"><stop offset="0" stopColor="#0b4a4a" /><stop offset="1" stopColor="#053535" /></radialGradient>
                                    <linearGradient id="lBact" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a04038" /><stop offset="1" stopColor="#5c2420" /></linearGradient>
                                    <linearGradient id="lHead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f8585" /><stop offset="1" stopColor="#0a5252" /></linearGradient>
                                    <g id="lMini">
                                        <polygon points="0,-9 8,-4.5 8,4.5 0,9 -8,4.5 -8,-4.5" fill="#17e3d4" stroke="#0b6b6b" strokeWidth="1" />
                                        <line x1="0" y1="9" x2="0" y2="18" stroke="#17e3d4" strokeWidth="2.4" />
                                        <path d="M0 18 L-6 25 M0 18 L6 25" stroke="#17e3d4" strokeWidth="2" strokeLinecap="round" fill="none" />
                                        <circle cx="0" cy="-1" r="2.4" fill="#ffcc66" />
                                    </g>
                                    <g id="lUnit">
                                        <polygon points="0,-40 27,-24 27,18 0,36 -27,18 -27,-24" fill="url(#lHead)" stroke="#17e3d4" strokeWidth="2" />
                                        <g stroke="#ffcc66" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity={idx >= 1 ? 0.15 : 1}>
                                            <path d="M-14 -18 C-5 -25 5 -11 14 -18" /><path d="M-14 0 C-5 -7 5 7 14 0" />
                                        </g>
                                        <rect x="-9" y="36" width="18" height="8" rx="3" fill="#0e6d6d" stroke="rgba(23,227,212,.6)" />
                                        <rect x="-8" y="44" width="16" height="64" rx="4" fill="#0a5a5a" stroke="rgba(23,227,212,.5)" />
                                        <polygon points="-20,108 20,108 26,118 0,126 -26,118" fill="#0e6d6d" stroke="#17e3d4" strokeWidth="1.6" />
                                        <g stroke="#17e3d4" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                                            <path d="M-16 112 L-38 138 L-52 168" /><path d="M-8 118 L-18 148 L-24 176" /><path d="M16 112 L38 138 L52 168" /><path d="M8 118 L18 148 L24 176" />
                                        </g>
                                    </g>
                                </defs>

                                <circle cx="320" cy="220" r="200" fill="url(#lAgar)" stroke="rgba(23,227,212,.3)" strokeWidth="2" />
                                <circle className="dish-ring" cx="320" cy="220" r="188" fill="none" stroke="rgba(23,227,212,.14)" strokeWidth="1.5" strokeDasharray="4 14" />
                                <text x="150" y="66" fill="rgba(247,232,203,.45)" fontSize="12" letterSpacing="3" fontWeight="700">{`0${idx + 1} · ${L.stages[idx].en}`}</text>

                                <g opacity={idx >= 3 ? 0.35 : 1}>
                                    <g style={{ transform: `translate(${-26 * split}px, ${8 * split}px) rotate(${-7 * split}deg)`, transformOrigin: '320px 310px' }}>
                                        <path d="M320 262 H278 A48 48 0 0 0 278 358 H320 Z" fill="url(#lBact)" stroke="rgba(255,138,122,.8)" strokeWidth="3" />
                                    </g>
                                    <g style={{ transform: `translate(${26 * split}px, ${8 * split}px) rotate(${7 * split}deg)`, transformOrigin: '320px 310px' }}>
                                        <path d="M320 262 H362 A48 48 0 0 1 362 358 H320 Z" fill="url(#lBact)" stroke="rgba(255,138,122,.8)" strokeWidth="3" />
                                    </g>
                                </g>
                                <path d="M268 306 C283 290 298 322 313 306 C328 290 343 322 358 306" stroke="rgba(247,232,203,.5)" strokeWidth="3" fill="none" strokeLinecap="round" opacity={hostOp} />

                                {idx === 0 && (
                                    <g>
                                        <line x1="320" y1="40" x2="320" y2="248" stroke="rgba(23,227,212,.45)" strokeWidth="1.5" strokeDasharray="5 7" opacity={1 - e} />
                                        {[296, 320, 344].map((x, i) => (
                                            <circle key={x} cx={x} cy={x === 320 ? 260 : 264} r={4 + Math.sin(p * 40 + i) * 1.2} fill="#ffcc66" opacity={0.5 + 0.5 * Math.abs(Math.sin(p * 30 + i))} />
                                        ))}
                                    </g>
                                )}

                                <g transform={`translate(320 ${phageY})`} opacity={phageOp}><use href="#lUnit" /></g>

                                {idx >= 1 && (
                                    <path d="M320 62 L320 258 C320 288 348 288 352 310" stroke="#ffcc66" strokeWidth="3.4" fill="none" strokeLinecap="round"
                                          strokeDasharray={dnaLen} strokeDashoffset={dnaOff} opacity={idx >= 3 ? 0.2 : 1} />
                                )}

                                {miniPos.map((m, i) => {
                                    const local = clamp(minis * miniPos.length - i);
                                    if (local <= 0) return null;
                                    const v = vecs[i];
                                    return (
                                        <g key={i} opacity={local}
                                           style={{ transform: `translate(${m[0] + v[0] * rel}px, ${m[1] + v[1] * rel}px) scale(${0.4 + 0.6 * local})`, transformOrigin: '0 0' }}>
                                            <use href="#lMini" />
                                        </g>
                                    );
                                })}

                                {idx === 3 && (
                                    <g opacity={clamp(lt * 2)}>
                                        <polyline points="320,262 312,286 328,306 314,330 322,358" stroke="#ffcc66" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="120" strokeDashoffset={120 * (1 - e)} />
                                        <g stroke="#ff8a7a" strokeWidth="2.5" strokeLinecap="round" opacity={1 - e}>
                                            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
                                                const r = (a * Math.PI) / 180, r1 = 42 + 30 * e, r2 = 72 + 40 * e;
                                                return <line key={a} x1={320 + r1 * Math.cos(r)} y1={310 + r1 * Math.sin(r)} x2={320 + r2 * Math.cos(r)} y2={310 + r2 * Math.sin(r)} />;
                                            })}
                                        </g>
                                    </g>
                                )}
                            </svg>

                            <div className="px-5 pb-5 pt-1">
                                <div className="flex gap-3 items-start mb-4">
                                    <span className="text-3xl font-black text-brand-gold leading-none" dir="ltr">{String(idx + 1).padStart(2, '0')}</span>
                                    <div>
                                        <div className="font-black text-white">{L.stages[idx].t}</div>
                                        <p className="text-[13px] text-white/60 font-medium mt-0.5">{L.stages[idx].d}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-2.5">
                                    <div className="bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5">
                                        <small className="block text-[9px] text-white/45 font-bold mb-0.5">{L.phage}</small>
                                        <b className="text-lg font-black text-brand-glow">{fmt(count)}</b>
                                    </div>
                                    <div className="bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5">
                                        <small className="block text-[9px] text-white/45 font-bold mb-0.5">{L.load}</small>
                                        <b className="text-sm font-black text-[#ff9d8a]">{fmt(Math.round(load))}{locale === 'fa' ? '٪' : '%'}</b>
                                        <div className="h-1.5 rounded bg-white/10 overflow-hidden mt-1">
                                            <div className="h-full rounded bg-gradient-to-r from-brand-coral to-[#ff8a7a]" style={{ width: `${load}%` }} />
                                        </div>
                                    </div>
                                    <div className="bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5">
                                        <small className="block text-[9px] text-white/45 font-bold mb-0.5">{L.stage}</small>
                                        <b className="text-lg font-black text-brand-gold">{fmt(idx + 1)}<span className="text-white/30 text-xs"> / {fmt(5)}</span></b>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}