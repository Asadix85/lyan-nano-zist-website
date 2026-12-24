'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

type Media = 'probe' | 'video' | 'frames' | 'vector';
const FRAME_SRC = [0, 1, 2, 3, 4].map((i) => `/cow/frame-${i}.jpg`);
const VIDEO_SRC = '/cow/cow.mp4';

const T = {
    fa: {
        name: 'مِهری', role: 'راویِ سفرِ یک نمونهٔ لبنی',
        panel: 'کنترل صحنه', src: 'منبع', srcs: { probe: 'در حال تشخیص…', video: 'ویدیوی شما', frames: 'فریم‌های شما', vector: 'وکتور داخلی' },
        play: 'پخش', pause: 'توقف', states: 'حالت چهره', exprs: ['لبخند', 'صحبت', 'تعجب', 'شیطنت', 'خنده'],
        scrub: 'اسکراب', speed: 'سرعت', scale: 'مقیاس', orbit: 'چرخش', lift: 'ارتفاع', glow: 'نور صحنه',
        key: 'حذف پس‌زمینه', feather: 'نرمی لبه', crop: 'برش کف', shadow: 'سایهٔ زمین', halo: 'هالهٔ چرخان',
        reset: 'بازنشانی', rand: 'تصادفی', png: 'PNG شفاف', svg: 'SVG', hint: 'ماوس را روی صحنه حرکت دهید تا انیمیشن اسکراب شود',
    },
    en: {
        name: 'Mehri', role: "Narrator of a dairy sample's journey",
        panel: 'Stage controls', src: 'Source', srcs: { probe: 'Detecting…', video: 'Your video', frames: 'Your frames', vector: 'Built-in vector' },
        play: 'Play', pause: 'Pause', states: 'Expression', exprs: ['Smile', 'Talk', 'Surprise', 'Sly', 'Grin'],
        scrub: 'Scrub', speed: 'Speed', scale: 'Scale', orbit: 'Orbit', lift: 'Lift', glow: 'Scene light',
        key: 'Background key', feather: 'Edge feather', crop: 'Floor crop', shadow: 'Ground shadow', halo: 'Orbit halo',
        reset: 'Reset', rand: 'Random', png: 'Transparent PNG', svg: 'SVG', hint: 'Move the pointer over the stage to scrub the animation',
    },
};

const DEF = { pos: 0.08, speed: 1, scale: 100, orbit: 0, lift: 0, glow: 55, key: 62, feather: 40, crop: 88, shadow: true, halo: true };
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };

function keyPixels(data: Uint8ClampedArray, W: number, H: number, keyK: number, featherK: number) {
    const lo = 60 - 45 * keyK;
    const hi = lo + 34;
    const span = hi - lo;
    const bStart = 0.985 - 0.2 * featherK;
    const inner = 0.8 - 0.1 * featherK;
    const outer = inner + 0.16 + 0.22 * featherK;
    const dxs = new Float32Array(W);
    for (let x = 0; x < W; x++) { const dx = (x / (W - 1) - 0.5) * 2; dxs[x] = dx * dx * 0.95; }
    for (let y = 0; y < H; y++) {
        const v = y / (H - 1);
        const vf = v > bStart ? 1 - smooth((v - bStart) / (1 - bStart)) : 1;
        const dy = (v - 0.5) * 2;
        const dy2 = dy * dy * 0.42;
        for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            const r = data[i], g = data[i + 1], b = data[i + 2];
            let a = 1 - smooth((b - r - lo) / span);
            if (a > 0) {
                const rr = Math.sqrt(dxs[x] + dy2);
                if (rr > inner) a *= 1 - smooth((rr - inner) / (outer - inner));
                a *= vf;
                if (a < 0.985) { const m = r > g ? r : g; if (b > m) data[i + 2] = m + 6; }
            }
            data[i + 3] = (a * 255) | 0;
        }
    }
}

function VectorCow({ expr, animate }: { expr: number; animate: boolean }) {
    const e = expr;
    return (
        <svg viewBox="0 0 520 620" className="cow-canvas" role="img" aria-label="Mehri">
            <defs>
                <linearGradient id="vcW" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#fffdf8" /><stop offset="1" stopColor="#eadbc6" /></linearGradient>
                <linearGradient id="vcB" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor="#c07c46" /><stop offset="1" stopColor="#8a4f28" /></linearGradient>
                <radialGradient id="vcM" cx="42%" cy="32%"><stop offset="0" stopColor="#f7c2c6" /><stop offset="1" stopColor="#d98d96" /></radialGradient>
                <linearGradient id="vcH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8efdc" /><stop offset="1" stopColor="#c9b28c" /></linearGradient>
                <radialGradient id="vcI" cx="38%" cy="34%"><stop offset="0" stopColor="#d29a4c" /><stop offset="1" stopColor="#6f421a" /></radialGradient>
                <filter id="vcS" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14" /></filter>
            </defs>
            <g className={animate ? 'cow-breathe' : ''}>
                <path d="M150 620C146 528 176 470 260 462c84 8 114 66 110 158Z" fill="url(#vcW)" />
                <path d="M300 470c46 16 66 70 62 150h-62c-4-60-8-110 0-150Z" fill="url(#vcB)" opacity=".95" />
                <path d="M170 556c18-12 32 6 28 40c-14 16-30 6-28-40Z" fill="url(#vcB)" opacity=".85" />
                <path d="M222 476c-4-40 8-68 38-74c30 6 42 34 38 74Z" fill="url(#vcW)" />
            </g>
            <g className={animate ? 'cow-sway' : ''}>
                <g transform={`translate(${Math.sin(e * 1.3) * 12} 0) rotate(${Math.sin(e * 1.3) * 3.4} 260 340)`}>
                    <g transform="translate(176 268) rotate(-22)"><ellipse rx="46" ry="27" fill="url(#vcB)" /><ellipse rx="30" ry="15" fill="#e79aa2" opacity=".9" /></g>
                    <g transform="translate(344 268) rotate(22)"><ellipse rx="46" ry="27" fill="url(#vcB)" /><ellipse rx="30" ry="15" fill="#e79aa2" opacity=".9" /></g>
                    <path d="M206 206c-10-20-6-38 8-44c8 14 10 30 6 46Z" fill="url(#vcH)" />
                    <path d="M314 206c10-20 6-38-8-44c-8 14-10 30-6 46Z" fill="url(#vcH)" />
                    <path d="M260 186c64 0 96 44 96 102c0 56-34 90-96 90s-96-34-96-90c0-58 32-102 96-102Z" fill="url(#vcW)" />
                    <path d="M196 232c30-12 50 12 44 42c-18 22-50 14-54-12Z" fill="url(#vcB)" />
                    <path d="M324 232c-30-12-50 12-44 42c18 22 50 14 54-12Z" fill="url(#vcB)" />
                    <g fill="url(#vcB)"><ellipse cx="243" cy="191" rx="19" ry="15" /><ellipse cx="262" cy="179" rx="21" ry="16" /><ellipse cx="282" cy="191" rx="18" ry="14" /></g>
                    <ellipse cx="212" cy="240" rx="70" ry="58" fill="#fff" opacity=".16" filter="url(#vcS)" />
                    <g transform={`translate(0 ${e === 2 ? -9 : e === 3 ? 4 : 0})`} stroke="#7a4522" strokeWidth="6" strokeLinecap="round" fill="none">
                        <path d="M196 238q24-14 48-4" /><path d="M324 238q-24-14-48-4" />
                    </g>
                    <g transform="translate(220 276)">
                        <ellipse rx="27" ry="29" fill="#fffdf8" /><circle cy="2" r="14" fill="url(#vcI)" /><circle cy="2" r="7" fill="#231208" />
                        <circle cx="-6" cy="-6" r="5" fill="#fff" opacity=".92" />
                        <ellipse className={animate ? 'cow-blink' : ''} rx="28" ry="30" fill="#e8d7c1" style={{ transform: `scaleY(${e === 3 ? 0.42 : 0})` }} />
                    </g>
                    <g transform="translate(300 276)">
                        <ellipse rx="27" ry="29" fill="#fffdf8" /><circle cy="2" r="14" fill="url(#vcI)" /><circle cy="2" r="7" fill="#231208" />
                        <circle cx="-6" cy="-6" r="5" fill="#fff" opacity=".92" />
                        <ellipse className={animate ? 'cow-blink cow-blink-2' : ''} rx="28" ry="30" fill="#e8d7c1" style={{ transform: `scaleY(${e === 3 ? 0.42 : 0})` }} />
                    </g>
                    <ellipse cx="260" cy="344" rx="64" ry="46" fill="url(#vcM)" />
                    <ellipse cx="256" cy="324" rx="44" ry="15" fill="#fff" opacity=".22" />
                    <ellipse cx="240" cy="336" rx="10" ry="7.5" fill="#b96b74" /><ellipse cx="280" cy="336" rx="10" ry="7.5" fill="#b96b74" />
                    {e === 0 && <path d="M228 376q32 26 64 0" stroke="#6b3b3f" strokeWidth="6" fill="none" strokeLinecap="round" />}
                    {e === 1 && <g><ellipse cx="260" cy="388" rx="31" ry="19" fill="#7c3f46" /><path d="M232 378h56a4 4 0 0 1 4 4v3H228v-3a4 4 0 0 1 4-4Z" fill="#fffdf8" /><ellipse cx="260" cy="398" rx="15" ry="8" fill="#e0808c" /></g>}
                    {e === 2 && <g><path d="M224 372q36 42 72 0q-36 16-72 0Z" fill="#7c3f46" /><path d="M230 374h60v6a3 3 0 0 1-3 3h-54a3 3 0 0 1-3-3Z" fill="#fffdf8" /></g>}
                    {e === 3 && <path d="M230 382q34 14 64-12" stroke="#6b3b3f" strokeWidth="6" fill="none" strokeLinecap="round" />}
                    {e === 4 && <g><path d="M220 372q40 44 80 0q-40 22-80 0Z" fill="#7c3f46" /><path d="M228 374h64v7a3 3 0 0 1-3 3h-58a3 3 0 0 1-3-3Z" fill="#fffdf8" /><ellipse cx="260" cy="396" rx="16" ry="7" fill="#e0808c" /></g>}
                </g>
            </g>
        </svg>
    );
}

export default function CowStage({ locale }: { locale: 'fa' | 'en' }) {
    const L = T[locale];
    const [media, setMedia] = useState<Media>('probe');
    const [p, setP] = useState(DEF);
    const [playing, setPlaying] = useState(true);
    const [reduced, setReduced] = useState(false);
    const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });

    const wrapRef = useRef<HTMLDivElement>(null);
    const outRef = useRef<HTMLCanvasElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const svgRef = useRef<HTMLDivElement>(null);
    const headRef = useRef<HTMLSpanElement>(null);
    const fillRef = useRef<HTMLSpanElement>(null);
    const timeRef = useRef<HTMLSpanElement>(null);

    const live = useRef({ ...DEF, playing: true, media: 'probe' as Media, srcW: 1280, srcH: 760 });
    const cache = useRef(new Map<string, HTMLCanvasElement>());
    const frames = useRef<(HTMLImageElement | null)[]>([]);
    const dims = useRef({ W: 0, H: 0, lastKey: '' });

    useEffect(() => {
        const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setReduced(rm);
        if (rm) setPlaying(false);
    }, []);

    useEffect(() => {
        live.current = { ...p, playing, media, srcW: live.current.srcW, srcH: live.current.srcH };
        cache.current.clear();
        dims.current.lastKey = '';
    }, [p, playing, media]);

    useEffect(() => {
        let cancelled = false;
        const probeFrames = () => {
            const img = new Image();
            img.onload = () => { if (!cancelled) { live.current.srcW = img.naturalWidth; live.current.srcH = img.naturalHeight; setMedia('frames'); } };
            img.onerror = () => { if (!cancelled) setMedia('vector'); };
            img.src = FRAME_SRC[0];
        };
        const probe = document.createElement('video');
        const to = window.setTimeout(probeFrames, 2600);
        probe.preload = 'metadata';
        probe.onloadedmetadata = () => {
            if (cancelled) return;
            window.clearTimeout(to);
            live.current.srcW = probe.videoWidth || 1280;
            live.current.srcH = probe.videoHeight || 760;
            setMedia('video');
        };
        probe.onerror = () => { if (!cancelled) { window.clearTimeout(to); probeFrames(); } };
        probe.src = VIDEO_SRC;
        FRAME_SRC.forEach((src, i) => { const im = new Image(); im.onload = () => { frames.current[i] = im; }; im.src = src; });
        return () => { cancelled = true; window.clearTimeout(to); probe.removeAttribute('src'); };
    }, []);

    const sizeCanvas = useCallback(() => {
        const wrap = wrapRef.current, out = outRef.current;
        if (!wrap || !out) return;
        const s = live.current;
        const aspect = s.srcW / (s.srcH * (s.crop / 100));
        const cssH = wrap.clientHeight || 480;
        const W = Math.max(340, Math.min(760, Math.round(cssH * aspect * 0.55)));
        const H = Math.max(200, Math.round(W / aspect));
        if (out.width !== W || out.height !== H) { out.width = W; out.height = H; }
        dims.current.W = W; dims.current.H = H;
    }, []);

    useEffect(() => {
        sizeCanvas();
        const wrap = wrapRef.current;
        if (!wrap) return;
        const ro = new ResizeObserver(() => { sizeCanvas(); cache.current.clear(); dims.current.lastKey = ''; });
        ro.observe(wrap);
        return () => ro.disconnect();
    }, [sizeCanvas]);

    const renderVideo = useCallback(() => {
        const out = outRef.current, v = videoRef.current;
        if (!out || !v || v.readyState < 2) return;
        const ctx = out.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        const s = live.current;
        const { W, H } = dims.current;
        if (!W || !H) return;
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(v, 0, 0, s.srcW, s.srcH * (s.crop / 100), 0, 0, W, H);
        const img = ctx.getImageData(0, 0, W, H);
        keyPixels(img.data, W, H, s.key / 100, s.feather / 100);
        ctx.putImageData(img, 0, 0);
    }, []);

    const keyedFrame = useCallback((i: number) => {
        const s = live.current;
        const { W, H } = dims.current;
        const id = `${i}-${W}-${H}-${s.key}-${s.feather}-${s.crop}`;
        const hit = cache.current.get(id);
        if (hit) return hit;
        const src = frames.current[i];
        if (!src || !W || !H) return null;
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        if (!ctx) return null;
        ctx.drawImage(src, 0, 0, src.naturalWidth, src.naturalHeight * (s.crop / 100), 0, 0, W, H);
        const img = ctx.getImageData(0, 0, W, H);
        keyPixels(img.data, W, H, s.key / 100, s.feather / 100);
        ctx.putImageData(img, 0, 0);
        if (cache.current.size > 14) cache.current.clear();
        cache.current.set(id, c);
        return c;
    }, []);

    const renderFrames = useCallback(() => {
        const out = outRef.current;
        if (!out) return;
        const ctx = out.getContext('2d');
        if (!ctx) return;
        const { W, H } = dims.current;
        if (!W || !H) return;
        const f = live.current.pos * 4;
        const i0 = Math.min(4, Math.floor(f));
        const i1 = Math.min(4, i0 + 1);
        const a = f - i0;
        ctx.clearRect(0, 0, W, H);
        const c0 = keyedFrame(i0);
        const c1 = i1 !== i0 ? keyedFrame(i1) : null;
        if (c0) { ctx.globalAlpha = 1 - a; ctx.drawImage(c0, 0, 0); }
        if (c1) { ctx.globalAlpha = a; ctx.drawImage(c1, 0, 0); }
        ctx.globalAlpha = 1;
    }, [keyedFrame]);

    useEffect(() => {
        let raf = 0, last = performance.now(), acc = 0, uiAcc = 0;
        const loop = (now: number) => {
            const dt = Math.min(50, now - last); last = now;
            const s = live.current;
            if (s.playing && !document.hidden) {
                if (s.media === 'video') {
                    const v = videoRef.current;
                    if (v && v.duration) s.pos = clamp01(v.currentTime / v.duration);
                } else {
                    s.pos = (s.pos + (dt / 1000) * s.speed / 5) % 1;
                }
            }
            acc += dt; uiAcc += dt;
            if (s.media === 'video' && acc > 32) { acc = 0; renderVideo(); }
            if (s.media === 'frames') {
                const sig = `${s.pos.toFixed(3)}-${s.key}-${s.feather}-${s.crop}-${dims.current.W}`;
                if (sig !== dims.current.lastKey) { dims.current.lastKey = sig; renderFrames(); }
            }
            const pct = `${(s.pos * 100).toFixed(2)}%`;
            if (headRef.current) headRef.current.style.left = pct;
            if (fillRef.current) fillRef.current.style.width = pct;
            if (timeRef.current) timeRef.current.textContent = `${(s.pos * 5).toFixed(1)}s`;
            if (uiAcc > 110) { uiAcc = 0; setP((prev) => (Math.abs(prev.pos - s.pos) > 0.002 ? { ...prev, pos: s.pos } : prev)); }
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
    }, [renderVideo, renderFrames]);

    useEffect(() => {
        const v = videoRef.current;
        if (!v || media !== 'video') return;
        v.playbackRate = p.speed;
        if (playing) v.play().catch(() => setPlaying(false));
        else v.pause();
    }, [playing, p.speed, media]);

    const seek = (v: number) => {
        const c = clamp01(v);
        live.current.pos = c;
        setP((prev) => ({ ...prev, pos: c }));
        const vid = videoRef.current;
        if (live.current.media === 'video' && vid && vid.duration) vid.currentTime = c * vid.duration;
        dims.current.lastKey = '';
    };
    const set = (k: keyof typeof DEF) => (v: number | boolean) => setP((prev) => ({ ...prev, [k]: v }));

    const onMove = (e: React.PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const el = wrapRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        setPointerTilt({ x: (nx - 0.5) * 12, y: (0.5 - ny) * 8 });
        setPlaying(false);
        seek(nx);
    };

    const download = (blob: Blob, name: string) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    };
    const exportPNG = () => {
        const idx = Math.min(4, Math.round(p.pos * 4));
        if (media === 'vector') {
            const node = svgRef.current?.querySelector('svg');
            if (!node) return;
            const clone = node.cloneNode(true) as SVGSVGElement;
            clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml;charset=utf-8' }));
            const im = new Image();
            im.onload = () => {
                const c = document.createElement('canvas');
                c.width = 1040; c.height = 1240;
                const cx = c.getContext('2d');
                if (cx) { cx.drawImage(im, 0, 0, c.width, c.height); c.toBlob((b) => b && download(b, `mehri-${idx}.png`), 'image/png'); }
                URL.revokeObjectURL(url);
            };
            im.src = url;
            return;
        }
        const out = outRef.current;
        if (!out) return;
        if (media === 'video') renderVideo(); else renderFrames();
        out.toBlob((b) => b && download(b, `mehri-cutout-${idx}.png`), 'image/png');
    };
    const exportSVG = () => {
        const node = svgRef.current?.querySelector('svg');
        if (!node) return;
        const clone = node.cloneNode(true) as SVGSVGElement;
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        download(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml;charset=utf-8' }), 'mehri.svg');
    };

    const exprIdx = Math.min(4, Math.round(p.pos * 4));
    const fade = 'calc(1 - var(--lab) * 1.2)';

    const slider = (label: string, k: 'pos' | 'speed' | 'scale' | 'orbit' | 'lift' | 'glow' | 'key' | 'feather' | 'crop', min: number, max: number, step: number, fmt: (n: number) => string) => (
        <label className="block">
      <span className="flex items-center justify-between text-[10px] font-extrabold text-brand-deep/65 mb-1">
        {label}<span className="text-brand-cyan tabular-nums" dir="ltr">{fmt(p[k])}</span>
      </span>
            <input type="range" className="ctl-range" min={min} max={max} step={step} value={p[k]}
                   onChange={(e) => { const v = Number(e.target.value); if (k === 'pos') { setPlaying(false); seek(v / 100); } else set(k)(v); }}
                   aria-label={label} />
        </label>
    );
    const toggle = (label: string, k: 'shadow' | 'halo') => (
        <button type="button" onClick={() => set(k)(!p[k])} aria-pressed={p[k]}
                className={`flex items-center justify-between gap-2 w-full px-3 py-2 rounded-lg text-[11px] font-extrabold border transition ${p[k] ? 'border-brand-cyan bg-brand-cyan/12 text-brand-deep' : 'border-brand-deep/15 text-brand-deep/50 hover:border-brand-cyan/50'}`}>
            {label}
            <span className={`w-7 h-4 rounded-full relative shrink-0 transition ${p[k] ? 'bg-brand-cyan' : 'bg-brand-deep/20'}`}>
        <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${p[k] ? 'start-3.5' : 'start-0.5'}`} />
      </span>
        </button>
    );

    return (
        <>
            {/* ---------- STAGE : big, centered, unframed ---------- */}
            <div
                className="relative z-20 mx-auto h-[52vh] min-h-[300px] lg:absolute lg:left-1/2 lg:top-1/2 lg:h-[78vh] lg:min-h-[520px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:mx-0"
                style={{ opacity: fade }}
            >
                <div className="cow-spot" style={{ width: '58vh', height: '58vh', opacity: (p.glow / 100) * 0.9 }} aria-hidden />
                {p.halo && (
                    <>
                        <span className="cow-halo animate-spin-slow" style={{ width: '52vh', height: '52vh', animationDuration: '52s' }} aria-hidden />
                        <span className="cow-halo cow-halo-2 animate-spin-reverse" style={{ width: '42vh', height: '42vh', animationDuration: '38s' }} aria-hidden />
                    </>
                )}
                {p.shadow && <span className="cow-ground" aria-hidden />}

                <div
                    ref={wrapRef}
                    onPointerMove={onMove}
                    onPointerLeave={() => setPointerTilt({ x: 0, y: 0 })}
                    className="relative h-full cursor-ew-resize"
                    style={{ touchAction: 'pan-y' }}
                >
                    <div
                        className="h-full will-change-transform"
                        style={{
                            transform: `perspective(1400px) rotateY(${p.orbit * 0.35 + pointerTilt.x}deg) rotateX(${pointerTilt.y}deg) scale(${p.scale / 100}) translateY(${-p.lift}px)`,
                            transition: 'transform .18s cubic-bezier(.22,1,.36,1)',
                        }}
                    >
                        {media === 'vector' || media === 'probe' ? (
                            <div ref={svgRef} className="h-full flex justify-center">
                                <VectorCow expr={exprIdx} animate={!reduced} />
                            </div>
                        ) : (
                            <canvas ref={outRef} className="cow-canvas mx-auto" />
                        )}
                    </div>
                </div>

                <video ref={videoRef} src={VIDEO_SRC} muted playsInline preload="auto" aria-hidden
                       className="pointer-events-none absolute h-px w-px opacity-0" />

                <div className="pointer-events-none absolute -bottom-2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 flex items-center gap-2 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-ok shadow-[0_0_8px_#2fbf71]" />
                    <b className="text-[12px] font-black text-brand-deep" style={{ color: 'color-mix(in srgb, #012a2a calc((1 - var(--lab)) * 100%), #f7e8cb)' }}>{L.name}</b>
                    <span className="text-[10px] font-bold" style={{ color: 'color-mix(in srgb, #4a6b6b calc((1 - var(--lab)) * 100%), rgba(255,255,255,.5))' }}>{L.role}</span>
                </div>
            </div>

            {/* ---------- TIMELINE ---------- */}
            <div className="relative z-30 mt-5 lg:mt-0 lg:absolute lg:bottom-[6vh] lg:left-1/2 lg:w-[min(600px,64vw)] lg:-translate-x-1/2" style={{ opacity: fade }}>
                <div className="hud-dark flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                    <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? L.pause : L.play}
                            className={`icon-btn !w-10 !h-10 shrink-0 ${playing ? 'icon-btn-gold' : ''}`}>
                        {playing ? (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1.5" /><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" /></svg>
                        ) : (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
                        )}
                    </button>
                    <div className="scrub-track" role="slider" tabIndex={0} aria-label={L.scrub} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p.pos * 100)}
                         onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(); setPlaying(false); seek((e.clientX - r.left) / r.width); }}
                         onKeyDown={(e) => { if (e.key === 'ArrowRight') { setPlaying(false); seek(p.pos + 0.04); } if (e.key === 'ArrowLeft') { setPlaying(false); seek(p.pos - 0.04); } }}>
                        <span ref={fillRef} className="scrub-fill" style={{ width: `${p.pos * 100}%` }} />
                        {[0, 25, 50, 75, 100].map((x) => <i key={x} style={{ left: `${x}%` }} />)}
                        <span ref={headRef} className="scrub-head" style={{ left: `${p.pos * 100}%` }} />
                    </div>
                    <span ref={timeRef} className="text-[10px] font-black text-brand-gold tabular-nums shrink-0" dir="ltr">0.4s</span>
                </div>
                <p className="mt-2 text-center text-[10px] font-bold text-brand-deep/45" style={{ color: 'color-mix(in srgb, #4a6b6b calc((1 - var(--lab)) * 100%), rgba(255,255,255,.4))' }}>{L.hint}</p>
            </div>

            {/* ---------- CONTROL HUD ---------- */}
            <div className="relative z-30 mt-5 lg:mt-0 lg:absolute lg:top-[13vh] lg:end-[3vw] lg:w-[300px]" style={{ opacity: fade }}>
                <div className="hud rounded-3xl overflow-hidden">
                    <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-brand-deep/8">
                        <b className="text-[12px] font-black text-brand-deep">{L.panel}</b>
                        <span className="text-[9px] font-black text-brand-cyan bg-brand-soft px-2 py-1 rounded-full whitespace-nowrap">{L.src}: {L.srcs[media]}</span>
                    </div>
                    <div className="hud-scroll p-4 space-y-3">
                        <div>
                            <span className="block text-[10px] font-extrabold text-brand-deep/65 mb-1.5">{L.states}</span>
                            <div className="flex flex-wrap gap-1.5">
                                {L.exprs.map((x, i) => (
                                    <button key={x} type="button" data-on={exprIdx === i} className="ctl-chip"
                                            onClick={() => { setPlaying(false); seek(i / 4); }}>{x}</button>
                                ))}
                            </div>
                        </div>
                        {slider(L.scrub, 'pos', 0, 100, 1, (n) => `${Math.round(n)}%`)}
                        {slider(L.speed, 'speed', 0.5, 3, 0.5, (n) => `${n}×`)}
                        {slider(L.scale, 'scale', 70, 135, 1, (n) => `${n}%`)}
                        {slider(L.orbit, 'orbit', -40, 40, 1, (n) => `${n}°`)}
                        {slider(L.lift, 'lift', -60, 60, 1, (n) => `${n}px`)}
                        {slider(L.glow, 'glow', 0, 100, 1, (n) => `${n}`)}
                        <div className="pt-1 border-t border-brand-deep/8 space-y-3">
                            {slider(L.key, 'key', 0, 100, 1, (n) => `${n}`)}
                            {slider(L.feather, 'feather', 0, 100, 1, (n) => `${n}`)}
                            {slider(L.crop, 'crop', 74, 96, 1, (n) => `${n}%`)}
                        </div>
                        {toggle(L.shadow, 'shadow')}
                        {toggle(L.halo, 'halo')}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                            <button type="button" className="ctl-chip" onClick={() => { setP(DEF); live.current.pos = DEF.pos; setPlaying(!reduced); }}>{L.reset}</button>
                            <button type="button" className="ctl-chip" onClick={() => setP((prev) => ({ ...prev, pos: Math.random(), orbit: Math.round((Math.random() - 0.5) * 60), lift: Math.round((Math.random() - 0.5) * 60), glow: 30 + Math.round(Math.random() * 60), scale: 88 + Math.round(Math.random() * 40) }))}>{L.rand}</button>
                            <button type="button" className="ctl-chip !bg-brand-deep !text-brand-gold !border-brand-deep" onClick={exportPNG}>{L.png}</button>
                            {media === 'vector' && <button type="button" className="ctl-chip !bg-brand-gold !text-brand-deep !border-brand-gold" onClick={exportSVG}>{L.svg}</button>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}