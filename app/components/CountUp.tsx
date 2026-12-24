'use client';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from './I18nProvider';

export default function CountUp({
                                    to,
                                    prefix = '',
                                    suffix = '',
                                    duration = 1300,
                                    className = '',
                                }: {
    to: number;
    prefix?: string;
    suffix?: string;
    duration?: number;
    className?: string;
}) {
    const { locale } = useI18n();
    const ref = useRef<HTMLSpanElement>(null);
    const [val, setVal] = useState(0);
    const done = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setVal(to);
            return;
        }
        let raf = 0;
        const io = new IntersectionObserver(
            (es) => {
                if (!es[0].isIntersecting || done.current) return;
                done.current = true;
                io.disconnect();
                const t0 = performance.now();
                const tick = (now: number) => {
                    const p = Math.min(1, (now - t0) / duration);
                    setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
                    if (p < 1) raf = requestAnimationFrame(tick);
                };
                raf = requestAnimationFrame(tick);
            },
            { threshold: 0.5 }
        );
        io.observe(el);
        return () => {
            io.disconnect();
            cancelAnimationFrame(raf);
        };
    }, [to, duration]);

    const fmt = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(val);
    return (
        <span ref={ref} className={className}>
            {prefix}
            <bdi dir="ltr">{fmt}</bdi>
            {suffix}
        </span>
    );
}