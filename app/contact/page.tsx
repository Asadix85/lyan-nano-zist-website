'use client';
import dynamic from 'next/dynamic';
import { useI18n } from '@/app/components/I18nProvider';
import WorldBackdrop from '@/app/components/WorldBackdrop';
import StudioHero from '@/app/components/StudioHero';
import LyticScroll from '@/app/components/LyticScroll';
import Reveal from '@/app/components/Reveal';
import LogoMark from '@/app/components/LogoMark';
import { KitPanel, Microbiome, Industries, Faq } from '@/app/components/LabBits';

const ConsultationForm = dynamic(() => import('@/app/components/ConsultationForm'), {
    loading: () => <div className="h-72 rounded-3xl bg-white/10 animate-pulse" aria-hidden />,
    ssr: false,
});

const T = {
    fa: {
        thresholdA: 'همان نمونه،',
        thresholdB: 'وارد آزمایشگاه می‌شود.',
        thresholdSub:
            'دیوارِ کرمِ استودیو تیره می‌شود و میزِ سبزِ آزمایشگاه جلو می‌آید؛ از دامداری تا نتیجهٔ قطعی، کمتر از ۶ ساعت.',
        barn: 'دامداری',
        lab: 'آزمایشگاه',
        environment: 'محیط',
        stats: [
            { value: '< ۶ ساعت', label: 'زمان تا پاسخ قطعی' },
            { value: 'اختصاصی', label: 'مبتنی بر باکتریوفاژ هدفمند' },
            { value: 'در محل', label: 'قابل استفاده در خط تولید و دامداری' },
        ],
        consultA: 'بیایید از نمونهٔ شما',
        consultB: 'شروع کنیم',
        consultDesc:
            'فرم را پر کنید تا در کمتر از یک روز کاری، کارشناس فنی برای ارزیابی اولیهٔ رایگان تماس بگیرد.',
        items: [
            'پاسخ در کمتر از ۲۴ ساعت کاری',
            'ارزیابی اولیهٔ رایگان',
            'محرمانگی کامل اطلاعات',
            'امکان بازدید از خط تولید',
        ],
        formTitle: 'فرم درخواست مشاوره',
        formHint: 'فیلدهای ستاره‌دار الزامی‌اند؛ ایمیل یا تلفن کافی است.',
        call: 'تماس مستقیم',
        mail: 'ایمیل',
        marquee: [
            'صنایع لبنی',
            'دام و طیور',
            'آبزیان',
            'صنایع دارویی',
            'کنترل کیفیت غذا',
            'پایش محیطی',
            'پروتئین صادراتی',
        ],
        strip: 'دانش‌بنیان · اصفهان · زیست‌فناوری فاژی',
        products: 'محصولات',
        contact: 'تماس با ما',
    },
    en: {
        thresholdA: 'The same sample',
        thresholdB: 'enters the laboratory.',
        thresholdSub:
            'The cream studio wall darkens and the teal lab bench steps forward; barn to definitive answer, under 6 hours.',
        barn: 'Barn',
        lab: 'Laboratory',
        environment: 'Environment',
        stats: [
            { value: '< 6 hrs', label: 'Time to definitive answer' },
            { value: 'Targeted', label: 'Driven by specific bacteriophages' },
            { value: 'On-site', label: 'Built for production lines & barns' },
        ],
        consultA: "Let's start with",
        consultB: 'your sample',
        consultDesc:
            'Fill the form and a technical specialist will contact you within one business day for a free initial assessment.',
        items: [
            'Reply within 24 business hours',
            'Free initial assessment',
            'Full confidentiality',
            'Production-line visits',
        ],
        formTitle: 'Consultation request',
        formHint: 'Starred fields are required; email or phone is enough.',
        call: 'Direct call',
        mail: 'Email',
        marquee: [
            'Dairy',
            'Livestock & Poultry',
            'Aquaculture',
            'Pharma',
            'Food QC',
            'Environmental monitoring',
            'Export protein',
        ],
        strip: 'Knowledge-based · Isfahan · Phage biotechnology',
        products: 'Products',
        contact: 'Contact us',
    },
};

export default function Home() {
    const { locale } = useI18n();
    const loc = locale === 'fa' ? 'fa' : 'en';
    const L = T[loc];

    return (
        <div className="relative">
            <WorldBackdrop />

            <div className="relative z-10">
                <StudioHero locale={loc} />

                {/* سکشن انتقال از دامداری به آزمایشگاه */}
                <section id="threshold" className="relative min-h-[82svh] flex items-center py-20 scroll-mt-16">
                    <div className="container mx-auto px-6 text-center max-w-4xl">
                        <div className="inline-flex items-center gap-3 glass-dark rounded-full px-5 py-2 mb-8 text-[11px] font-extrabold text-white/75">
                            <span>{L.environment}</span>
                            <span className="text-brand-gold">{L.barn}</span>
                            <span className="relative w-24 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <span
                    className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-brand-gold to-brand-glow"
                    style={{ width: 'calc(var(--lab) * 100%)' }}
                />
              </span>
                            <span className="text-brand-glow">{L.lab}</span>
                        </div>

                        <h2
                            className="text-3xl md:text-5xl font-black leading-tight"
                            style={{
                                color: 'color-mix(in srgb, #012a2a calc((1 - var(--lab)) * 100%), #ffffff)',
                            }}
                        >
                            {L.thresholdA}
                            <span className="block text-brand-gold mt-1">{L.thresholdB}</span>
                        </h2>

                        <p
                            className="mt-5 mx-auto max-w-2xl font-medium leading-relaxed md:text-lg"
                            style={{
                                color:
                                    'color-mix(in srgb, #4a6b6b calc((1 - var(--lab)) * 100%), rgba(255,255,255,.68))',
                            }}
                        >
                            {L.thresholdSub}
                        </p>

                        {/* ۳ کارت شاخص کلیدی */}
                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
                            {L.stats.map((s) => (
                                <div
                                    key={s.value}
                                    className="glass-dark rounded-2xl px-5 py-5 border border-white/10 transition hover:border-brand-glow/40"
                                >
                                    <div className="text-2xl font-black text-brand-glow">{s.value}</div>
                                    <div className="mt-1.5 text-xs font-bold text-white/75">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* نوار صنایع */}
                <div
                    className="marquee relative border-y border-white/10 bg-brand-deep/45 backdrop-blur-md overflow-hidden py-4"
                    aria-hidden
                >
                    <div className="marquee-track">
                        {[0, 1].map((half) => (
                            <div key={half} className="flex items-center shrink-0" aria-hidden={half === 1}>
                                {L.marquee.map((x) => (
                                    <span
                                        key={x}
                                        className="flex items-center gap-6 px-6 text-[13px] font-bold text-brand-cream/70 whitespace-nowrap"
                                    >
                    {x}
                                        <i className="w-1.5 h-1.5 bg-brand-gold rotate-45 rounded-[1px] opacity-80" />
                  </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                <section id="kit" className="py-24 scroll-mt-24">
                    <div className="container mx-auto px-6">
                        <Reveal>
                            <KitPanel locale={loc} />
                        </Reveal>
                    </div>
                </section>

                <LyticScroll locale={loc} />

                <section className="py-24">
                    <div className="container mx-auto px-6">
                        <Reveal>
                            <Microbiome locale={loc} />
                        </Reveal>
                    </div>
                </section>

                <section id="industries" className="py-24 scroll-mt-24">
                    <div className="container mx-auto px-6">
                        <Reveal>
                            <Industries locale={loc} />
                        </Reveal>
                    </div>
                </section>

                {/* بخش مشاوره */}
                <section id="consultation" className="py-24 scroll-mt-24">
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-start">
                            <Reveal className="lg:col-span-5 space-y-6">
                                <LogoMark className="w-16 h-16" />
                                <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                                    {L.consultA}
                                    <span className="block text-brand-glow">{L.consultB}</span>
                                </h2>
                                <p className="text-white/65 font-medium leading-relaxed">{L.consultDesc}</p>
                                <ul className="space-y-3">
                                    {L.items.map((x) => (
                                        <li key={x} className="flex items-center gap-3 text-sm font-bold text-white/85">
                      <span className="w-6 h-6 rounded-lg bg-brand-glow/15 text-brand-glow flex items-center justify-center shrink-0">
                        <svg
                            className="w-3.5 h-3.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={3}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                                            {x}
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap gap-3 pt-2">
                                    <a
                                        href="tel:+983133934567"
                                        className="glass-dark flex items-center gap-3 rounded-2xl px-4 py-3 hover:border-brand-glow/50 transition"
                                    >
                                        <svg
                                            className="w-5 h-5 text-brand-glow"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" />
                                        </svg>
                                        <span>
                      <small className="block text-[10px] text-white/45 font-bold">{L.call}</small>
                      <b className="text-sm text-white" dir="ltr">
                        +98 31 3393 4567
                      </b>
                    </span>
                                    </a>
                                    <a
                                        href="mailto:info@lyannanozist.com"
                                        className="glass-dark flex items-center gap-3 rounded-2xl px-4 py-3 hover:border-brand-glow/50 transition"
                                    >
                                        <svg
                                            className="w-5 h-5 text-brand-glow"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <rect x="2" y="4" width="20" height="16" rx="3" />
                                            <path d="m2 7 10 7L22 7" />
                                        </svg>
                                        <span>
                      <small className="block text-[10px] text-white/45 font-bold">{L.mail}</small>
                      <b className="text-sm text-white" dir="ltr">
                        info@lyannanozist.com
                      </b>
                    </span>
                                    </a>
                                </div>
                            </Reveal>

                            <Reveal className="lg:col-span-7">
                                <div className="bg-white rounded-[2rem] p-7 sm:p-9 shadow-2xl border border-brand-deep/5">
                                    <h3 className="text-lg font-black text-brand-deep mb-1">{L.formTitle}</h3>
                                    <p className="text-xs text-brand-muted font-medium mb-6">{L.formHint}</p>
                                    <ConsultationForm />
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                <section className="py-24">
                    <div className="container mx-auto px-6">
                        <Reveal>
                            <Faq locale={loc} />
                        </Reveal>
                    </div>
                </section>

                <section className="py-12 border-t border-white/10 bg-brand-deep/55 backdrop-blur-md">
                    <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <LogoMark className="w-14 h-14" />
                            <div>
                                <div className="text-white font-black">
                                    {loc === 'fa' ? 'لیان نانو زیست' : 'Lyan Nano Zist'}
                                </div>
                                <div className="text-white/45 text-xs font-medium">{L.strip}</div>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <a
                                href="/products"
                                className="btn-neon px-5 py-2.5 rounded-xl font-bold text-sm"
                            >
                                {L.products}
                            </a>
                            <a
                                href="/contact"
                                className="btn-shimmer px-5 py-2.5 rounded-xl font-black text-sm"
                            >
                                {L.contact}
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}