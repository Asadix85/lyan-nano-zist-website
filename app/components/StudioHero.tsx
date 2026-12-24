'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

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
const COPY = {
    fa: { title: 'تشخیص دقیق برای لبنیات، با کمک باکتریوفاژ', sub: 'از دامداری تا نتیجهٔ قطعی، کمتر از ۶ ساعت.', cta: 'درخواست مشاورهٔ رایگان', kit: 'کیت را ببینید' },
    en: { title: 'Precise dairy diagnostics, powered by bacteriophages', sub: 'From the barn to a definitive result in under 6 hours.', cta: 'Request a free consultation', kit: 'See the kit' },
};
const VIDEO_SRC = '/cow/cow-scrub.mp4';
const EMAIL = 'info@lyannanozist.com';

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

    const videoRef = useRef<HTMLVideoElement>(null);

    // جای ماوس (چپ تا راست صفحه) زاویهٔ سرِ گاو را تعیین می‌کند
    useEffect(() => {
        let target = 0.5, current = 0.5, raf = 0;
        let idle = window.matchMedia('(hover: none)').matches
            && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const onPointer = (e: PointerEvent) => {
            idle = false;
            target = Math.min(1, Math.max(0, e.clientX / window.innerWidth));
        };
        const tick = () => {
            const v = videoRef.current;
            if (idle) target = 0.5 + 0.4 * Math.sin(performance.now() / 1800);
            current += (target - current) * 0.14;
            if (v && v.duration && !v.seeking) {
                const time = current * (v.duration - 0.05);
                if (Math.abs(v.currentTime - time) > 0.03) v.currentTime = time;
            }
            raf = requestAnimationFrame(tick);
        };
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('pointerdown', onPointer, { passive: true });
        raf = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('pointermove', onPointer);
            window.removeEventListener('pointerdown', onPointer);
        };
    }, []);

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

    const C = COPY[locale];
    const btn = 'inline-flex min-h-12 items-center justify-center rounded-full px-7 text-sm font-extrabold transition-colors';

    return (
        <section id="studio" className="relative scroll-mt-24 pt-[72px] text-brand-deep md:min-h-[max(100svh,640px)]">
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-brand-paper from-80% to-transparent" />

            {/* موبایل: گاو بالای متن. دسکتاپ: گاو در نیمهٔ مقابلِ متن */}
            <div className="relative h-[44svh] min-h-[260px] [mask-image:linear-gradient(to_bottom,black_70%,transparent)] md:absolute md:bottom-0 md:end-0 md:top-[72px] md:h-auto md:w-[55%]">
                <video
                    ref={videoRef}
                    src={VIDEO_SRC}
                    muted
                    playsInline
                    preload="auto"
                    aria-hidden
                    className="h-full w-full object-cover md:ltr:[mask-image:linear-gradient(to_right,transparent,black_25%)] md:rtl:[mask-image:linear-gradient(to_left,transparent,black_25%)]"
                />
            </div>

            <div className="relative mx-auto flex w-full max-w-[1600px] px-5 pb-14 sm:px-8 md:min-h-[calc(max(100svh,640px)-72px)] md:items-center md:px-12 md:pb-0">
                <div className="w-full md:w-[46%]">
                    <h1 className="text-[clamp(28px,3.6vw,54px)] font-black leading-[1.4]">{C.title}</h1>
                    <p className="mt-3 text-base font-bold text-brand-cyan md:text-xl">{C.sub}</p>
                    <p className="mt-4 min-h-[5.4em] max-w-lg text-base leading-[1.8] text-brand-muted md:min-h-[3.6em]">
                        <Typewriter text={L.typed} />
                    </p>

                    <div className={`mt-6 flex flex-col gap-3 transition duration-500 sm:flex-row ${pillsIn ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
                        <Link href="#consultation" className={`${btn} bg-brand-deep text-white hover:bg-brand-cyan`}>{C.cta}</Link>
                        <Link href="#kit" className={`${btn} border border-brand-deep/30 bg-white/60 hover:bg-white`}>{C.kit}</Link>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold">
                        <Link href="#lytic" className="py-2 underline underline-offset-4 hover:text-brand-cyan">{L.pills[3]}</Link>
                        <button type="button" onClick={copy} className="py-2 hover:text-brand-cyan">
                            {L.reach} <span dir="ltr" className="underline underline-offset-4">{copied ? L.copied : EMAIL}</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
