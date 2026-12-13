'use client';
import { useMemo, useState } from 'react';
import PageHero from '../components/PageHero';
import Select from '../components/Select';
import { logoSVG, type LogoTone, type LogoVariant } from '@/lib/logo';

const UI = {
    fa: {
        eyebrow: 'هویت بصری', title: 'استودیو لوگو', accent: 'لیان',
        intro: 'نسخهٔ وکتور دقیق نشان برند؛ پارامترها را زنده تنظیم کنید و همان وضعیت را SVG یا PNG بگیرید.',
        variant: 'چیدمان', tone: 'تون رنگ', size: 'اندازهٔ پیش‌نمایش', radius: 'گردی گوشه', ring: 'ضخامت قاب', wave: 'ضخامت موج',
        bg: 'پس‌زمینهٔ پیش‌نمایش', guides: 'خطوط راهنما', exportBg: 'خروجی با پس‌زمینه',
        copy: 'کپی SVG', copied: 'کپی شد', svg: 'دانلود SVG', png: 'دانلود PNG', reset: 'بازنشانی', random: 'تصادفی',
        variants: { mark: 'نشان', fa: 'عمودی فارسی', faFull: 'عمودی فارسی کامل', en: 'عمودی لاتین', horizontal: 'افقی' },
        tones: { dark: 'سبز تیره', light: 'سفید', gold: 'طلایی', cyan: 'فیروزه‌ای' },
        bgs: { cream: 'کرم', white: 'سفید', deep: 'تیره', grid: 'شطرنجی' },
    },
    en: {
        eyebrow: 'Brand identity', title: 'Logo studio', accent: 'LYAN',
        intro: 'The exact brand vector. Tune parameters live and export that exact state as SVG or PNG.',
        variant: 'Layout', tone: 'Color tone', size: 'Preview size', radius: 'Corner radius', ring: 'Frame weight', wave: 'Wave weight',
        bg: 'Preview background', guides: 'Guides', exportBg: 'Export with background',
        copy: 'Copy SVG', copied: 'Copied', svg: 'Download SVG', png: 'Download PNG', reset: 'Reset', random: 'Randomize',
        variants: { mark: 'Mark', fa: 'Vertical FA', faFull: 'Vertical FA full', en: 'Vertical EN', horizontal: 'Horizontal' },
        tones: { dark: 'Deep teal', light: 'White', gold: 'Gold', cyan: 'Cyan' },
        bgs: { cream: 'Cream', white: 'White', deep: 'Deep', grid: 'Checker' },
    },
};
const DEFAULTS = { variant: 'mark' as LogoVariant, tone: 'dark' as LogoTone, size: 300, rx: 27, ring: 5.5, wave: 9, bg: 'cream', guides: false, exportBg: false };
const BG: Record<string, string> = { cream: '#f7e8cb', white: '#ffffff', deep: '#012a2a', grid: 'transparent' };

export default function BrandPage() {
    const [s, setS] = useState(DEFAULTS);
    const [copied, setCopied] = useState(false);
    const L = UI.fa;
    const fmt = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

    const exportSVG = useMemo(
        () => logoSVG({ variant: s.variant, tone: s.tone, rx: s.rx, ring: s.ring, wave: s.wave, size: s.variant === 'mark' ? 512 : 1024, bg: s.exportBg ? (BG[s.bg] === 'transparent' ? '#ffffff' : BG[s.bg]) : null }),
        [s]
    );
    const previewSVG = useMemo(
        () => logoSVG({ variant: s.variant, tone: s.tone, rx: s.rx, ring: s.ring, wave: s.wave, className: 'block w-full h-auto' }),
        [s]
    );

    const download = (blob: Blob, name: string) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    };
    const saveSVG = () => download(new Blob([exportSVG], { type: 'image/svg+xml;charset=utf-8' }), `lyan-${s.variant}-${s.tone}.svg`);
    const savePNG = async () => {
        await (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
        const img = new Image();
        const url = URL.createObjectURL(new Blob([exportSVG], { type: 'image/svg+xml;charset=utf-8' }));
        img.onload = () => {
            const scale = 2;
            const c = document.createElement('canvas');
            c.width = img.width * scale; c.height = img.height * scale;
            const ctx = c.getContext('2d');
            if (ctx) { ctx.drawImage(img, 0, 0, c.width, c.height); c.toBlob((b) => b && download(b, `lyan-${s.variant}-${s.tone}.png`), 'image/png'); }
            URL.revokeObjectURL(url);
        };
        img.src = url;
    };
    const copy = async () => {
        try { await navigator.clipboard.writeText(exportSVG); }
        catch {
            const ta = document.createElement('textarea'); ta.value = exportSVG;
            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        }
        setCopied(true); setTimeout(() => setCopied(false), 2000);
    };
    const randomize = () => {
        const vs: LogoVariant[] = ['mark', 'fa', 'faFull', 'en', 'horizontal'];
        const ts: LogoTone[] = ['dark', 'light', 'gold', 'cyan'];
        setS((p) => ({ ...p, variant: vs[Math.floor(Math.random() * vs.length)], tone: ts[Math.floor(Math.random() * ts.length)], rx: 16 + Math.round(Math.random() * 26), ring: +(4 + Math.random() * 4).toFixed(1), wave: +(7 + Math.random() * 5).toFixed(1) }));
    };

    const slider = (label: string, key: 'size' | 'rx' | 'ring' | 'wave', min: number, max: number, step: number) => (
        <div>
            <div className="flex items-center justify-between mb-1.5">
                <label htmlFor={`sl-${key}`} className="text-xs font-extrabold text-brand-dark">{label}</label>
                <span className="text-[11px] font-black text-brand-cyan bg-brand-soft px-2 py-0.5 rounded-md">{fmt(s[key])}</span>
            </div>
            <input id={`sl-${key}`} type="range" min={min} max={max} step={step} value={s[key]}
                   onChange={(e) => setS((p) => ({ ...p, [key]: Number(e.target.value) }))}
                   className="w-full accent-brand-cyan h-2 cursor-pointer" />
        </div>
    );
    const toggle = (label: string, key: 'guides' | 'exportBg') => (
        <button type="button" onClick={() => setS((p) => ({ ...p, [key]: !p[key] }))} aria-pressed={s[key]}
                className={`flex items-center justify-between gap-3 w-full px-4 py-3 rounded-xl border-[1.5px] text-sm font-bold transition ${s[key] ? 'border-brand-cyan bg-brand-cyan/10 text-brand-dark' : 'border-brand-dark/15 bg-brand-paper text-brand-muted hover:border-brand-cyan/50'}`}>
            {label}
            <span className={`w-9 h-5 rounded-full relative transition ${s[key] ? 'bg-brand-cyan' : 'bg-brand-dark/20'}`}>
        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${s[key] ? 'start-4' : 'start-0.5'}`} />
      </span>
        </button>
    );

    return (
        <div className="flex flex-col overflow-hidden">
            <PageHero eyebrow={L.eyebrow} title={L.title} accent={L.accent} intro={L.intro} />
            <section className="bg-brand-paper py-16 lg:py-20">
                <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-8 max-w-6xl items-start">
                    {/* PREVIEW */}
                    <div className="lg:col-span-7">
                        <div className="relative rounded-[2rem] border border-brand-dark/10 shadow-xl overflow-hidden ring-4 ring-white min-h-[420px] flex items-center justify-center p-10"
                             style={s.bg === 'grid'
                                 ? { backgroundColor: '#fff', backgroundImage: 'linear-gradient(45deg,#e8f5f5 25%,transparent 25%),linear-gradient(-45deg,#e8f5f5 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#e8f5f5 75%),linear-gradient(-45deg,transparent 75%,#e8f5f5 75%)', backgroundSize: '24px 24px', backgroundPosition: '0 0,0 12px,12px -12px,-12px 0' }
                                 : { backgroundColor: BG[s.bg] }}>
                            {s.guides && (
                                <div className="absolute inset-0 pointer-events-none" aria-hidden>
                                    <div className="absolute inset-y-0 start-1/2 w-px bg-brand-coral/40" />
                                    <div className="absolute inset-x-0 top-1/2 h-px bg-brand-coral/40" />
                                    <div className="absolute inset-6 border border-dashed border-brand-cyan/40 rounded-2xl" />
                                </div>
                            )}
                            <div style={{ width: s.size, maxWidth: '100%' }} dangerouslySetInnerHTML={{ __html: previewSVG }} />
                        </div>
                        <div className="mt-5 flex flex-wrap gap-3">
                            <button type="button" onClick={copy} className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-extrabold text-sm transition hover:-translate-y-0.5 ${copied ? 'bg-brand-ok text-white' : 'bg-brand-dark text-brand-gold hover:bg-brand-cyan hover:text-white'}`}>
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                                {copied ? L.copied : L.copy}
                            </button>
                            <button type="button" onClick={saveSVG} className="btn-shimmer text-brand-deep px-6 py-3 rounded-xl font-black text-sm inline-flex items-center gap-2 hover:-translate-y-0.5 transition shadow-lg shadow-brand-gold/20">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 5-5m-5 5-5-5" /><path d="M4 21h16" /></svg>
                                {L.svg}
                            </button>
                            <button type="button" onClick={savePNG} className="bg-white border-[1.5px] border-brand-dark/15 text-brand-dark px-6 py-3 rounded-xl font-extrabold text-sm inline-flex items-center gap-2 hover:border-brand-cyan hover:text-brand-cyan transition hover:-translate-y-0.5">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></svg>
                                {L.png}
                            </button>
                        </div>
                    </div>

                    {/* CONTROLS */}
                    <div className="lg:col-span-5 bg-white rounded-[2rem] border border-brand-dark/8 shadow-lg p-7 space-y-5">
                        <div>
                            <label htmlFor="br-variant" className="block text-xs font-extrabold text-brand-dark mb-1.5">{L.variant}</label>
                            <Select id="br-variant" value={s.variant} onChange={(v) => setS((p) => ({ ...p, variant: v as LogoVariant }))} ariaLabel={L.variant}
                                    options={(Object.keys(L.variants) as LogoVariant[]).map((v) => ({ value: v, label: L.variants[v] }))} />
                        </div>
                        <div>
                            <label htmlFor="br-tone" className="block text-xs font-extrabold text-brand-dark mb-1.5">{L.tone}</label>
                            <Select id="br-tone" value={s.tone} onChange={(v) => setS((p) => ({ ...p, tone: v as LogoTone }))} ariaLabel={L.tone}
                                    options={(Object.keys(L.tones) as LogoTone[]).map((v) => ({ value: v, label: L.tones[v] }))} />
                        </div>
                        <div>
                            <label htmlFor="br-bg" className="block text-xs font-extrabold text-brand-dark mb-1.5">{L.bg}</label>
                            <Select id="br-bg" value={s.bg} onChange={(v) => setS((p) => ({ ...p, bg: v }))} ariaLabel={L.bg}
                                    options={Object.keys(L.bgs).map((v) => ({ value: v, label: L.bgs[v as keyof typeof L.bgs] }))} />
                        </div>
                        {slider(L.size, 'size', 140, 460, 10)}
                        {slider(L.radius, 'rx', 10, 46, 1)}
                        {slider(L.ring, 'ring', 3, 9, 0.5)}
                        {slider(L.wave, 'wave', 5, 14, 0.5)}
                        {toggle(L.guides, 'guides')}
                        {toggle(L.exportBg, 'exportBg')}
                        <div className="flex gap-3 pt-1">
                            <button type="button" onClick={() => setS(DEFAULTS)} className="flex-1 px-4 py-3 rounded-xl border-[1.5px] border-brand-dark/15 text-sm font-extrabold text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition">{L.reset}</button>
                            <button type="button" onClick={randomize} className="flex-1 px-4 py-3 rounded-xl bg-brand-cyan text-white text-sm font-extrabold hover:bg-brand-dark transition">{L.random}</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}