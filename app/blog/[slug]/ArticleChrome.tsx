'use client';
import { useEffect, useState } from 'react';

export default function ArticleChrome({ title }: { title: string }) {
    const [progress, setProgress] = useState(0);
    const [url, setUrl] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setUrl(window.location.href);
        const onScroll = () => {
            const el = document.documentElement;
            const max = el.scrollHeight - el.clientHeight;
            setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const copy = async () => {
        try { await navigator.clipboard.writeText(window.location.href); }
        catch {
            const ta = document.createElement('textarea');
            ta.value = window.location.href;
            document.body.appendChild(ta); ta.select();
            document.execCommand('copy'); ta.remove();
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const enc = encodeURIComponent(url);
    const et = encodeURIComponent(title);
    const share = 'inline-flex items-center gap-2 px-4 py-2 rounded-xl border-[1.5px] border-brand-dark/10 bg-white text-xs font-bold text-brand-dark hover:border-brand-cyan hover:text-brand-cyan hover:-translate-y-0.5 transition';

    return (
        <>
            <div className="fixed top-[72px] inset-x-0 z-40 h-[3px] bg-brand-dark/10" aria-hidden>
                <div className="h-full bg-gradient-to-r from-brand-cyan via-brand-glow to-brand-gold transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={copy}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition hover:-translate-y-0.5 ${copied ? 'bg-brand-ok text-white' : 'bg-brand-dark text-brand-gold hover:bg-brand-cyan hover:text-white'}`}>
                    {copied ? (
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                    ) : (
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                    )}
                    {copied ? 'کپی شد' : 'کپی پیوند'}
                </button>
                <a className={share} aria-label="اشتراک در تلگرام" target="_blank" rel="noopener"
                   href={url ? `https://t.me/share/url?url=${enc}&text=${et}` : undefined}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.6 18.9 19c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-.9.5l.3-4.6L18.2 7c.4-.3-.1-.5-.6-.2L7.3 13.3l-4.5-1.4c-1-.3-1-1 .2-1.4L20.6 3.2c.8-.3 1.5.2 1.3 1.4Z" /></svg>
                    تلگرام
                </a>
                <a className={share} aria-label="اشتراک در واتساپ" target="_blank" rel="noopener"
                   href={url ? `https://wa.me/?text=${et}%20${enc}` : undefined}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.5 14.1c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1a13 13 0 0 1-5.9-5.2c-.6-1-.9-2-.9-2.8 0-.8.4-1.5.8-1.8.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .5.4l.8 1.9c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.3-.1.6.5.9 1.7 2.2 2.9 2.8.3.2.5.1.6 0l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5s0 .8-.2 1.2Z" /></svg>
                    واتساپ
                </a>
                <a className={share} aria-label="اشتراک در لینکدین" target="_blank" rel="noopener"
                   href={url ? `https://www.linkedin.com/sharing/share-offsite/?url=${enc}` : undefined}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21h-4V9Z" /></svg>
                    لینکدین
                </a>
                <span className="ms-auto text-[11px] font-extrabold text-brand-muted whitespace-nowrap">
          {new Intl.NumberFormat('fa-IR').format(Math.round(progress))}٪ خوانده‌شده
        </span>
            </div>
        </>
    );
}