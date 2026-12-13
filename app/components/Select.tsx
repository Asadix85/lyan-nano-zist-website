'use client';
import { useEffect, useId, useRef, useState } from 'react';

export type SelectOption = { value: string; label: string };

export default function Select({
                                   id, value, onChange, options, ariaLabel, className = '', buttonClassName = '',
                               }: {
    id?: string; value: string; onChange: (v: string) => void; options: SelectOption[];
    ariaLabel?: string; className?: string; buttonClassName?: string;
}) {
    const auto = useId();
    const listId = `sel-${id ?? auto}`;
    const [open, setOpen] = useState(false);
    const [up, setUp] = useState(false);
    const [active, setActive] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const selected = options.find((o) => o.value === value) ?? options[0];

    useEffect(() => {
        if (!open) return;
        const onDoc = (e: MouseEvent) => { if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false); };
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
        document.addEventListener('mousedown', onDoc);
        document.addEventListener('keydown', onKey);
        return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
    }, [open]);

    useEffect(() => {
        if (!open || !listRef.current) return;
        const el = listRef.current.children[active] as HTMLElement | undefined;
        el?.scrollIntoView({ block: 'nearest' });
    }, [active, open]);

    const openList = () => {
        const r = btnRef.current?.getBoundingClientRect();
        if (r) setUp(r.bottom + 268 > window.innerHeight && r.top > 280);
        setActive(Math.max(0, options.findIndex((o) => o.value === value)));
        setOpen(true);
    };
    const commit = (i: number) => { onChange(options[i].value); setOpen(false); btnRef.current?.focus(); };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (!open) {
            if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList(); }
            return;
        }
        if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % options.length); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + options.length) % options.length); }
        else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
        else if (e.key === 'End') { e.preventDefault(); setActive(options.length - 1); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); commit(active); }
        else if (e.key.length === 1) {
            const i = options.findIndex((o) => o.label.trim().toLowerCase().startsWith(e.key.toLowerCase()));
            if (i >= 0) setActive(i);
        }
    };

    return (
        <div ref={rootRef} className={`relative ${className}`}>
            <button
                ref={btnRef}
                id={id}
                type="button"
                role="combobox"
                aria-expanded={open}
                aria-haspopup="listbox"
                aria-controls={listId}
                aria-label={ariaLabel}
                onClick={() => (open ? setOpen(false) : openList())}
                onKeyDown={onKeyDown}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border-[1.5px] bg-brand-paper text-start text-sm font-bold text-brand-dark outline-none transition focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 hover:border-brand-cyan/50 ${open ? 'border-brand-cyan ring-4 ring-brand-cyan/10 bg-white' : 'border-brand-dark/15'} ${buttonClassName}`}
            >
                <span className="truncate">{selected?.label}</span>
                <svg className={`w-4 h-4 shrink-0 text-brand-cyan transition-transform duration-300 ${open ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
            </button>

            {open && (
                <ul
                    ref={listRef}
                    id={listId}
                    role="listbox"
                    aria-label={ariaLabel}
                    className={`pop-scroll absolute inset-x-0 z-50 max-h-64 overflow-y-auto rounded-2xl border border-brand-dark/10 bg-white p-1.5 shadow-[0_24px_50px_-18px_rgba(1,42,42,0.35)] ${up ? 'bottom-full mb-2 origin-bottom select-pop-up' : 'top-full mt-2 origin-top select-pop-down'}`}
                >
                    {options.map((o, i) => {
                        const isSel = o.value === value;
                        return (
                            <li
                                key={o.value}
                                role="option"
                                aria-selected={isSel}
                                onMouseEnter={() => setActive(i)}
                                onClick={() => commit(i)}
                                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                                    isSel ? 'bg-brand-dark text-brand-gold' : i === active ? 'bg-brand-soft text-brand-dark' : 'text-brand-muted'
                                }`}
                            >
                                <span className="truncate">{o.label}</span>
                                {isSel && (
                                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}