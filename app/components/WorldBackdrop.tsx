'use client';
import { useEffect, useSyncExternalStore } from 'react';

let percent = 0;
const subs = new Set<() => void>();

export function useWorldPercent() {
    return useSyncExternalStore(
        (cb) => { subs.add(cb); return () => { subs.delete(cb); }; },
        () => percent,
        () => 0
    );
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

type Mote = { x: number; y: number; vx: number; vy: number; r: number; gold: boolean };

export default function WorldBackdrop() {
    useEffect(() => {
        const root = document.documentElement;
        const canvas = document.getElementById('world-canvas') as HTMLCanvasElement | null;
        const ctx = canvas?.getContext('2d') ?? null;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let motes: Mote[] = [], w = 0, h = 0, raf = 0, last = performance.now(), lab = 0;

        const size = () => {
            if (!canvas || !ctx) return;
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const n = Math.max(28, Math.min(76, Math.round((w * h) / 21000)));
            motes = Array.from({ length: n }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.26, vy: (Math.random() - 0.5) * 0.26,
                r: 1 + Math.random() * 2.1, gold: Math.random() < 0.22,
            }));
        };

        const paint = (dt: number) => {
            if (!ctx) return;
            ctx.clearRect(0, 0, w, h);
            const k = dt / 16.6;
            const speed = 0.3 + lab * 0.95;
            for (const m of motes) {
                m.x += m.vx * k * speed; m.y += m.vy * k * speed;
                if (m.x < -12) m.x = w + 12; if (m.x > w + 12) m.x = -12;
                if (m.y < -12) m.y = h + 12; if (m.y > h + 12) m.y = -12;
            }
            if (lab > 0.3) {
                ctx.lineWidth = 1;
                const la = (lab - 0.3) / 0.7;
                for (let i = 0; i < motes.length; i++) for (let j = i + 1; j < motes.length; j++) {
                    const a = motes[i], b = motes[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
                    if (d2 < 11000) {
                        ctx.strokeStyle = `rgba(23,227,212,${((1 - Math.sqrt(d2) / 105) * 0.14 * la).toFixed(3)})`;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
            }
            const c = mix([214, 178, 108], [23, 227, 212], lab);
            for (const m of motes) {
                const r = m.r * (1.5 - lab * 0.55);
                ctx.fillStyle = m.gold
                    ? `rgba(232,162,61,${0.4 + lab * 0.35})`
                    : `rgba(${c[0]},${c[1]},${c[2]},${0.3 + lab * 0.34})`;
                ctx.beginPath(); ctx.arc(m.x, m.y, r, 0, 6.2832); ctx.fill();
            }
        };

        const frame = (now: number) => {
            const dt = Math.min(50, now - last); last = now;
            const span = Math.max(320, window.innerHeight * 1.05);
            lab = clamp(window.scrollY / span);
            const wallTop = mix([248, 238, 218], [1, 42, 42], lab);
            const wallBot = mix([233, 213, 179], [0, 51, 51], lab);
            root.style.setProperty('--lab', lab.toFixed(3));
            root.style.setProperty('--wall-top', rgb(wallTop));
            root.style.setProperty('--wall-bot', rgb(wallBot));
            root.style.setProperty('--nav-bg', `rgba(${mix([255, 252, 246], [1, 34, 34], lab).join(',')},${(0.78 + lab * 0.1).toFixed(2)})`);
            root.style.setProperty('--nav-ink', rgb(mix([18, 48, 44], [247, 232, 203], lab)));
            root.style.setProperty('--nav-line', `rgba(${mix([18, 48, 44], [23, 227, 212], lab).join(',')},${(0.12 + lab * 0.1).toFixed(2)})`);
            const pct = Math.round(lab * 100);
            if (pct !== percent) { percent = pct; subs.forEach((f) => f()); }
            if (!document.hidden && !reduced) paint(dt);
            raf = requestAnimationFrame(frame);
        };

        size();
        if (reduced) paint(16);
        window.addEventListener('resize', size);
        raf = requestAnimationFrame(frame);
        return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); };
    }, []);

    return (
        <div className="world" aria-hidden>
            <div className="world-wall" />
            <div className="world-plaster" />
            <div className="world-shaft" />
            <div className="world-grid" />
            <div className="world-floor">
                <div className="world-floor-panels" />
            </div>
            <div className="aurora-blob animate-drift" style={{ width: 460, height: 460, top: '-12%', insetInlineStart: '-8%', background: 'rgba(255,204,102,.2)', opacity: 'calc(.5 + .3 * var(--lab))' }} />
            <div className="aurora-blob animate-drift-rev" style={{ width: 400, height: 400, bottom: '4%', insetInlineEnd: '-6%', background: 'rgba(23,227,212,.22)', opacity: 'var(--lab)' }} />
            <canvas id="world-canvas" className="world-canvas" />
            <div className="world-vignette" />
        </div>
    );
}