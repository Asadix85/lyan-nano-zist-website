'use client';
import Link from 'next/link';
import { useRef } from 'react';

type Variant = 'gold' | 'lab' | 'ghost';
type Props = {
    href?: string; onClick?: () => void; type?: 'button' | 'submit';
    variant?: Variant; className?: string; children: React.ReactNode;
    ariaLabel?: string; disabled?: string | boolean; small?: boolean;
};

export default function Btn({ href, onClick, type = 'button', variant = 'gold', className = '', children, ariaLabel, disabled, small }: Props) {
    const ref = useRef<HTMLElement | null>(null);

    const move = (e: React.PointerEvent) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        el.style.transform = `translate(${((px - 0.5) * 9).toFixed(2)}px, ${((py - 0.5) * 7 - 2).toFixed(2)}px)`;
    };
    const leave = () => { const el = ref.current; if (el) el.style.transform = ''; };

    const cls = `btn btn-spot btn-${variant} ${small ? 'btn-sm' : ''} ${className}`;
    const inner = <span className="relative z-[1] inline-flex items-center gap-2">{children}</span>;
    const handlers = { onPointerMove: move, onPointerLeave: leave };

    if (href && href.startsWith('/')) {
        return (
            <Link href={href} aria-label={ariaLabel} className={cls} ref={ref as React.Ref<HTMLAnchorElement>} {...handlers}>
                {inner}
            </Link>
        );
    }
    if (href) {
        return (
            <a href={href} aria-label={ariaLabel} className={cls} ref={ref as React.Ref<HTMLAnchorElement>} {...handlers}>
                {inner}
            </a>
        );
    }
    return (
        <button type={type} onClick={onClick} aria-label={ariaLabel} disabled={Boolean(disabled)}
                className={`${cls} disabled:opacity-60`} ref={ref as React.Ref<HTMLButtonElement>} {...handlers}>
            {inner}
        </button>
    );
}