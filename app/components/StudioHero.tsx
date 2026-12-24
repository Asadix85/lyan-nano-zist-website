'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import CowStage from './CowStage';

const T = {
    fa: {
        blurred: 'با «مِهری» آشنا شوید — راویِ سفرِ یک نمونهٔ لبنی، از دامداری تا آزمایشگاه.',
        typed: 'خوش آمدید. دقتِ طبیعی، کارِ هر روزِ ماست. حالا، نمونهٔ شما چه می‌گوید؟',
        pills: ['یک ایده را مطرح کنید', 'نمونه بفرستید', 'کیت را ببینید', 'چرخهٔ فاژ را ببینید'],
        reach: 'با ما در تماس باشید:', copied: 'کپی شد',
        scroll: 'اسکرول کنید تا فضا عوض شود', studio: 'استودیو', ghost: 'مِهری',
    },
    en: {
        blurred: "Meet Mehri — the dairy cow narrating a sample's journey, from barn to lab.",
        typed: 'Glad you stopped in. Natural precision is our daily work. So — what does your sample say?',
        pills: ['Pitch us an idea', 'Send a sample', 'See the kit', 'See the phage cycle'],
        reach: 'Reach us:', copied: 'Copied',
        scroll: 'Scroll to change the space', studio: 'Studio', ghost: 'MEHRI',
    },
};
const EMAIL = 'info@lyannanozist.com';
const HREFS = ['#consultation', '#consultation', '#kit', '#lytic'];

function Typewriter({ text, speed = 34, delay = 500 }: { text: string; speed?: number; delay?: number }) {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(text.length); return; }
        setN(0);
        let i = 0, timer = 0;
        const start = window.setTimeout(() => {
            timer = window.setInterval(() => {
                i += 1; setN(i);
                if (i >= text.length) window.clearInterval(timer);
            }, speed);
        }, delay);
        return () => { window.clearTimeout(start); window.clearInterval(timer); };
    }, [text, speed, delay]);
    return <span>{text.slice(0, n)}{n < text.length && <span className="caret" aria-hidden />}</span>;
}

export default function StudioHero({ locale }: { locale: 'fa' | 'en' }) {
    const L = T[locale];
    const [copied, setCopied] = useState(false);
    const [pillsIn, setPillsIn] = useState(false);
    const copyTimer = useRef(0);

    useEffect(() => {
        const t = window.setTimeout(() => setPillsIn(true), 900);
        return () => { window.clearTimeout(t); window.clearTimeout(copyTimer.current); };
    }, []);

    const copy = async () => {
        try { await navigator.clipboard.writeText(EMAIL); }
        catch {
            const ta = document.createElement('textarea'); ta.value = EMAIL;
            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        }
        setCopied(true);
        window.clearTimeout(copyTimer.current);
        copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    };

    return (
        <section id="studio" className="relative min-h-[100svh] overflow-hidden scroll-mt-24 flex flex-col justify-center pt-28 pb-12 lg:block lg:pt-0 lg:pb-0">
            {/* giant ghost type behind the character */}
            <div className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 text-center" aria-hidden>
        <span className="ghost-type block text-[clamp(90px,20vw,300px)]"
              style={{ color: 'color-mix(in srgb, #012a2a calc((1 - var(--lab)) * 100%), #17e3d4)', opacity: 0.07 }}>
          {L.ghost}
        </span>
            </div>

            <div className="container mx-auto px-6 lg:px-0 relative z-30 lg:static">
                <div className="lg:absolute lg:top-[14vh] lg:start-[4vw] lg:w-[clamp(290px,25vw,390px)]" style={{ opacity: 'calc(1 - var(--lab) * 1.25)' }}>
                    <div className="inline-flex items-center gap-2 mb-5 text-[11px] font-extrabold tracking-[0.24em] uppercase text-brand-deep/55">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                        {L.studio} · LYAN NANO ZIST
                    </div>

                    <p className="editorial text-[clamp(15px,2.4vw,20px)] leading-[1.35] text-brand-deep/60 mb-4 select-none" style={{ filter: 'blur(4px)' }} aria-hidden>
                        {L.blurred}
                    </p>

                    <h1 className="text-[clamp(19px,2.6vw,27px)] leading-[1.5] font-black text-brand-deep mb-6 min-h-[4.5em]">
                        <Typewriter text={L.typed} />
                    </h1>

                    <div className="flex flex-wrap gap-2"
                         style={{ opacity: pillsIn ? 1 : 0, transform: pillsIn ? 'none' : 'translateY(10px)', transition: 'opacity .5s ease, transform .5s ease' }}>
                        {L.pills.map((x, i) => (
                            <Link key={x} href={HREFS[i]} className={`pill font-bold ${i === 0 ? 'btn-shimmer !text-brand-deep' : i === 3 ? 'pill-ink' : 'pill-light'}`}>{x}</Link>
                        ))}
                        <button type="button" onClick={copy} className="pill pill-gold font-bold">
                            <span>{L.reach} <span className="underline underline-offset-2" dir="ltr">{copied ? L.copied : EMAIL}</span></span>
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                                {copied ? <path d="M5 13l4 4L19 7" /> : <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>}
                            </svg>
                        </button>
                    </div>

                    <div className="mt-8 hidden lg:flex items-center gap-3 text-brand-deep/50">
                        <span className="text-[11px] font-extrabold tracking-wide">{L.scroll}</span>
                        <span className="relative w-16 h-[2px] bg-brand-deep/15 overflow-hidden rounded">
              <span className="absolute inset-y-0 start-0 w-6 bg-brand-cyan rounded" style={{ transform: 'translateX(calc(var(--lab) * 260%))' }} />
            </span>
                    </div>
                </div>
            </div>

            <CowStage locale={locale} />
        </section>
    );
}