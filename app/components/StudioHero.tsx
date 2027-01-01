'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const T = {
    fa: {
        eyebrow: 'زیست‌فناوری فاژی · اصفهان',
        blurred: 'با «مِهری» آشنا شوید — راویِ سفرِ یک نمونهٔ لبنی، از دامداری تا آزمایشگاه.',
        typed: 'خوش آمدید. دقتِ طبیعی، کارِ هر روزِ ماست. حالا، نمونهٔ شما چه می‌گوید؟',
        pills: ['یک ایده را مطرح کنید', 'نمونه بفرستید', 'کیت را ببینید', 'چرخهٔ فاژ را ببینید'],
        reach: 'ایمیل مستقیم:',
        copied: 'کپی شد ✓',
        scroll: 'برای ورود به آزمایشگاه اسکرول کنید',
        badgeHint: 'ماوس را چپ و راست حرکت دهید',
    },
    en: {
        eyebrow: 'Phage Biotechnology · Isfahan',
        blurred: "Meet Mehri — the dairy cow narrating a sample's journey, from barn to lab.",
        typed: 'Glad you stopped in. Natural precision is our daily work. So — what does your sample say?',
        pills: ['Pitch us an idea', 'Send a sample', 'See the kit', 'See the phage cycle'],
        reach: 'Direct email:',
        copied: 'Copied ✓',
        scroll: 'Scroll to enter the lab',
        badgeTitle: 'Mehri · Interactive guide',
        badgeHint: 'Move your cursor left & right',
    },
};

const COPY = {
    fa: {
        titleA: 'تشخیص دقیق برای لبنیات،',
        titleB: 'با کمک باکتریوفاژ',
        sub: 'از دامداری تا نتیجهٔ قطعی، کمتر از ۶ ساعت.',
        cta: 'درخواست مشاورهٔ رایگان',
        kit: 'کیت را ببینید',
    },
    en: {
        titleA: 'Precise dairy diagnostics,',
        titleB: 'powered by bacteriophages',
        sub: 'From the barn to a definitive result in under 6 hours.',
        cta: 'Request a free consultation',
        kit: 'See the kit',
    },
};

const VIDEO_SRC = '/cow/cow-scrub.mp4';
const EMAIL = 'info@lyannanozist.com';

function Typewriter({ text, speed = 30, delay = 450 }: { text: string; speed?: number; delay?: number }) {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setN(text.length);
            return;
        }
        setN(0);
        let i = 0;
        let timer = 0;
        const start = window.setTimeout(() => {
            timer = window.setInterval(() => {
                i += 1;
                setN(i);
                if (i >= text.length) window.clearInterval(timer);
            }, speed);
        }, delay);
        return () => {
            window.clearTimeout(start);
            window.clearInterval(timer);
        };
    }, [text, speed, delay]);

    return (
        <span>
      {text.slice(0, n)}
            {n < text.length && <span className="caret" aria-hidden />}
    </span>
    );
}

export default function StudioHero({ locale }: { locale: 'fa' | 'en' }) {
    const L = T[locale];
    const C = COPY[locale];
    const [copied, setCopied] = useState(false);
    const [pillsIn, setPillsIn] = useState(false);
    const copyTimer = useRef(0);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (!finePointer.matches || reducedMotion.matches) return;

        let target = 0.5;
        let current = 0.5;
        let raf = 0;
        let active = !document.hidden;

        const onPointer = (event: PointerEvent) => {
            target = Math.min(1, Math.max(0, event.clientX / window.innerWidth));
        };
        const onVisibility = () => {
            active = !document.hidden;
            if (active && !raf) raf = requestAnimationFrame(tick);
            if (!active && raf) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        };
        const tick = () => {
            raf = 0;
            if (!active) return;
            const video = videoRef.current;
            current += (target - current) * 0.14;
            if (video && Number.isFinite(video.duration) && video.duration > 0 && !video.seeking) {
                const time = current * Math.max(0, video.duration - 0.05);
                if (Math.abs(video.currentTime - time) > 0.08) video.currentTime = time;
            }
            raf = requestAnimationFrame(tick);
        };

        window.addEventListener('pointermove', onPointer, { passive: true });
        document.addEventListener('visibilitychange', onVisibility);
        raf = requestAnimationFrame(tick);

        return () => {
            if (raf) cancelAnimationFrame(raf);
            window.removeEventListener('pointermove', onPointer);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    useEffect(() => {
        const t = window.setTimeout(() => setPillsIn(true), 700);
        return () => {
            window.clearTimeout(t);
            window.clearTimeout(copyTimer.current);
        };
    }, []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = EMAIL;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        setCopied(true);
        window.clearTimeout(copyTimer.current);
        copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    };

    return (
        <section
            id="studio"
            className="relative scroll-mt-24 pt-[76px] text-brand-deep md:min-h-[max(100svh,680px)] overflow-x-clip"
        >
            {/* گرادیان نرم پس‌زمینه استودیو */}
            <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-b from-brand-paper via-brand-paper/95 to-transparent"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -top-24 end-[8%] h-[420px] w-[420px] rounded-full bg-brand-gold/25 blur-[90px]"
            />

            {/* نسخهٔ دسکتاپ: ویدیوی تعاملی مِهری */}
            <div className="hidden md:block md:absolute md:bottom-0 md:end-0 md:top-[76px] md:h-auto md:w-[54%]">
                <video
                    ref={videoRef}
                    src={VIDEO_SRC}
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden
                    className="h-full w-full object-cover [mask-image:linear-gradient(to_bottom,black_72%,transparent)] md:ltr:[mask-image:linear-gradient(to_right,transparent,black_22%,black_100%)] md:rtl:[mask-image:linear-gradient(to_left,transparent,black_22%,black_100%)]"
                />

                {/* برچسب شیشه‌ای راهنمای تعامل روی دسکتاپ */}
                <div className="hidden md:flex items-center gap-3 absolute bottom-10 end-10 rounded-2xl border border-brand-deep/10 bg-white/75 px-4 py-2.5 backdrop-blur-md shadow-lg">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-brand-cyan animate-pulse" aria-hidden />
                    <div className="leading-tight">
                        <div className="text-[11px] font-medium text-brand-muted">{L.badgeHint}</div>
                    </div>
                </div>
            </div>

            {/* محتوای متنی */}
            <div className="relative mx-auto flex w-full max-w-[1560px] px-5 pb-12 pt-8 sm:px-8 md:min-h-[calc(max(100svh,680px)-76px)] md:items-center md:px-12 md:pb-12 md:pt-0">
                <div className="w-full md:w-[49%]">
                    {/* هویت بصری مستقل موبایل؛ بدون ویدیو و بدون وابستگی به hover */}
                    <div className="md:hidden mb-7 flex items-center gap-4 rounded-[1.75rem] border border-brand-deep/10 bg-white/65 p-4 shadow-[0_18px_45px_-30px_rgba(1,42,42,.4)] backdrop-blur-xl">
                        <div className="relative grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-2xl bg-brand-deep/[0.04]">
                            <span className="absolute h-14 w-14 rounded-full border border-brand-cyan/20" />
                            <span className="absolute h-10 w-10 rounded-full border border-brand-golddeep/35" />
                            <span className="relative h-12 w-12"><img src="/logo.final-1.png" alt="" width={337} height={337} className="h-full w-full object-contain" /></span>
                        </div>
                        <div className="min-w-0">
                            <span className="block text-[10px] font-black tracking-[.16em] text-brand-cyan">LYAN NANO ZIST</span>
                            <strong className="mt-1 block text-base font-black text-brand-deep">زیست‌فناوری باکتریوفاژ</strong>
                            <span className="mt-1 block text-xs font-semibold text-brand-muted">راهکارهای تشخیصی و زیست‌کنترل</span>
                        </div>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/25 bg-white/70 px-3.5 py-1.5 text-[11px] font-extrabold text-brand-cyan backdrop-blur-sm mb-5 shadow-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-golddeep" />
                        {L.eyebrow}
                    </div>

                    <h1 className="text-[clamp(30px,8.2vw,56px)] md:text-[clamp(30px,3.8vw,56px)] font-black leading-[1.35] md:leading-[1.3] tracking-tight text-brand-deep">
                        {C.titleA}
                        <span className="block text-brand-cyan">{C.titleB}</span>
                    </h1>

                    <p className="mt-4 text-base font-bold text-brand-dark/85 md:text-xl">
                        {C.sub}
                    </p>

                    <p className="mt-4 min-h-[4.8em] max-w-lg text-sm leading-[1.95] text-brand-muted md:text-[15px] md:leading-[1.85] md:min-h-[3.6em]">
                        <Typewriter text={L.typed} />
                    </p>

                    <div
                        className={`mt-7 flex flex-col gap-3 transition-all duration-500 sm:flex-row sm:items-center ${
                            pillsIn ? 'opacity-100 translate-y-0' : 'translate-y-2 opacity-0'
                        }`}
                    >
                        <Link
                            href="#consultation"
                            className="btn-shimmer inline-flex min-h-12 items-center justify-center rounded-full px-8 text-sm font-black"
                        >
                            {C.cta}
                        </Link>
                        <Link
                            href="#kit"
                            className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-deep/20 bg-white/75 px-7 text-sm font-extrabold text-brand-deep backdrop-blur-sm transition hover:bg-brand-deep hover:text-white"
                        >
                            {C.kit}
                        </Link>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-brand-deep/10 pt-5 text-xs font-bold text-brand-muted sm:text-sm">
                        <Link
                            href="#lytic"
                            className="inline-flex items-center gap-1.5 text-brand-deep underline underline-offset-4 transition hover:text-brand-cyan"
                        >
                            {L.pills[3]}
                        </Link>
                        <button
                            type="button"
                            onClick={copy}
                            className="inline-flex items-center gap-1.5 transition hover:text-brand-cyan"
                        >
                            <span>{L.reach}</span>
                            <span dir="ltr" className="text-brand-deep underline underline-offset-4">
                {copied ? L.copied : EMAIL}
              </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* راهنمای اسکرول پایین Hero */}
            <a
                href="#threshold"
                className="hidden md:inline-flex items-center gap-2 absolute bottom-6 start-1/2 -translate-x-1/2 text-[11px] font-bold text-brand-muted/80 hover:text-brand-cyan transition"
            >
                <span>{L.scroll}</span>
                <svg className="w-3.5 h-3.5 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </a>
        </section>
    );
}