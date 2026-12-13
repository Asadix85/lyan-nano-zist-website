'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useI18n } from './I18nProvider';

const UI = {
    fa: {
        eyebrow: 'میدان اثر', title: 'کجا کار می‌کند؟', lead: 'چهار صنعت، چهار چالش آلودگی، یک پاسخ اختصاصی فاژی.',
        challenge: 'چالش', solution: 'پاسخ لیان', product: 'درخواست راهکار این صنعت',
        tabs: [
            { id: 'dairy', name: 'صنایع لبنی', tag: 'PhageParvar™', ch: 'آلودگی‌های شاخص شیر خام و فرآورده‌ها که کشت‌های چندروزه را به گلوگاه ترخیص محصول تبدیل می‌کنند.', so: 'کیت تشخیص سریع با کوکتل فاژی اختصاصی؛ پاسخ در یک شیفت کاری و تصمیم‌گیری فوری برای ترخیص.', m: ['پاسخ < ۶ ساعت', 'اختصاصیت ۹۸٪', 'سازگار با HACCP'], p: 'parvar' },
            { id: 'livestock', name: 'دام و طیور', tag: 'PhageGuard™', ch: 'فشار مقاومت آنتی‌بیوتیکی در گله و باقی‌ماندهٔ دارویی در فرآوردهٔ دامی.', so: 'کوکتل زیست‌کنترل طراحی‌شده بر اساس جدایهٔ مزرعه؛ کاهش بار باکتریایی بدون آنتی‌بیوتیک.', m: ['اختصاصی جدایه مزرعه', 'بدون باقی‌مانده', 'پایش دوره‌ای'], p: 'guard' },
            { id: 'aqua', name: 'آبزیان', tag: 'PhageGuard™', ch: 'شیوع سریع پاتوژن‌ها در سیستم‌های پرورش متراکم و وابستگی به دارو.', so: 'کوکتل چندسویه‌ای برای آب و بستر؛ کنترل هدفمند بدون آسیب به میکروبیوم آب.', m: ['کوکتل ۳–۵ سویه', 'پایداری تیتر', 'زنجیره سرد'], p: 'guard' },
            { id: 'pharma', name: 'دارویی و آرایشی', tag: 'PhageTrack™', ch: 'پایش محیطی سخت‌گیرانهٔ سطوح و آب فرآیند برای انطباق با ممیزی‌ها.', so: 'کیت پایش محیطی با سواب آماده و گزارش استاندارد ممیزی؛ ردیابی آلودگی پیش از محصول.', m: ['سواب آماده', 'پاسخ ~۴ ساعت', 'گزارش ممیزی'], p: 'track' },
        ],
    },
    en: {
        eyebrow: 'Field of impact', title: 'Where does it work?', lead: 'Four industries, four contamination challenges, one specific phage response.',
        challenge: 'Challenge', solution: "Lyan's response", product: 'Request a solution for this industry',
        tabs: [
            { id: 'dairy', name: 'Dairy', tag: 'PhageParvar™', ch: 'Key contaminants in raw milk and products that turn multi-day culturing into a release bottleneck.', so: 'Rapid detection kit with a proprietary phage cocktail; answers within one shift for immediate release decisions.', m: ['< 6 hrs response', '98% specificity', 'HACCP-friendly'], p: 'parvar' },
            { id: 'livestock', name: 'Livestock & poultry', tag: 'PhageGuard™', ch: 'Antibiotic resistance pressure in herds and drug residues in animal products.', so: 'Biocontrol cocktail designed around the farm isolate; lower bacterial load without antibiotics.', m: ['Farm-isolate specific', 'No residues', 'Periodic monitoring'], p: 'guard' },
            { id: 'aqua', name: 'Aquaculture', tag: 'PhageGuard™', ch: 'Rapid pathogen spread in dense farming systems and drug dependence.', so: 'Multi-strain cocktail for water and bedding; targeted control without harming the water microbiome.', m: ['3–5 strain cocktail', 'Titer stability', 'Cold chain'], p: 'guard' },
            { id: 'pharma', name: 'Pharma & cosmetics', tag: 'PhageTrack™', ch: 'Strict environmental monitoring of surfaces and process water for audit compliance.', so: 'Environmental monitoring kit with ready swabs and audit-standard reporting; catch contamination before product.', m: ['Ready swabs', '~4 hrs response', 'Audit reporting'], p: 'track' },
        ],
    },
};
const Icons = [
    <svg key="0" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M8 2h8l-1 5h-6L8 2Z" /><path d="M9 7c-2 3-3 5-3 8a6 6 0 0 0 12 0c0-3-1-5-3-8" /><path d="M6 15h12" /></svg>,
    <svg key="1" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V10l8-6 8 6v11" /><path d="M9 21v-6h6v6" /><path d="M2 10h20" /></svg>,
    <svg key="2" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2 12c3-4 7-6 11-6 3 0 6 2 9 6-3 4-6 6-9 6-4 0-8-2-11-6Z" /><circle cx="17" cy="12" r="1" fill="currentColor" /><path d="M6 12c2 2 4 3 6 3" /></svg>,
    <svg key="3" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6.3L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9.3V3" /><path d="M7.5 15h9" /></svg>,
];

export default function Applications() {
    const { locale } = useI18n();
    const L = UI[locale === 'fa' ? 'fa' : 'en'];
    const [active, setActive] = useState(0);
    const tab = L.tabs[active];

    return (
        <div>
            <div className="text-center mb-12">
                <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{L.eyebrow}</span>
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{L.title}</h2>
                <p className="text-brand-muted font-medium mt-3">{L.lead}</p>
            </div>
            <div className="grid lg:grid-cols-12 gap-6 max-w-6xl mx-auto items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-24 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0">
                    {L.tabs.map((tb, i) => (
                        <button key={tb.id} type="button" onClick={() => setActive(i)} aria-pressed={active === i}
                                className={`flex items-center gap-3.5 text-start px-5 py-4 rounded-2xl border-[1.5px] transition whitespace-nowrap lg:whitespace-normal shrink-0 lg:shrink ${
                                    active === i ? 'bg-brand-dark border-brand-dark text-white shadow-lg' : 'bg-white border-brand-dark/10 text-brand-dark hover:border-brand-cyan/50'
                                }`}>
                            <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${active === i ? 'bg-brand-gold/20 text-brand-gold' : 'bg-brand-cyan/12 text-brand-cyan'}`}>{Icons[i]}</span>
                            <span>
                <b className="block font-extrabold text-sm">{tb.name}</b>
                <small className={`text-[10px] font-bold tracking-wider ${active === i ? 'text-brand-glow' : 'text-brand-muted'}`} dir="ltr">{tb.tag}</small>
              </span>
                        </button>
                    ))}
                </div>
                <div key={tab.id} className="lg:col-span-8 bg-white rounded-[2rem] border border-brand-dark/8 shadow-xl p-8 lg:p-10 animate-fade-in">
                    <div className="flex items-center justify-between gap-4 mb-6">
                        <h3 className="text-2xl font-black text-brand-dark">{tab.name}</h3>
                        <span className="text-[11px] font-black text-brand-cyan bg-brand-soft border border-brand-cyan/20 px-3 py-1.5 rounded-full" dir="ltr">{tab.tag}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6 mb-7">
                        <div className="bg-brand-danger/6 border border-brand-danger/20 rounded-2xl p-5">
                            <span className="text-[11px] font-black text-brand-danger uppercase tracking-wider block mb-2">{L.challenge}</span>
                            <p className="text-sm font-medium text-brand-dark/80 leading-relaxed">{tab.ch}</p>
                        </div>
                        <div className="bg-brand-ok/6 border border-brand-ok/20 rounded-2xl p-5">
                            <span className="text-[11px] font-black text-[#1d7a49] uppercase tracking-wider block mb-2">{L.solution}</span>
                            <p className="text-sm font-medium text-brand-dark/80 leading-relaxed">{tab.so}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 mb-8">
                        {tab.m.map((m, i) => (
                            <span key={i} className="inline-flex items-center gap-2 bg-brand-soft/70 border border-brand-cyan/15 text-brand-dark text-xs font-extrabold px-4 py-2 rounded-full">
                <i className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />{m}
              </span>
                        ))}
                    </div>
                    <Link href={`/?product=${tab.p}#consultation`} className="inline-flex items-center gap-2 btn-shimmer text-brand-deep px-7 py-3.5 rounded-xl font-black text-sm hover:-translate-y-0.5 transition shadow-lg shadow-brand-gold/20">
                        {L.product}
                        <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                </div>
            </div>
        </div>
    );
}