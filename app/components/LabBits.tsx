'use client';
import { useState } from 'react';
import Link from 'next/link';

type Loc = 'fa' | 'en';

/* ---------------- KIT ---------------- */
const KIT = {
    fa: {
        eyebrow: 'محصول پرچمدار', name: 'PhageParvar™', title: 'کیت تشخیص سریع آلودگی لبنی',
        desc: 'همان نمونه‌ای که مِهری روایت کرد، اینجا در کمتر از یک شیفت کاری به پاسخ می‌رسد؛ بدون کشت چندروزه، بدون باقی‌ماندهٔ شیمیایی.',
        stats: [['< ۶ ساعت', 'زمان پاسخ'], ['۹۸٪', 'اختصاصیت'], ['۱۰² CFU/mL', 'حد تشخیص']],
        feats: ['ویال آمادهٔ مصرف ۲۰ تستی', 'پروتکل گام‌به‌گام فارسی', 'سازگار با برنامهٔ HACCP', 'پشتیبانی فنی اختصاصی'],
        cta: 'درخواست پایلوت', sheet: 'محصولات',
    },
    en: {
        eyebrow: 'Flagship product', name: 'PhageParvar™', title: 'Rapid dairy contamination kit',
        desc: "The sample Mehri narrated gets its answer here in under one working shift — no multi-day culturing, no chemical residues.",
        stats: [['< 6 hrs', 'Response'], ['98%', 'Specificity'], ['10² CFU/mL', 'Detection limit']],
        feats: ['Ready-to-use 20-test vial', 'Step-by-step protocol', 'HACCP compatible', 'Dedicated technical support'],
        cta: 'Request a pilot', sheet: 'Products',
    },
};

export function KitPanel({ locale }: { locale: Loc }) {
    const L = KIT[locale];
    return (
        <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
            <div>
                <span className="lab-eyebrow">{L.eyebrow}</span>
                <h2 className="text-3xl md:text-4xl font-black text-white mt-3 mb-1">{L.title}</h2>
                <div className="editorial text-brand-glow text-lg font-bold mb-4" dir="ltr">{L.name}</div>
                <p className="text-white/60 font-medium leading-relaxed mb-6 max-w-lg">{L.desc}</p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                    {L.stats.map(([v, l]) => (
                        <div key={l} className="glass-dark rounded-2xl px-4 py-3.5 text-center">
                            <div className="text-lg font-black text-brand-gold" dir="ltr">{v}</div>
                            <div className="text-[10px] text-white/50 font-bold mt-1">{l}</div>
                        </div>
                    ))}
                </div>
                <div className="flex flex-wrap gap-3">
                    <Link href="/?product=parvar#consultation" className="btn-shimmer text-brand-deep px-7 py-3.5 rounded-2xl font-black text-sm hover:-translate-y-0.5 transition shadow-xl shadow-brand-gold/20">{L.cta}</Link>
                    <Link href="/products" className="px-7 py-3.5 rounded-2xl font-bold text-sm text-white border-2 border-white/25 hover:border-brand-glow hover:text-brand-glow transition">{L.sheet}</Link>
                </div>
            </div>

            <div className="glass-dark rounded-[2rem] p-7">
                <svg viewBox="0 0 320 200" className="w-full max-w-sm mx-auto mb-6" role="img" aria-label={L.name}>
                    <defs>
                        <linearGradient id="kLiquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe5a0" /><stop offset="1" stopColor="#e8a23d" /></linearGradient>
                        <linearGradient id="kGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(23,227,212,.22)" /><stop offset="1" stopColor="rgba(23,227,212,.06)" /></linearGradient>
                    </defs>
                    <rect x="30" y="158" width="260" height="14" rx="7" fill="#012a2a" />
                    <rect x="46" y="148" width="228" height="12" rx="6" fill="#0a4a4a" />
                    {[70, 140, 210].map((x, i) => (
                        <g key={x} className="animate-float" style={{ animationDelay: `${i * 0.8}s` }}>
                            <rect x={x} y="46" width="40" height="102" rx="12" fill="url(#kGlass)" stroke="#17e3d4" strokeWidth="1.6" />
                            <rect x={x + 5} y={82 - i * 6} width="30" height={61 + i * 6} rx="8" fill="url(#kLiquid)" opacity=".92" />
                            <rect x={x + 6} y="34" width="28" height="16" rx="5" fill="#012a2a" stroke="rgba(23,227,212,.5)" />
                            {i === 1 && <path d={`M${x + 20} 96 l9 5 v7 l-9 7 -9 -7 v-7 Z`} fill="#012a2a" opacity=".9" />}
                            <circle cx={x + 14} cy={108 - i * 4} r="2" fill="#fff" opacity=".6" />
                            <circle cx={x + 26} cy={120 - i * 4} r="1.6" fill="#fff" opacity=".5" />
                        </g>
                    ))}
                </svg>
                <ul className="space-y-3">
                    {L.feats.map((f, i) => (
                        <li key={f} className="reveal-child flex items-center gap-3 text-sm font-bold text-white/85" style={{ '--rd': `${i * 90}ms` } as React.CSSProperties}>
              <span className="w-6 h-6 rounded-lg bg-brand-glow/15 text-brand-glow flex items-center justify-center shrink-0">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
              </span>
                            {f}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

/* ---------------- MICROBIOME ---------------- */
const MB = {
    fa: { eyebrow: 'چرا فاژ؟', title: 'دقتِ شکارچی در برابر بمبِ طیف‌وسیع', phage: 'رویکرد فاژی', anti: 'رویکرد آنتی‌بیوتیکی', viz: 'اثر بر ۱۲ گونهٔ میکروبیوم نمونه', target: 'هدف', healthy: 'گونهٔ سالم', cp: 'تنها ۱ گونهٔ هدف حذف می‌شود؛ ۱۱ گونهٔ مفید دست‌نخورده می‌مانند.', ca: '۹ گونه از ۱۲ گونه آسیب می‌بینند؛ زمینهٔ مقاومت و دیس‌بیوز فراهم می‌شود.' },
    en: { eyebrow: 'Why phages?', title: "A hunter's precision vs. a broad-spectrum bomb", phage: 'Phage approach', anti: 'Antibiotic approach', viz: 'Effect on 12 sample microbiome species', target: 'Target', healthy: 'species intact', cp: 'Only the target species is removed; 11 beneficial species remain untouched.', ca: '9 of 12 species are damaged — setting the stage for resistance and dysbiosis.' },
};
const TARGET = 4, AFFECTED = [0, 1, 2, 3, 4, 6, 7, 9, 11];
const GLYPHS = [
    <svg key="a" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><circle cx="12" cy="12" r="6" /></svg>,
    <svg key="b" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><rect x="4" y="9" width="16" height="6" rx="3" /></svg>,
    <svg key="c" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="w-5 h-5"><path d="M4 12c2.5-4 5.5-4 8 0s5.5 4 8 0" /></svg>,
];

export function Microbiome({ locale }: { locale: Loc }) {
    const L = MB[locale];
    const [mode, setMode] = useState<'phage' | 'anti'>('phage');
    const fmt = (n: number) => new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(n);
    const healthy = mode === 'phage' ? 11 : 3;
    return (
        <div className="max-w-4xl mx-auto text-center">
            <span className="lab-eyebrow justify-center">{L.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-3 mb-7">{L.title}</h2>
            <div className="inline-flex glass-dark rounded-full p-1.5 mb-7">
                {(['phage', 'anti'] as const).map((m) => (
                    <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
                            className={`px-5 py-2.5 rounded-full text-sm font-extrabold transition ${mode === m ? (m === 'phage' ? 'bg-brand-gold text-brand-deep' : 'bg-brand-coraldeep text-white') : 'text-white/55 hover:text-white'}`}>
                        {m === 'phage' ? L.phage : L.anti}
                    </button>
                ))}
            </div>
            <div className="glass-dark rounded-[2rem] p-7">
                <div className="text-xs font-extrabold text-white/50 mb-6">{L.viz}</div>
                <div className="flex flex-wrap justify-center gap-3.5">
                    {Array.from({ length: 12 }, (_, i) => {
                        const hit = mode === 'anti' ? AFFECTED.includes(i) : i === TARGET;
                        const target = mode === 'phage' && i === TARGET;
                        return (
                            <div key={i} style={{ transitionDelay: `${i * 40}ms` }}
                                 className={`relative w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${hit ? 'bg-brand-coral border-brand-coraldeep text-white/35 scale-90' : target ? 'bg-brand-glow/15 border-brand-glow text-brand-glow target-pulse' : 'bg-white/5 border-white/15 text-white/45'}`}>
                                {GLYPHS[i % 3]}
                                <span className={`absolute inset-0 flex items-center justify-center font-black text-white transition ${hit ? 'opacity-100' : 'opacity-0'}`}>✕</span>
                                {i === TARGET && (
                                    <span className={`absolute -top-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 bg-brand-gold text-brand-deep text-[9px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap transition ${target ? 'opacity-100' : 'opacity-0'}`}>{L.target}</span>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 mt-7 pt-4 border-t border-dashed border-white/15">
                    <p className="text-[13px] font-semibold text-white/60 max-w-md text-start">{mode === 'phage' ? L.cp : L.ca}</p>
                    <span className={`text-xs font-extrabold px-4 py-1.5 rounded-full whitespace-nowrap ${mode === 'phage' ? 'bg-brand-ok/15 text-[#7fe0b0]' : 'bg-brand-danger/15 text-[#ffb3b3]'}`}>
            {fmt(healthy)} {L.healthy}
          </span>
                </div>
            </div>
        </div>
    );
}

/* ---------------- INDUSTRIES ---------------- */
const IND = {
    fa: {
        eyebrow: 'میدان اثر', title: 'کجا کار می‌کند؟', ch: 'چالش', so: 'پاسخ لیان', cta: 'درخواست راهکار این صنعت',
        tabs: [
            { id: 'dairy', n: 'صنایع لبنی', tag: 'PhageParvar™', p: 'parvar', c: 'کشت‌های چندروزه، ترخیص محصول را به گلوگاه تبدیل می‌کنند.', s: 'کیت تشخیص سریع با کوکتل اختصاصی؛ پاسخ در یک شیفت کاری.', m: ['پاسخ < ۶ ساعت', 'اختصاصیت ۹۸٪', 'سازگار با HACCP'] },
            { id: 'livestock', n: 'دام و طیور', tag: 'PhageGuard™', p: 'guard', c: 'فشار مقاومت آنتی‌بیوتیکی و باقی‌ماندهٔ دارویی در فرآورده.', s: 'کوکتل زیست‌کنترل بر اساس جدایهٔ مزرعه؛ کاهش بار بدون آنتی‌بیوتیک.', m: ['اختصاصی مزرعه', 'بدون باقی‌مانده', 'پایش دوره‌ای'] },
            { id: 'aqua', n: 'آبزیان', tag: 'PhageGuard™', p: 'guard', c: 'شیوع سریع پاتوژن در سیستم‌های متراکم پرورشی.', s: 'کوکتل چندسویه برای آب و بستر؛ کنترل هدفمند بدون آسیب به میکروبیوم.', m: ['کوکتل ۳–۵ سویه', 'پایداری تیتر', 'زنجیرهٔ سرد'] },
            { id: 'pharma', n: 'دارویی', tag: 'PhageTrack™', p: 'track', c: 'پایش محیطی سخت‌گیرانه برای انطباق با ممیزی‌ها.', s: 'کیت پایش با سواب آماده و گزارش استاندارد ممیزی.', m: ['سواب آماده', 'پاسخ ~۴ ساعت', 'گزارش ممیزی'] },
        ],
    },
    en: {
        eyebrow: 'Field of impact', title: 'Where does it work?', ch: 'Challenge', so: "Lyan's response", cta: 'Request a solution',
        tabs: [
            { id: 'dairy', n: 'Dairy', tag: 'PhageParvar™', p: 'parvar', c: 'Multi-day culturing turns product release into a bottleneck.', s: 'Rapid kit with a proprietary cocktail; answers within one shift.', m: ['< 6 hrs', '98% specificity', 'HACCP-ready'] },
            { id: 'livestock', n: 'Livestock', tag: 'PhageGuard™', p: 'guard', c: 'Antibiotic resistance pressure and residues in animal products.', s: 'Biocontrol cocktail built around the farm isolate.', m: ['Farm-specific', 'No residues', 'Monitoring'] },
            { id: 'aqua', n: 'Aquaculture', tag: 'PhageGuard™', p: 'guard', c: 'Rapid pathogen spread in dense farming systems.', s: 'Multi-strain cocktail for water and bedding, microbiome-safe.', m: ['3–5 strains', 'Titer stability', 'Cold chain'] },
            { id: 'pharma', n: 'Pharma', tag: 'PhageTrack™', p: 'track', c: 'Strict environmental monitoring for audit compliance.', s: 'Monitoring kit with ready swabs and audit-standard reports.', m: ['Ready swabs', '~4 hrs', 'Audit report'] },
        ],
    },
};

export function Industries({ locale }: { locale: Loc }) {
    const L = IND[locale];
    const [a, setA] = useState(0);
    const t = L.tabs[a];
    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
                <span className="lab-eyebrow justify-center">{L.eyebrow}</span>
                <h2 className="text-3xl md:text-4xl font-black text-white mt-3">{L.title}</h2>
            </div>
            <div className="grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-24 flex lg:flex-col gap-2.5 overflow-x-auto pop-scroll pb-1">
                    {L.tabs.map((x, i) => (
                        <button key={x.id} type="button" onClick={() => setA(i)} aria-pressed={a === i}
                                className={`shrink-0 lg:shrink text-start px-5 py-4 rounded-2xl border transition ${a === i ? 'bg-brand-gold border-brand-gold text-brand-deep shadow-lg' : 'glass-dark text-white hover:border-brand-glow/40'}`}>
                            <b className="block font-extrabold text-sm whitespace-nowrap">{x.n}</b>
                            <small className={`text-[10px] font-bold ${a === i ? 'text-brand-deep/60' : 'text-brand-glow'}`} dir="ltr">{x.tag}</small>
                        </button>
                    ))}
                </div>
                <div key={t.id} className="lg:col-span-8 glass-dark rounded-[2rem] p-8 animate-fade-in">
                    <h3 className="text-2xl font-black text-white mb-5">{t.n}</h3>
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <div className="rounded-2xl p-5 border border-brand-coral/25 bg-brand-coral/8">
                            <span className="block text-[10px] font-black uppercase tracking-wider text-[#ffb3b3] mb-2">{L.ch}</span>
                            <p className="text-sm text-white/75 font-medium leading-relaxed">{t.c}</p>
                        </div>
                        <div className="rounded-2xl p-5 border border-brand-ok/25 bg-brand-ok/8">
                            <span className="block text-[10px] font-black uppercase tracking-wider text-[#7fe0b0] mb-2">{L.so}</span>
                            <p className="text-sm text-white/75 font-medium leading-relaxed">{t.s}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 mb-7">
                        {t.m.map((m) => (
                            <span key={m} className="inline-flex items-center gap-2 bg-white/5 border border-white/12 text-white/80 text-xs font-extrabold px-4 py-2 rounded-full">
                <i className="w-1.5 h-1.5 rounded-full bg-brand-glow" />{m}
              </span>
                        ))}
                    </div>
                    <Link href={`/?product=${t.p}#consultation`} className="inline-flex items-center gap-2 btn-shimmer text-brand-deep px-7 py-3.5 rounded-xl font-black text-sm hover:-translate-y-0.5 transition">
                        {L.cta}
                        <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                </div>
            </div>
        </div>
    );
}

/* ---------------- FAQ ---------------- */
const FAQ = {
    fa: { eyebrow: 'پرسش‌های پرتکرار', title: 'پیش از همکاری، خوب است بدانید', items: [
            { q: 'آیا باکتریوفاژ برای انسان و دام بی‌خطر است؟', a: 'بله. فاژها ویروس‌های اختصاصی باکتری‌اند و به سلول‌های انسانی، دامی و گیاهی حمله نمی‌کنند؛ سابقهٔ استفادهٔ ایمن آن‌ها بیش از یک قرن است.' },
            { q: 'طراحی کوکتل اختصاصی چقدر زمان می‌برد؟', a: 'بسته به جدایه و ماتریس نمونه، معمولاً ۲ تا ۶ هفته از دریافت نمونه تا تحویل کوکتل اعتبارسنجی‌شده.' },
            { q: 'کیت‌ها به زنجیرهٔ سرد نیاز دارند؟', a: 'بله؛ نگهداری در ۲–۸°C توصیه می‌شود و پایداری تیتر طبق برگهٔ فنی تضمین می‌گردد.' },
            { q: 'امکان همکاری پژوهشی وجود دارد؟', a: 'بله؛ در قالب پروژهٔ مشترک، پایان‌نامه و اعتبارسنجی میدانی با دانشگاه‌ها و مراکز R&D همکاری می‌کنیم.' },
        ] },
    en: { eyebrow: 'FAQ', title: 'Good to know before we work together', items: [
            { q: 'Are bacteriophages safe for humans and livestock?', a: 'Yes. Phages are bacteria-specific viruses and do not attack human, animal or plant cells; their safe use spans over a century.' },
            { q: 'How long does a custom cocktail take?', a: 'Depending on isolate and matrix, typically 2–6 weeks from sample receipt to a validated cocktail.' },
            { q: 'Do kits need a cold chain?', a: 'Yes; 2–8°C storage is recommended and titer stability is guaranteed per the datasheet.' },
            { q: 'Is research collaboration possible?', a: 'Yes — joint projects, theses and field validation with universities and R&D centers.' },
        ] },
};

export function Faq({ locale }: { locale: Loc }) {
    const L = FAQ[locale];
    const [open, setOpen] = useState(0);
    return (
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
                <span className="lab-eyebrow justify-center">{L.eyebrow}</span>
                <h2 className="text-3xl font-black text-white mt-3">{L.title}</h2>
            </div>
            {L.items.map((it, i) => {
                const on = open === i;
                return (
                    <div key={it.q} className={`glass-dark rounded-2xl mb-3 overflow-hidden transition ${on ? 'border-brand-glow/40' : ''}`}>
                        <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}
                                className="w-full flex items-center justify-between gap-4 text-start px-6 py-5 font-extrabold text-[15px] text-white">
                            {it.q}
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-500 ${on ? 'rotate-180 bg-brand-gold text-brand-deep' : 'bg-white/8 text-brand-glow'}`}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </span>
                        </button>
                        <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                            <div className="overflow-hidden"><p className="px-6 pb-5 text-sm text-white/60 font-medium leading-relaxed">{it.a}</p></div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}