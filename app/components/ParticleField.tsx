'use client';
import { useEffect, useRef } from 'react';

type P = { x: number; y: number; vx: number; vy: number; r: number; gold: boolean };

export default function ParticleField() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const parent = canvas?.parentElement;
        if (!canvas || !parent) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let parts: P[] = [];
        let w = 0;
        let h = 0;
        let raf = 0;
        let last = performance.now();
        let visible = true;
        const pointer = { x: -999, y: -999 };

        const draw = (dt: number) => {
            ctx.clearRect(0, 0, w, h);
            const k = dt / 16.6;
            for (const p of parts) {
                p.x += p.vx * k;
                p.y += p.vy * k;
                const dx = pointer.x - p.x;
                const dy = pointer.y - p.y;
                const d = Math.hypot(dx, dy);
                if (d < 140 && d > 1) {
                    p.x += (dx / d) * 0.12 * k;
                    p.y += (dy / d) * 0.12 * k;
                }
                if (p.x < -10) p.x = w + 10;
                if (p.x > w + 10) p.x = -10;
                if (p.y < -10) p.y = h + 10;
                if (p.y > h + 10) p.y = -10;
            }
            ctx.lineWidth = 1;
            for (let i = 0; i < parts.length; i++) {
                for (let j = i + 1; j < parts.length; j++) {
                    const a = parts[i];
                    const b = parts[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < 12100) {
                        ctx.strokeStyle = `rgba(23,227,212,${((1 - Math.sqrt(d2) / 110) * 0.13).toFixed(3)})`;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }
            for (const p of parts) {
                ctx.fillStyle = p.gold ? 'rgba(255,204,102,.75)' : 'rgba(23,227,212,.6)';
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, 6.2832);
                ctx.fill();
            }
        };

        const loop = (now: number) => {
            if (!visible || document.hidden) {
                raf = 0;
                return;
            }
            const dt = Math.min(50, now - last);
            last = now;
            draw(dt);
            raf = requestAnimationFrame(loop);
        };

        const startLoop = () => {
            if (reduced || raf || !visible || document.hidden) return;
            last = performance.now();
            raf = requestAnimationFrame(loop);
        };

        const size = () => {
            const r = parent.getBoundingClientRect();
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            w = r.width;
            h = r.height;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const n = Math.max(36, Math.min(85, Math.round((w * h) / 16000)));
            parts = Array.from({ length: n }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                r: 1 + Math.random() * 1.6,
                gold: Math.random() < 0.16,
            }));
            if (reduced) draw(16);
        };

        const onMove = (e: PointerEvent) => {
            const r = parent.getBoundingClientRect();
            pointer.x = e.clientX - r.left;
            pointer.y = e.clientY - r.top;
        };
        const onLeave = () => {
            pointer.x = -999;
            pointer.y = -999;
        };
        const onVis = () => {
            if (!document.hidden && visible) startLoop();
            else if (raf) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        };

        size();
        const ro = new ResizeObserver(size);
        ro.observe(parent);
        const io = new IntersectionObserver(
            (es) => {
                visible = es[0].isIntersecting;
                if (visible) startLoop();
                else if (raf) {
                    cancelAnimationFrame(raf);
                    raf = 0;
                }
            },
            { threshold: 0.02 }
        );
        io.observe(canvas);

        parent.addEventListener('pointermove', onMove);
        parent.addEventListener('pointerleave', onLeave);
        document.addEventListener('visibilitychange', onVis);
        startLoop();

        return () => {
            if (raf) cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            parent.removeEventListener('pointermove', onMove);
            parent.removeEventListener('pointerleave', onLeave);
            document.removeEventListener('visibilitychange', onVis);
        };
    }, []);

    return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden />;
}