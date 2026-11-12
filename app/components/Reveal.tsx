'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
    children: ReactNode;
    className?: string;
    /** تأخیر انیمیشن به میلی‌ثانیه */
    delay?: number;
    /** فقط یک‌بار پخش شود */
    once?: boolean;
};

/**
 * انیمیشن ظاهر شدن هنگام اسکرول — با احترام به prefers-reduced-motion
 */
export default function Reveal({
                                   children,
                                   className = '',
                                   delay = 0,
                                   once = true,
                               }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduced) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    if (once) observer.disconnect();
                } else if (!once) {
                    setVisible(false);
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [once]);

    return (
        <div
            ref={ref}
            className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
            style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
        >
            {children}
        </div>
    );
}
