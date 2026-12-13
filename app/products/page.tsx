'use client';
import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { getDictionary } from '@/lib/i18n/dictionaries';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import MicrobiomeCompare from '../components/MicrobiomeCompare';
import LogoMark from '../components/LogoMark';

const UI = {
    fa: {
        compareLead: 'تفاوت را تعاملی ببینید؛ سپس جزئیات هر رویکرد:',
        familyEyebrow: 'خانواده محصولات', familyTitle: 'سه راهکار، یک فلسفه',
        flagship: 'پرچمدار', quote: 'استعلام / پایلوت',
        sheetEyebrow: 'برگه فنی', sheetTitle: 'مشخصات PhageParvar™',
        sheetNote: 'نسخهٔ کامل PDF پس از ثبت درخواست ارسال می‌شود.', dl: 'دانلود برگه فنی',
        sheetRows: [['زمان پاسخ', 'کمتر از ۶ ساعت'], ['حد تشخیص', '۱۰² CFU/mL'], ['اختصاصیت', '۹۸٪ روی سویه هدف'], ['بسته‌بندی', 'ویال ۲۰ تستی'], ['نگهداری', '۲–۸°C، دور از نور'], ['وضعیت عرضه', 'پایلوت صنعتی']] as [string, string][],
        family: [
            { id: 'parvar', en: 'PhageParvar™', t: 'کیت تشخیص سریع آلودگی لبنی', d: 'تشخیص اختصاصی آلودگی‌های شاخص شیر و فرآورده‌های لبنی در یک شیفت کاری.', specs: ['پاسخ < ۶ ساعت', '۲۰ تست / ویال', 'اختصاصیت ۹۸٪'] },
            { id: 'track', en: 'PhageTrack™', t: 'کیت پایش محیطی سطوح و تجهیزات', d: 'پایش دوره‌ای آلودگی سطوح و محیط تولید با سواب آماده؛ مناسب HACCP.', specs: ['سواب آماده مصرف', 'پاسخ ~۴ ساعت', '۲۴ تست + محیط کشت'] },
            { id: 'guard', en: 'PhageGuard™', t: 'کوکتل زیست‌کنترل دام و طیور', d: 'کوکتل چندسویه‌ای طراحی‌شده بر اساس جدایهٔ مزرعهٔ شما.', specs: ['اختصاصی جدایه مزرعه', 'کوکتل ۳–۵ سویه', 'پایش دوره‌ای'] },
        ],
    },
    en: {
        compareLead: 'See the difference interactively, then the details of each approach:',
        familyEyebrow: 'Product family', familyTitle: 'Three solutions, one philosophy',
        flagship: 'Flagship', quote: 'Quote / pilot',
        sheetEyebrow: 'Datasheet', sheetTitle: 'PhageParvar™ specifications',
        sheetNote: 'The full PDF version is sent after your request is registered.', dl: 'Download datasheet',
        sheetRows: [['Response time', 'Under 6 hours'], ['Detection limit', '10² CFU/mL'], ['Specificity', '98% on target strain'], ['Pack', '20-test vial'], ['Storage', '2–8°C, away from light'], ['Availability', 'Industrial pilot']] as [string, string][],
        family: [
            { id: 'parvar', en: 'PhageParvar™', t: 'Rapid dairy contamination detection kit', d: 'Specific detection of key contaminants in milk and dairy within one shift.', specs: ['< 6 hrs response', '20 tests / vial', '98% specificity'] },
            { id: 'track', en: 'PhageTrack™', t: 'Environmental monitoring kit', d: 'Routine surface and environment monitoring with ready swabs; HACCP-friendly.', specs: ['Ready-to-use swabs', '~4 hrs response', '24 tests + media'] },
            { id: 'guard', en: 'PhageGuard™', t: 'Livestock & poultry biocontrol cocktail', d: 'A multi-strain cocktail designed around your farm isolate.', specs: ['Farm-isolate specific', '3–5 strain cocktail', 'Periodic monitoring'] },
        ],
    },
};

export default function ProductsPage() {
    const { t, locale } = useI18n();
    const p = t.products ?? getDictionary(locale).products ?? getDictionary('fa').products;
    const L = UI[locale === 'fa' ? 'fa' : 'en'];
    if (!p) return <div className="min-h-[50vh] flex items-center justify-center text-brand-muted font-medium">Loading…</div>;

    const downloadSheet = () => {
        const dir = locale === 'fa' ? 'rtl' : 'ltr';
        const rows = L.sheetRows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
        const html = `<!DOCTYPE html><html lang="${locale}" dir="${dir}"><head><meta charset="UTF-8"><title>PhageParvar — ${L.sheetTitle}</title><link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700;900&display=swap" rel="stylesheet"><style>body{font-family:Vazirmatn,sans-serif;background:#f7e8cb;color:#012a2a;max-width:680px;margin:40px auto;padding:24px;line-height:1.8}header{background:#003333;color:#f7e8cb;border-radius:20px;padding:28px;margin-bottom:24px}header small{color:#17e3d4;letter-spacing:.2em;font-weight:700}h1{margin:6px 0 0;font-size:1.4rem}table{width:100%;border-collapse:collapse;background:#fff;border-radius:16px;overflow:hidden}td{padding:12px 16px;border-bottom:1px solid #e8f5f5}td:first-child{font-weight:700;color:#007a7a;width:38%}.st{display:inline-block;background:#ffcc66;color:#012a2a;font-weight:900;font-size:.75rem;padding:4px 14px;border-radius:99px;margin-top:10px}footer{margin-top:24px;font-size:.8rem;color:#4a6b6b}</style></head><body><header><small>LYAN NANO ZIST · PHAGEPARVAR™</small><h1>${p.title}</h1><span class="st">${L.sheetRows[5][1]}</span></header><p>${p.intro}</p><table>${rows}</table><footer>info@lyannanozist.com · +98 31 3393 4567<br>${L.sheetNote} — ${new Date().toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US')}</footer></body></html>`;
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `PhageParvar-datasheet-${locale === 'fa' ? 'fa' : 'en'}.html`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    };

    return (
        <div className="flex flex-col overflow-hidden">
            <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

            {/* STATS */}
            <section className="bg-brand-cream border-b border-brand-dark/5 py-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-4xl mx-auto">
                        {[{ value: p.stat1, label: p.stat1Label }, { value: p.stat2, label: p.stat2Label }, { value: p.stat3, label: p.stat3Label }].map((s, i) => (
                            <div key={i} className="bg-white/70 border border-brand-dark/5 rounded-2xl py-5 px-4 shadow-sm">
                                <div className="text-3xl font-black text-brand-dark" dir="ltr">{s.value}</div>
                                <div className="text-sm text-brand-muted font-bold mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHAT + KIT VISUAL */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-6 max-w-6xl">
                    <Reveal>
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-5">
                                <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase">{p.whatEyebrow}</span>
                                <h2 className="text-3xl font-black text-brand-dark">{p.whatTitle}</h2>
                                <p className="text-brand-muted font-medium leading-relaxed">{p.whatP1}</p>
                                <p className="text-brand-muted font-medium leading-relaxed">{p.whatP2}</p>
                                <Link href="/?product=parvar#consultation" className="inline-flex items-center gap-2 btn-shimmer text-brand-deep px-7 py-3.5 rounded-xl font-black text-sm hover:-translate-y-0.5 transition shadow-lg shadow-brand-gold/20">
                                    {p.pilotBtn}
                                    <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                                </Link>
                            </div>
                            <div className="bg-gradient-to-br from-brand-soft via-white to-brand-cream rounded-[2rem] p-8 border border-brand-cyan/15 shadow-sm">
                                <svg viewBox="0 0 320 190" className="w-full max-w-sm mx-auto mb-6" role="img" aria-label={p.title}>
                                    <defs>
                                        <linearGradient id="pvLiquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe5a0" /><stop offset="1" stopColor="#e8a23d" /></linearGradient>
                                        <linearGradient id="pvGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(0,153,153,.16)" /><stop offset="1" stopColor="rgba(0,153,153,.05)" /></linearGradient>
                                    </defs>
                                    <rect x="30" y="150" width="260" height="16" rx="8" fill="#003333" />
                                    <rect x="46" y="140" width="228" height="12" rx="6" fill="#004d4d" />
                                    {[70, 140, 210].map((x, i) => (
                                        <g key={i} className="animate-float" style={{ animationDelay: `${i * 0.8}s` }}>
                                            <rect x={x} y="42" width="40" height="102" rx="12" fill="url(#pvGlass)" stroke="#009999" strokeWidth="2" />
                                            <rect x={x + 5} y={78 - i * 6} width="30" height={61 + i * 6} rx="8" fill="url(#pvLiquid)" opacity=".9" />
                                            <rect x={x + 6} y="30" width="28" height="16" rx="5" fill="#003333" />
                                            <rect x={x + 10} y="34" width="20" height="3" rx="1.5" fill="#17e3d4" opacity=".7" />
                                            {i === 1 && <path d={`M${x + 20} 92 l9 5 v7 l-9 7 -9 -7 v-7 Z`} fill="#003333" opacity=".85" />}
                                            <circle cx={x + 14} cy={104 - i * 4} r="2" fill="#fff" opacity=".6" />
                                            <circle cx={x + 26} cy={116 - i * 4} r="1.6" fill="#fff" opacity=".5" />
                                        </g>
                                    ))}
                                    <path d="M285 40 l7 4 v6 l-7 5 -7 -5 v-6 Z" fill="#17e3d4" opacity=".8" />
                                    <path d="M285 55 v10 M285 65 l-6 6 M285 65 l6 6" stroke="#17e3d4" strokeWidth="2" strokeLinecap="round" opacity=".8" />
                                </svg>
                                <div className="space-y-3.5">
                                    {[p.feature1, p.feature2, p.feature3, p.feature4, p.feature5].map((item, i) => (
                                        <div key={i} className="reveal-child flex items-center gap-3" style={{ '--rd': `${i * 80}ms` } as React.CSSProperties}>
                      <span className="w-6 h-6 rounded-full bg-brand-cyan/15 text-brand-cyan flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      </span>
                                            <span className="font-bold text-brand-dark text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* INTERACTIVE COMPARISON */}
            <section className="bg-brand-paper py-20" style={{ backgroundImage: 'radial-gradient(circle at 95% 8%, rgba(0,153,153,.08), transparent 45%)' }}>
                <div className="container mx-auto px-6">
                    <Reveal>
                        <div className="text-center mb-8">
                            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{p.compareTitle}</span>
                            <p className="text-brand-muted font-medium">{L.compareLead}</p>
                        </div>
                        <MicrobiomeCompare />
                        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto mt-10">
                            <div className="rounded-[2rem] overflow-hidden border border-brand-cyan/20 bg-white shadow-sm">
                                <div className="bg-brand-dark text-brand-gold px-6 py-4 font-black flex items-center gap-2.5">
                                    <LogoMark variant="gold" className="w-6 h-6" />{p.phageCol}
                                </div>
                                <ul className="p-6 space-y-3">
                                    {[p.p1, p.p2, p.p3, p.p4].map((x, i) => (
                                        <li key={i} className="flex items-start gap-2.5 text-sm font-bold text-brand-dark">
                                            <svg className="w-4 h-4 text-brand-cyan mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>{x}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-[2rem] overflow-hidden border border-brand-dark/10 bg-white shadow-sm">
                                <div className="bg-brand-cream text-brand-muted px-6 py-4 font-black">{p.antiCol}</div>
                                <ul className="p-6 space-y-3">
                                    {[p.a1, p.a2, p.a3, p.a4].map((x, i) => (
                                        <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-brand-muted">
                                            <svg className="w-4 h-4 text-brand-coraldeep mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>{x}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* FAMILY */}
            <section className="bg-brand-soft py-20" style={{ backgroundImage: 'radial-gradient(circle at 8% 12%, rgba(0,153,153,.1), transparent 42%)' }}>
                <div className="container mx-auto px-6">
                    <Reveal>
                        <div className="text-center mb-12">
                            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{L.familyEyebrow}</span>
                            <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{L.familyTitle}</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {L.family.map((f, i) => (
                                <div key={f.id} className={`reveal-child relative rounded-[2rem] p-7 flex flex-col card-lift overflow-hidden ${i === 0 ? 'bg-gradient-to-br from-[#003333] via-[#004d4d] to-[#007a7a] text-white' : 'bg-white border border-brand-dark/8 text-brand-dark'}`} style={{ '--rd': `${i * 110}ms` } as React.CSSProperties}>
                                    {i === 0 && <span className="absolute top-5 end-5 bg-brand-gold text-brand-deep text-[10px] font-black px-3 py-1 rounded-full">{L.flagship}</span>}
                                    <div className={`text-[10px] font-extrabold tracking-[0.2em] mb-2 ${i === 0 ? 'text-brand-glow' : 'text-brand-cyan'}`} dir="ltr">{f.en.toUpperCase()}</div>
                                    <h3 className="font-black text-lg mb-2 leading-snug">{f.t}</h3>
                                    <p className={`text-sm font-medium leading-relaxed mb-5 ${i === 0 ? 'text-white/65' : 'text-brand-muted'}`}>{f.d}</p>
                                    <ul className="space-y-2 mb-6">
                                        {f.specs.map((sp, j) => (
                                            <li key={j} className={`flex items-center gap-2 text-xs font-bold ${i === 0 ? 'text-white/80' : 'text-brand-dark'}`}>
                                                <i className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-brand-gold' : 'bg-brand-cyan'}`} />{sp}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href={`/?product=${f.id}#consultation`} className={`mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-extrabold text-sm transition hover:-translate-y-0.5 ${i === 0 ? 'bg-brand-gold text-brand-deep hover:bg-[#ffd98f]' : 'bg-brand-cyan text-white hover:bg-brand-dark'}`}>
                                        {L.quote}
                                        <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* DATASHEET */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-6 max-w-3xl">
                    <Reveal>
                        <div className="text-center mb-8">
                            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{L.sheetEyebrow}</span>
                            <h2 className="text-3xl font-black text-brand-dark">{L.sheetTitle}</h2>
                        </div>
                        <div className="rounded-[2rem] border border-brand-dark/8 overflow-hidden shadow-md">
                            <table className="w-full text-sm">
                                <tbody>
                                {L.sheetRows.map(([k, v], i) => (
                                    <tr key={i} className={i % 2 === 0 ? 'bg-brand-soft/50' : 'bg-white'}>
                                        <td className="px-6 py-4 font-extrabold text-brand-cyan whitespace-nowrap w-[38%]">{k}</td>
                                        <td className="px-6 py-4 font-bold text-brand-dark">{v}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <p className="text-xs text-brand-muted font-medium">{L.sheetNote}</p>
                            <button type="button" onClick={downloadSheet} className="inline-flex items-center gap-2 bg-brand-dark text-brand-gold px-6 py-3 rounded-xl font-extrabold text-sm hover:bg-brand-cyan hover:text-white transition hover:-translate-y-0.5 shadow-md">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 5-5m-5 5-5-5" /><path d="M4 21h16" /></svg>
                                {L.dl}
                            </button>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-dark bg-dark-scientific py-16">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-black text-white mb-4">{p.ctaTitle}</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto font-medium">{p.ctaDesc}</p>
                    <Link href="/?product=parvar#consultation" className="inline-flex btn-shimmer text-brand-deep px-8 py-4 rounded-2xl font-black text-sm hover:-translate-y-0.5 transition shadow-xl shadow-brand-gold/20">{p.ctaBtn}</Link>
                </div>
            </section>
        </div>
    );
}