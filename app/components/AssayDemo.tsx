'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useI18n } from './I18nProvider';
import Select from './Select';

const UI = {
    fa: {
        eyebrow: 'دموی زندهٔ کیت', title: 'PhageParvar™ را همین‌جا اجرا کنید',
        lead: 'یک نمونهٔ فرضی انتخاب کنید، تیتر فاژ و آستانه را تنظیم کنید و ببینید کیت چگونه آلودگی هدف را در کمتر از ۶ ساعت آشکار می‌کند. این شبیه‌سازی آموزشی است.',
        sample: 'نمونه', pathogen: 'پاتوژن هدف', scenario: 'وضعیت نمونه', pos: 'آلوده', neg: 'سالم',
        titer: 'تیتر فاژ (PFU/mL)', threshold: 'آستانهٔ تشخیص', speed: 'سرعت پخش', ghost: 'پیش‌نمایش منحنی کامل',
        run: 'اجرای تست', pause: 'توقف', replay: 'اجرای دوباره', reset: 'بازنشانی', random: 'نمونهٔ تصادفی', report: 'دانلود گزارش تست',
        clock: 'ساعت', of: 'از', signal: 'سیگنال فلورسانس', control: 'کنترل منفی', thresholdLabel: 'آستانه',
        stages: ['اتصال فاژ', 'تکثیر', 'لیز', 'صدور سیگنال'],
        running: 'در حال انکوباسیون…', posResult: 'آلودگی هدف تأیید شد', negResult: 'عاری از آلودگی هدف',
        detectedAt: 'زمان تشخیص', load: 'بار تخمینی', notDetected: 'زیر حد تشخیص',
        posNote: 'سیگنال از آستانه عبور کرد؛ اقدام اصلاحی و تست تأییدی توصیه می‌شود.',
        negNote: 'سیگنال زیر آستانه ماند؛ نمونه با هدفِ انتخابی آلوده نیست.',
        cta: 'درخواست پایلوت روی نمونهٔ واقعی', hours: 'ساعت',
        samples: ['شیر خام', 'ماست', 'دوغ', 'سواب سطح'], pathogens: ['سالمونلا', 'لیستریا', 'E. coli'],
        reportTitle: 'گزارش شبیه‌سازی تست — PhageParvar™', note: 'شبیه‌سازی آموزشی؛ جایگزین تست آزمایشگاهی نیست.',
    },
    en: {
        eyebrow: 'Live kit demo', title: 'Run PhageParvar™ right here',
        lead: 'Pick a virtual sample, tune phage titer and threshold, and watch the kit reveal target contamination in under 6 hours. Educational simulation.',
        sample: 'Sample', pathogen: 'Target pathogen', scenario: 'Sample status', pos: 'Contaminated', neg: 'Clean',
        titer: 'Phage titer (PFU/mL)', threshold: 'Detection threshold', speed: 'Playback speed', ghost: 'Preview full curve',
        run: 'Run test', pause: 'Pause', replay: 'Run again', reset: 'Reset', random: 'Random sample', report: 'Download test report',
        clock: 'Hour', of: 'of', signal: 'Fluorescence signal', control: 'Negative control', thresholdLabel: 'Threshold',
        stages: ['Phage binding', 'Replication', 'Lysis', 'Signal output'],
        running: 'Incubating…', posResult: 'Target contamination confirmed', negResult: 'No target contamination',
        detectedAt: 'Detection time', load: 'Estimated load', notDetected: 'Below detection limit',
        posNote: 'Signal crossed the threshold; corrective action and confirmatory testing recommended.',
        negNote: 'Signal stayed below threshold; sample is clean for the selected target.',
        cta: 'Request a pilot on your real sample', hours: 'hrs',
        samples: ['Raw milk', 'Yogurt', 'Doogh', 'Surface swab'], pathogens: ['Salmonella', 'Listeria', 'E. coli'],
        reportTitle: 'Assay simulation report — PhageParvar™', note: 'Educational simulation; not a substitute for lab testing.',
    },
};

const SAMPLE_IDS = ['milk', 'yogurt', 'doogh', 'swab'];
const PATH_IDS = ['sal', 'lis', 'eco'];
const PATH_PROFILE: Record<string, { offset: number; load: string }> = {
    sal: { offset: 0, load: '10³ CFU/mL' },
    lis: { offset: 0.35, load: '10²–10³ CFU/mL' },
    eco: { offset: -0.25, load: '10³–10⁴ CFU/mL' },
};

const N = 121;
const X = (t: number) => 40 + (t / 6) * 560;
const Y = (s: number) => 260 - (s / 100) * 220;

function sigmoidCurve(amp: number, t50: number, seed: number) {
    const pts: number[] = [];
    for (let i = 0; i < N; i++) {
        const t = (i / (N - 1)) * 6;
        const val = 4 + amp / (1 + Math.exp(-(t - t50) / 0.42)) + 1.1 * Math.sin(t * 7 + seed);
        pts.push(Math.max(0, Math.min(100, val)));
    }
    return pts;
}

function baselineNoise(seed: number) {
    const pts: number[] = [];
    for (let i = 0; i < N; i++) {
        const t = (i / (N - 1)) * 6;
        const val = 5.5 + 1.2 * Math.sin(t * 4.5 + seed) + 0.5 * Math.cos(t * 11);
        pts.push(Math.max(1, Math.min(14, val)));
    }
    return pts;
}

const toPoly = (pts: number[], upTo: number) =>
    pts.slice(0, upTo + 1).map((s, i) => `${X((i / (N - 1)) * 6).toFixed(1)},${Y(s).toFixed(1)}`).join(' ');

export default function AssayDemo() {
    const { locale } = useI18n();
    const L = UI[locale === 'fa' ? 'fa' : 'en'];
    const fmt = (n: number) => new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: 1 }).format(n);

    const [sample, setSample] = useState('milk');
    const [pathogen, setPathogen] = useState('sal');
    const [scenario, setScenario] = useState<'pos' | 'neg'>('pos');
    const [titer, setTiter] = useState(7);
    const [threshold, setThreshold] = useState(45);
    const [speed, setSpeed] = useState(2);
    const [ghost, setGhost] = useState(false);
    const [t, setT] = useState(0);
    const [running, setRunning] = useState(false);
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mq.matches);
        const onChange = () => setReduced(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const st = useRef({ t: 0, running: false, speed: 2 });
    useEffect(() => { st.current = { t, running, speed }; }, [t, running, speed]);
    useEffect(() => { setT(0); setRunning(false); }, [sample, pathogen, scenario, titer, threshold]);

    const profile = PATH_PROFILE[pathogen] ?? PATH_PROFILE.sal;
    const t50 = Math.max(1.2, Math.min(4.6, 3.6 - (titer - 6) * 0.55 + profile.offset));
    const signalPts = useMemo(
        () => (scenario === 'pos'
            ? sigmoidCurve(84, t50, SAMPLE_IDS.indexOf(sample) + PATH_IDS.indexOf(pathogen))
            : baselineNoise(SAMPLE_IDS.indexOf(sample) + 2)),
        [scenario, t50, sample, pathogen]
    );
    const controlPts = useMemo(() => baselineNoise(9), []);
    const detection = useMemo(() => {
        for (let i = 0; i < N; i++) if (signalPts[i] >= threshold) return (i / (N - 1)) * 6;
        return null;
    }, [signalPts, threshold]);

    useEffect(() => {
        let raf = 0;
        let last = performance.now();
        const loop = (now: number) => {
            const dt = Math.min(50, now - last);
            last = now;
            const s = st.current;
            if (s.running && !document.hidden) {
                const next = Math.min(6, s.t + (dt / 1000) * 0.5 * s.speed);
                setT(next);
                if (next >= 6) setRunning(false);
            }
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
    }, []);

    const idx = Math.min(N - 1, Math.round((t / 6) * (N - 1)));
    const cur = signalPts[idx];
    const done = t >= 6;
    const positive = detection !== null && t >= detection;
    const stageIdx = t < 1 ? 0 : t < 2.5 ? 1 : t < 4 ? 2 : 3;

    const start = () => {
        if (done) setT(0);
        if (reduced) { setT(6); setRunning(false); return; }
        setRunning(true);
    };

    const randomize = () => {
        setSample(SAMPLE_IDS[Math.floor(Math.random() * 4)]);
        setPathogen(PATH_IDS[Math.floor(Math.random() * 3)]);
        setScenario(Math.random() < 0.6 ? 'pos' : 'neg');
        setTiter(6 + Math.round(Math.random() * 4) / 2);
        setThreshold(30 + Math.round(Math.random() * 6) * 5);
    };

    const download = () => {
        const dir = locale === 'fa' ? 'rtl' : 'ltr';
        const rows = Array.from({ length: 13 }, (_, i) => {
            const h = i * 0.5;
            const s = signalPts[Math.round((h / 6) * (N - 1))];
            return `<tr><td>${fmt(h)}</td><td>${fmt(s)}%</td></tr>`;
        }).join('');
        const statusClass = !done ? 'pending' : positive ? 'pos' : 'neg';
        const statusText = !done ? L.running : positive ? L.posResult : L.negResult;
        const loadText = done && positive ? `${profile.load} (${L.samples[SAMPLE_IDS.indexOf(sample)]})` : L.notDetected;

        const html = `<!DOCTYPE html><html lang="${locale}" dir="${dir}"><head><meta charset="UTF-8"><title>${L.reportTitle}</title><style>body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#f7e8cb;color:#012a2a;max-width:680px;margin:40px auto;padding:24px;line-height:1.8}header{background:#003333;color:#f7e8cb;border-radius:20px;padding:26px;margin-bottom:22px}header small{color:#17e3d4;letter-spacing:.2em;font-weight:700}h1{margin:6px 0 0;font-size:1.3rem}table{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;margin-bottom:18px}td,th{padding:10px 14px;border-bottom:1px solid #e8f5f5;text-align:start}td:first-child{font-weight:700;color:#007a7a}.r{display:inline-block;font-weight:900;padding:6px 18px;border-radius:99px;margin:8px 0 16px}.pos{background:#d64545;color:#fff}.neg{background:#2fbf71;color:#fff}.pending{background:#e8a23d;color:#012a2a}footer{font-size:.78rem;color:#4a6b6b}</style></head><body><header><small>LYAN NANO ZIST · PHAGEPARVAR™</small><h1>${L.reportTitle}</h1></header><table><tr><td>${L.sample}</td><td>${L.samples[SAMPLE_IDS.indexOf(sample)]}</td></tr><tr><td>${L.pathogen}</td><td>${L.pathogens[PATH_IDS.indexOf(pathogen)]}</td></tr><tr><td>${L.titer}</td><td>10^${fmt(titer)}</td></tr><tr><td>${L.threshold}</td><td>${fmt(threshold)}%</td></tr></table><span class="r ${statusClass}">${statusText}</span><table><tr><td>${L.detectedAt}</td><td>${detection !== null && done ? `${fmt(detection)} ${L.hours}` : '—'}</td></tr><tr><td>${L.load}</td><td>${loadText}</td></tr></table><table><tr><th>${L.clock}</th><th>${L.signal}</th></tr>${rows}</table><footer>${L.note} — ${new Date().toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US')}</footer></body></html>`;
        const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `phageparvar-assay-${locale === 'fa' ? 'fa' : 'en'}.html`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const slider = (label: string, value: number, min: number, max: number, step: number, set: (n: number) => void, display: string) => (
        <div>
            <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-extrabold text-brand-dark">{label}</span>
                <span className="text-[11px] font-black text-brand-cyan bg-brand-soft px-2 py-0.5 rounded-md" dir="ltr">{display}</span>
            </div>
            <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} aria-label={label} className="w-full h-2 cursor-pointer accent-brand-cyan" />
        </div>
    );

    return (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 bg-white rounded-[2rem] border border-brand-dark/8 shadow-lg p-6 space-y-4 lg:sticky lg:top-24">
                <div>
                    <label className="block text-xs font-extrabold text-brand-dark mb-1.5">{L.sample}</label>
                    <Select value={sample} onChange={setSample} ariaLabel={L.sample} options={SAMPLE_IDS.map((id, i) => ({ value: id, label: L.samples[i] }))} />
                </div>
                <div>
                    <label className="block text-xs font-extrabold text-brand-dark mb-1.5">{L.pathogen}</label>
                    <Select value={pathogen} onChange={setPathogen} ariaLabel={L.pathogen} options={PATH_IDS.map((id, i) => ({ value: id, label: L.pathogens[i] }))} />
                </div>
                <div>
                    <span className="block text-xs font-extrabold text-brand-dark mb-1.5">{L.scenario}</span>
                    <div className="grid grid-cols-2 gap-2">
                        <button type="button" onClick={() => setScenario('pos')} aria-pressed={scenario === 'pos'}
                                className={`py-2.5 rounded-xl text-sm font-extrabold border-[1.5px] transition ${scenario === 'pos' ? 'bg-brand-danger text-white border-brand-danger' : 'bg-brand-paper text-brand-muted border-brand-dark/15 hover:border-brand-danger/50'}`}>{L.pos}</button>
                        <button type="button" onClick={() => setScenario('neg')} aria-pressed={scenario === 'neg'}
                                className={`py-2.5 rounded-xl text-sm font-extrabold border-[1.5px] transition ${scenario === 'neg' ? 'bg-brand-ok text-white border-brand-ok' : 'bg-brand-paper text-brand-muted border-brand-dark/15 hover:border-brand-ok/50'}`}>{L.neg}</button>
                    </div>
                </div>
                {slider(L.titer, titer, 6, 8, 0.5, setTiter, `10^${fmt(titer)}`)}
                {slider(L.threshold, threshold, 20, 80, 5, setThreshold, `${fmt(threshold)}%`)}
                <div>
                    <label className="block text-xs font-extrabold text-brand-dark mb-1.5">{L.speed}</label>
                    <Select value={String(speed)} onChange={(v) => setSpeed(Number(v))} ariaLabel={L.speed} options={[1, 2, 4].map((s) => ({ value: String(s), label: `${fmt(s)}×` }))} />
                </div>
                <button type="button" onClick={() => setGhost(!ghost)} aria-pressed={ghost}
                        className={`flex items-center justify-between gap-3 w-full px-4 py-3 rounded-xl border-[1.5px] text-sm font-bold transition ${ghost ? 'border-brand-cyan bg-brand-cyan/10 text-brand-dark' : 'border-brand-dark/15 bg-brand-paper text-brand-muted hover:border-brand-cyan/50'}`}>
                    {L.ghost}
                    <span className={`w-9 h-5 rounded-full relative transition ${ghost ? 'bg-brand-cyan' : 'bg-brand-dark/20'}`}>
                        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${ghost ? 'start-4' : 'start-0.5'}`} />
                    </span>
                </button>
                <div className="grid grid-cols-2 gap-2 pt-1">
                    <button type="button" onClick={running ? () => setRunning(false) : start}
                            className="col-span-2 btn-shimmer text-brand-deep py-3.5 rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 transition shadow-lg shadow-brand-gold/20">
                        {running ? (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1.5" /><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" /></svg>
                        ) : (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
                        )}
                        {running ? L.pause : done ? L.replay : L.run}
                    </button>
                    <button type="button" onClick={() => { setT(0); setRunning(false); }} className="px-4 py-2.5 rounded-xl border-[1.5px] border-brand-dark/15 text-sm font-extrabold text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition">{L.reset}</button>
                    <button type="button" onClick={randomize} className="px-4 py-2.5 rounded-xl bg-brand-cyan text-white text-sm font-extrabold hover:bg-brand-dark transition">{L.random}</button>
                    <button type="button" onClick={download} className="col-span-2 px-4 py-2.5 rounded-xl bg-brand-dark text-brand-gold text-sm font-extrabold inline-flex items-center justify-center gap-2 hover:bg-brand-cyan hover:text-white transition">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 5-5m-5 5-5-5" /><path d="M4 21h16" /></svg>
                        {L.report}
                    </button>
                </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
                <div className="bg-brand-deep rounded-[2rem] border border-white/10 shadow-xl overflow-hidden">
                    <div className="flex flex-wrap items-center gap-3 px-6 pt-5">
                        <span className="text-xs font-black text-brand-glow bg-brand-glow/10 border border-brand-glow/25 px-3 py-1.5 rounded-full">
                            {L.clock} {fmt(t)} {L.of} {fmt(6)}
                        </span>
                        <span className="text-xs font-bold text-white/60">{L.signal}: <b className="text-brand-gold" dir="ltr">{fmt(cur)}%</b></span>
                        <div className="ms-auto flex flex-wrap gap-3 text-[10px] font-bold text-white/55">
                            <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-brand-gold" />{L.signal}</span>
                            <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-brand-muted" />{L.control}</span>
                            <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-brand-coral" />{L.thresholdLabel}</span>
                        </div>
                    </div>
                    <svg viewBox="0 0 640 300" className="w-full h-auto" role="img" aria-label={L.title}>
                        <defs>
                            <linearGradient id="asArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(23,227,212,.35)" /><stop offset="1" stopColor="rgba(23,227,212,0)" /></linearGradient>
                            <linearGradient id="asLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#17e3d4" /><stop offset="1" stopColor="#ffcc66" /></linearGradient>
                        </defs>
                        {[0, 25, 50, 75, 100].map((s) => (
                            <g key={s}>
                                <line x1="40" y1={Y(s)} x2="600" y2={Y(s)} stroke="rgba(255,255,255,.07)" strokeWidth="1" />
                                <text x="32" y={Y(s) + 4} textAnchor="end" fontSize="10" fill="rgba(255,255,255,.4)" fontFamily="Vazirmatn,sans-serif">{fmt(s)}</text>
                            </g>
                        ))}
                        {[0, 1, 2, 3, 4, 5, 6].map((h) => (
                            <g key={h}>
                                <line x1={X(h)} y1="40" x2={X(h)} y2="260" stroke="rgba(255,255,255,.05)" strokeWidth="1" />
                                <text x={X(h)} y="278" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,.4)" fontFamily="Vazirmatn,sans-serif">{fmt(h)}</text>
                            </g>
                        ))}
                        <polyline points={toPoly(controlPts, N - 1)} fill="none" stroke="#4a6b6b" strokeWidth="2" strokeDasharray="4 6" />
                        {ghost && <polyline points={toPoly(signalPts, N - 1)} fill="none" stroke="rgba(255,204,102,.2)" strokeWidth="2" />}
                        <line x1="40" y1={Y(threshold)} x2="600" y2={Y(threshold)} stroke="#ff5c5c" strokeWidth="1.8" strokeDasharray="7 6" />
                        <text x="598" y={Y(threshold) - 6} textAnchor="end" fontSize="10" fontWeight="700" fill="#ff8a7a" fontFamily="Vazirmatn,sans-serif">{L.thresholdLabel} {fmt(threshold)}%</text>
                        {idx > 0 && (
                            <>
                                <path d={`M40,260 L${toPoly(signalPts, idx).replace(/ /g, ' L')} L${X(t).toFixed(1)},260 Z`} fill="url(#asArea)" />
                                <polyline points={toPoly(signalPts, idx)} fill="none" stroke="url(#asLine)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                            </>
                        )}
                        <circle cx={X(t)} cy={Y(cur)} r="6" fill="#ffcc66" stroke="#012a2a" strokeWidth="2.5" className={running ? 'animate-pulse-soft' : ''} />
                        {detection !== null && t >= detection && (
                            <g>
                                <line x1={X(detection)} y1="40" x2={X(detection)} y2="260" stroke="rgba(255,92,92,.5)" strokeWidth="1.5" />
                                <circle cx={X(detection)} cy={Y(threshold)} r="5" fill="none" stroke="#ff5c5c" strokeWidth="2.5" />
                            </g>
                        )}
                    </svg>
                    <div className="px-6 pb-5">
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-4">
                            <div className="h-full rounded-full bg-gradient-to-r from-brand-glow to-brand-gold transition-[width] duration-150" style={{ width: `${(t / 6) * 100}%` }} />
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {L.stages.map((s, i) => (
                                <div key={i} className={`text-center text-[10px] font-extrabold px-2 py-2 rounded-xl border transition ${t > 0 && i <= stageIdx ? 'border-brand-glow/40 bg-brand-glow/10 text-brand-glow' : 'border-white/10 text-white/35'}`}>{s}</div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={`rounded-[2rem] border p-6 sm:p-7 transition-colors ${done ? (positive ? 'bg-brand-danger/8 border-brand-danger/30' : 'bg-brand-ok/8 border-brand-ok/30') : 'bg-white border-brand-dark/8'}`}>
                    {!done ? (
                        <div className="flex items-center gap-3">
                            <span className={`w-3 h-3 rounded-full ${running ? 'bg-brand-gold animate-pulse-soft' : 'bg-brand-dark/20'}`} />
                            <p className="font-extrabold text-brand-dark text-sm">{running ? L.running : L.lead}</p>
                        </div>
                    ) : (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                            <span className={`inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full font-black text-sm text-white ${positive ? 'bg-brand-danger' : 'bg-brand-ok'}`}>
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                                    {positive ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M5 13l4 4L19 7" />}
                                </svg>
                                {positive ? L.posResult : L.negResult}
                            </span>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-brand-dark mb-1">{positive ? L.posNote : L.negNote}</p>
                                <p className="text-xs font-bold text-brand-muted">
                                    {L.detectedAt}: <b dir="ltr">{positive && detection !== null ? `${fmt(detection)} ${L.hours}` : '—'}</b>
                                    <span className="mx-2 text-brand-dark/20">|</span>
                                    {L.load}: <b dir="ltr">{positive ? profile.load : L.notDetected}</b>
                                </p>
                            </div>
                            <Link href="/?product=parvar#consultation" className="inline-flex items-center justify-center gap-2 bg-brand-dark text-brand-gold px-5 py-3 rounded-xl font-extrabold text-xs hover:bg-brand-cyan hover:text-white transition whitespace-nowrap">
                                {L.cta}
                                <svg className="w-3.5 h-3.5 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}