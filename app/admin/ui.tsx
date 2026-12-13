'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

export type Tone = 'ok' | 'danger' | 'info' | 'warn';
export type ToastItem = { id: number; tone: Tone; text: string; action?: { label: string; run: () => void } };

export function useToasts() {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const seq = useRef(1);
    const timers = useRef<number[]>([]);
    useEffect(() => () => { timers.current.forEach((t) => window.clearTimeout(t)); }, []);
    const dismiss = useCallback((id: number) => setToasts((p) => p.filter((t) => t.id !== id)), []);
    const push = useCallback((t: Omit<ToastItem, 'id'>, ms = 6500) => {
        const id = seq.current++;
        setToasts((p) => [...p.slice(-2), { ...t, id }]);
        timers.current.push(window.setTimeout(() => setToasts((p) => p.filter((x) => x.id !== id)), ms));
        return id;
    }, []);
    return { toasts, push, dismiss };
}

const TONE_BG: Record<Tone, string> = {
    ok: 'border-brand-ok/40 bg-[#0d3a2c] text-[#8ff0c0]',
    danger: 'border-brand-danger/40 bg-[#3d1a1a] text-[#ffb3b3]',
    info: 'border-brand-cyan/40 bg-brand-deep text-brand-cream',
    warn: 'border-brand-gold/40 bg-[#3b3016] text-brand-gold',
};

export function ToastStack({ toasts, dismiss }: { toasts: ToastItem[]; dismiss: (id: number) => void }) {
    return (
        <div className="fixed bottom-6 inset-x-0 z-[300] flex flex-col items-center gap-2.5 px-4 pointer-events-none" role="status" aria-live="polite">
            {toasts.map((t) => (
                <div key={t.id} className={`pointer-events-auto flex items-center gap-3 border rounded-2xl px-5 py-3 shadow-2xl text-sm font-bold max-w-md w-full sm:w-auto animate-fade-in-up ${TONE_BG[t.tone]}`}>
                    <span className="flex-1">{t.text}</span>
                    {t.action && (
                        <button type="button" onClick={() => { t.action?.run(); dismiss(t.id); }}
                                className="shrink-0 bg-brand-gold text-brand-deep px-3.5 py-1.5 rounded-lg text-xs font-black hover:bg-white transition">
                            {t.action.label}
                        </button>
                    )}
                    <button type="button" onClick={() => dismiss(t.id)} aria-label="بستن" className="shrink-0 opacity-60 hover:opacity-100 transition">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button>
                </div>
            ))}
        </div>
    );
}

export function Drawer({ open, onClose, title, subtitle, children, footer }: {
    open: boolean; onClose: () => void; title: string; subtitle?: string; children: React.ReactNode; footer?: React.ReactNode;
}) {
    const panel = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!open) return;
        const prev = document.activeElement as HTMLElement | null;
        document.body.style.overflow = 'hidden';
        panel.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'Tab' && panel.current) {
                const f = panel.current.querySelectorAll<HTMLElement>('button,a[href],input,textarea,select,[tabindex]:not([tabindex="-1"])');
                if (!f.length) return;
                const first = f[0], last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        };
        document.addEventListener('keydown', onKey);
        return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus(); };
    }, [open, onClose]);

    return (
        <div className={`fixed inset-0 z-[250] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
            <div onClick={onClose} className={`absolute inset-0 bg-brand-deep/60 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
            <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
                 className={`absolute inset-y-0 end-0 w-full sm:max-w-lg bg-brand-paper shadow-2xl flex flex-col outline-none transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'}`}>
                <div className="bg-brand-deep text-white px-6 py-5 flex items-start gap-4">
                    <div className="min-w-0 flex-1">
                        <h2 className="font-black text-lg leading-snug truncate">{title}</h2>
                        {subtitle && <p className="text-white/50 text-xs font-medium mt-1 truncate" dir="ltr">{subtitle}</p>}
                    </div>
                    <button type="button" onClick={onClose} aria-label="بستن" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand-danger flex items-center justify-center transition shrink-0">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto pop-scroll p-6">{children}</div>
                {footer && <div className="border-t border-brand-dark/10 bg-white p-4 flex flex-wrap gap-2.5">{footer}</div>}
            </div>
        </div>
    );
}

export function ConfirmDialog({ open, title, text, confirmLabel = 'حذف', onConfirm, onCancel }: {
    open: boolean; title: string; text: string; confirmLabel?: string; onConfirm: () => void; onCancel: () => void;
}) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCancel(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open, onCancel]);
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-[280] flex items-center justify-center p-5" role="dialog" aria-modal="true">
            <div onClick={onCancel} className="absolute inset-0 bg-brand-deep/60 backdrop-blur-sm" />
            <div className="relative bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl animate-scale-in text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-danger/12 text-brand-danger flex items-center justify-center">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /><path d="M10 11v6M14 11v6" /></svg>
                </div>
                <h3 className="font-black text-lg text-brand-dark mb-2">{title}</h3>
                <p className="text-sm text-brand-muted font-medium mb-6 leading-relaxed">{text}</p>
                <div className="flex gap-3">
                    <button type="button" onClick={onCancel} className="flex-1 py-3 rounded-xl border-[1.5px] border-brand-dark/15 font-extrabold text-sm text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition">انصراف</button>
                    <button type="button" onClick={onConfirm} className="flex-1 py-3 rounded-xl bg-brand-danger text-white font-extrabold text-sm hover:bg-[#b93a3a] transition">{confirmLabel}</button>
                </div>
            </div>
        </div>
    );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
    return (
        <div className="text-center py-16 px-6">
            <svg className="w-16 h-16 mx-auto mb-5 text-brand-cyan/35" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
                <polygon points="60,20 84,34 84,62 60,76 36,62 36,34" /><path d="M60 76v18M60 94l-16 14M60 94l16 14" />
            </svg>
            <h3 className="font-black text-brand-dark mb-1.5">{title}</h3>
            <p className="text-sm text-brand-muted font-medium">{text}</p>
        </div>
    );
}

export function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
    const map: Record<Tone, string> = {
        ok: 'bg-brand-ok/12 text-[#1d7a49]', danger: 'bg-brand-danger/12 text-brand-danger',
        info: 'bg-brand-cyan/12 text-brand-cyan', warn: 'bg-brand-gold/25 text-[#8a6410]',
    };
    return <span className={`inline-flex items-center gap-1.5 text-[10px] font-black px-2.5 py-1 rounded-full whitespace-nowrap ${map[tone]}`}>{children}</span>;
}