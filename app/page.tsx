'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useI18n } from './components/I18nProvider';
import Reveal from './components/Reveal';
import LogoMark from './components/LogoMark';
import ParticleField from './components/ParticleField';
import PhageVisual from './components/PhageVisual';
import LyticSimulator from './components/LyticSimulator';
import MicrobiomeCompare from './components/MicrobiomeCompare';
import FaqAccordion from './components/FaqAccordion';
import AssayDemo from './components/AssayDemo';
import Applications from './components/Applications';
import CountUp from './components/CountUp';

const ConsultationForm = dynamic(() => import('./components/ConsultationForm'), {
  loading: () => <div className="h-72 rounded-3xl bg-brand-soft/60 animate-pulse" aria-hidden />,
  ssr: false,
});

const UI = {
  fa: { assayCta: 'دموی زندهٔ تشخیص', bankEyebrow: 'بانک فاژ لیان', bankTitle: 'علمِ اختصاصی، در اعداد', stats: [{ v: 120, s: '+', l: 'سویه فاژ اختصاصی' }, { v: 98, s: '٪', l: 'اختصاصیت تشخیص' }, { v: 6, s: '', l: 'ساعت تا پاسخ' }, { v: 4, s: '', l: 'صنعت تحت پوشش' }] },
  en: { assayCta: 'Live detection demo', bankEyebrow: 'The Lyan phage bank', bankTitle: 'Specific science, in numbers', stats: [{ v: 120, s: '+', l: 'Proprietary phage strains' }, { v: 98, s: '%', l: 'Detection specificity' }, { v: 6, s: '', l: 'Hours to answer' }, { v: 4, s: '', l: 'Industries served' }] },
};
const Check = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
);
const BenefitIcons = [
  <svg key="0" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6.3L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9.3V3" /><path d="M7.5 15h9" /></svg>,
  <svg key="1" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></svg>,
  <svg key="2" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></svg>,
];

export default function Home() {
  const { t, locale } = useI18n();
  const h = t.home;
  const L = UI[locale === 'fa' ? 'fa' : 'en'];
  const rows = [
    { m: h.row1Metric, p: h.row1Phage, a: h.row1Anti },
    { m: h.row2Metric, p: h.row2Phage, a: h.row2Anti },
    { m: h.row3Metric, p: h.row3Phage, a: h.row3Anti },
    { m: h.row4Metric, p: h.row4Phage, a: h.row4Anti },
  ];
  const steps = [
    { n: '01', t: h.step1Title, d: h.step1Desc },
    { n: '02', t: h.step2Title, d: h.step2Desc },
    { n: '03', t: h.step3Title, d: h.step3Desc },
    { n: '04', t: h.step4Title, d: h.step4Desc },
  ];

  return (
      <div className="flex flex-col overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-[92vh] bg-brand-deep text-white overflow-hidden flex flex-col justify-end"
                 style={{ backgroundImage: 'radial-gradient(circle at 85% 12%, rgba(0,153,153,.22), transparent 46%), radial-gradient(circle at 8% 80%, rgba(255,204,102,.09), transparent 40%), repeating-linear-gradient(-18deg, transparent 0, transparent 48px, rgba(23,227,212,.03) 48px, rgba(23,227,212,.03) 49px), linear-gradient(180deg,#012a2a 0%,#003333 100%)' }}>
          <ParticleField />
          <div className="aurora-blob animate-drift w-[420px] h-[420px] -top-32 -start-24 bg-brand-cyan/20" />
          <div className="aurora-blob animate-drift-rev w-[340px] h-[340px] bottom-[10%] -end-20 bg-brand-gold/10" />
          <div className="container mx-auto px-6 pt-[120px] pb-16 lg:pt-[140px] lg:pb-20 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-7 text-center lg:text-start order-2 lg:order-1">
                <div className="inline-flex items-center gap-2.5 bg-brand-glow/10 text-brand-gold px-4 py-2 rounded-full text-sm font-bold border border-brand-gold/25 backdrop-blur-sm animate-fade-in-up">
                  <LogoMark variant="gold" className="w-5 h-5" />
                  {h.badge}
                </div>
                <h1 className="text-[2.3rem] sm:text-5xl lg:text-[3.4rem] font-black leading-[1.2] tracking-tight animate-fade-in-up" style={{ animationDelay: '120ms' }}>
                  {h.heroTitle1}
                  <span className="block text-brand-cream">{h.heroTitle2}</span>
                  <span className="block mt-1">
                  {h.heroTitle3Before}{' '}
                    <span className="relative inline-block">
                    <span className="relative z-10 text-brand-gold">{h.heroTitle3Highlight}</span>
                    <span className="absolute bottom-1 inset-x-0 h-3 bg-brand-cyan/30 rounded" />
                  </span>{' '}{h.heroTitle3After}
                </span>
                </h1>
                <p className="text-base sm:text-lg text-white/65 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium animate-fade-in-up" style={{ animationDelay: '240ms' }}>{h.heroDesc}</p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-3 animate-fade-in-up" style={{ animationDelay: '360ms' }}>
                  {[{ v: h.stat1Value, l: h.stat1Label }, { v: h.stat2Value, l: h.stat2Label }, { v: h.stat3Value, l: h.stat3Label }].map((m, i) => (
                      <div key={i} className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 min-w-[110px] backdrop-blur-sm">
                        <div className="text-2xl font-black text-brand-gold">{m.v}</div>
                        <div className="text-[11px] text-white/50 font-medium mt-0.5">{m.l}</div>
                      </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-1 animate-fade-in-up" style={{ animationDelay: '480ms' }}>
                  <a href="#consultation" className="inline-flex items-center justify-center gap-2 btn-shimmer text-brand-deep px-8 py-4 rounded-2xl font-black text-sm hover:-translate-y-0.5 transition shadow-xl shadow-brand-gold/20">
                    {h.ctaPrimary}
                    <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                  <a href="#assay" className="inline-flex items-center justify-center gap-2 bg-transparent text-white border-2 border-white/25 px-8 py-4 rounded-2xl font-bold text-sm hover:border-brand-glow hover:text-brand-glow hover:-translate-y-0.5 transition">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
                    {L.assayCta}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center animate-scale-in" style={{ animationDelay: '200ms' }}>
                <PhageVisual />
              </div>
            </div>
          </div>
          <div className="marquee relative z-10 border-t border-white/10 bg-brand-deep/50 backdrop-blur-md overflow-hidden py-4" aria-hidden>
            <div className="marquee-track">
              {[0, 1].map((half) => (
                  <div key={half} className="flex items-center shrink-0" aria-hidden={half === 1}>
                    {h.marquee.map((x, i) => (
                        <span key={i} className="flex items-center gap-6 px-6 text-[13px] font-bold text-brand-cream/65 whitespace-nowrap">
                    {x}
                          <i className="w-2 h-2 bg-brand-gold rotate-45 rounded-[2px] opacity-70" />
                  </span>
                    ))}
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* ASSAY DEMO */}
        <section id="assay" className="bg-brand-paper py-20 lg:py-24 scroll-mt-24" style={{ backgroundImage: 'radial-gradient(circle at 90% 8%, rgba(255,204,102,.16), transparent 42%), radial-gradient(circle at 5% 90%, rgba(0,153,153,.08), transparent 40%)' }}>
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{locale === 'fa' ? 'دموی زندهٔ کیت' : 'Live kit demo'}</span>
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{locale === 'fa' ? 'PhageParvar™ را همین‌جا اجرا کنید' : 'Run PhageParvar™ right here'}</h2>
                <p className="text-brand-muted font-medium mt-3 leading-relaxed">{locale === 'fa' ? 'نمونه، پاتوژن، تیتر فاژ و آستانه را انتخاب کنید؛ منحنی سیگنال و نتیجهٔ تست را زنده ببینید و گزارش را دانلود کنید.' : 'Choose sample, pathogen, phage titer and threshold; watch the signal curve and result live, then download the report.'}</p>
              </div>
              <AssayDemo />
            </Reveal>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="bg-brand-cream py-20 lg:py-24" style={{ backgroundImage: 'radial-gradient(circle at 90% 8%, rgba(255,204,102,.18), transparent 42%)' }}>
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{h.benefitsEyebrow}</span>
                  <h2 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight">{h.benefitsTitle}</h2>
                </div>
                <p className="text-brand-muted font-medium max-w-sm text-sm leading-relaxed">{h.benefitsSubtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
                <div className="reveal-child md:col-span-7 rounded-[2rem] p-8 md:p-10 relative overflow-hidden group text-white bg-gradient-to-br from-[#003333] via-[#004d4d] to-[#009999]" style={{ '--rd': '0ms' } as React.CSSProperties}>
                  <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-brand-gold/15 blur-2xl group-hover:bg-brand-gold/25 transition" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-brand-gold/25 text-brand-gold flex items-center justify-center mb-6 backdrop-blur-sm">{BenefitIcons[0]}</div>
                    <h3 className="text-2xl font-black mb-3">{h.benefit1Title}</h3>
                    <p className="text-white/70 font-medium leading-relaxed max-w-md text-sm">{h.benefit1Desc}</p>
                  </div>
                </div>
                <div className="md:col-span-5 flex flex-col gap-4 md:gap-5">
                  <div className="reveal-child flex-1 rounded-[2rem] p-7 relative overflow-hidden card-lift border border-brand-cyan/15 bg-gradient-to-br from-[#F7E8CB] via-white to-[#E8F5F5] shadow-sm" style={{ '--rd': '120ms' } as React.CSSProperties}>
                    <div className="w-11 h-11 rounded-xl bg-brand-cyan/15 text-brand-cyan flex items-center justify-center mb-4">{BenefitIcons[1]}</div>
                    <h3 className="text-lg font-black text-brand-dark mb-2">{h.benefit2Title}</h3>
                    <p className="text-brand-muted text-sm font-medium leading-relaxed">{h.benefit2Desc}</p>
                  </div>
                  <div className="reveal-child flex-1 rounded-[2rem] p-7 relative overflow-hidden card-lift text-white bg-gradient-to-br from-[#009999] via-[#007a7a] to-[#003333]" style={{ '--rd': '240ms' } as React.CSSProperties}>
                    <div className="w-11 h-11 rounded-xl bg-white/15 text-brand-gold flex items-center justify-center mb-4 backdrop-blur-sm">{BenefitIcons[2]}</div>
                    <h3 className="text-lg font-black mb-2">{h.benefit3Title}</h3>
                    <p className="text-white/80 text-sm font-medium leading-relaxed">{h.benefit3Desc}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* BANK NUMBERS + LYTIC SIM */}
        <section className="bg-brand-dark bg-dark-scientific text-white py-20 lg:py-24">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="text-center mb-10">
                <span className="text-brand-glow font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{L.bankEyebrow}</span>
                <h2 className="text-3xl md:text-4xl font-black">{L.bankTitle}</h2>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
                {L.stats.map((s, i) => (
                    <div key={i} className="reveal-child bg-white/[0.04] border border-white/10 rounded-2xl px-5 py-6 text-center" style={{ '--rd': `${i * 100}ms` } as React.CSSProperties}>
                      <CountUp to={s.v} suffix={s.s} className="text-3xl md:text-4xl font-black text-brand-gold" />
                      <div className="text-[11px] text-white/50 font-bold mt-2">{s.l}</div>
                    </div>
                ))}
              </div>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-brand-glow font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{h.techEyebrow}</span>
                <h2 className="text-3xl md:text-4xl font-black">{h.techTitle}</h2>
                <p className="text-white/60 font-medium mt-3 leading-relaxed">{h.techLead}</p>
              </div>
              <LyticSimulator />
            </Reveal>
          </div>
        </section>

        {/* COMPARISON */}
        <section className="bg-brand-paper py-20 lg:py-24" style={{ backgroundImage: 'radial-gradient(circle at 95% 10%, rgba(0,153,153,.09), transparent 45%)' }}>
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="text-center mb-10">
                <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{h.compareEyebrow}</span>
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark">
                  {h.compareTitle} <span className="text-brand-muted font-bold text-2xl">{h.compareVs}</span> {h.colAntibiotic}
                </h2>
              </div>
              <MicrobiomeCompare />
              <div className="max-w-4xl mx-auto mt-10">
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-xs font-bold text-brand-muted px-2 self-center">{h.colMetric}</div>
                  <div className="bg-brand-dark text-brand-gold text-center text-sm font-black py-3 rounded-2xl">{h.colPhage}</div>
                  <div className="bg-white border border-brand-dark/10 text-brand-muted text-center text-sm font-bold py-3 rounded-2xl">{h.colAntibiotic}</div>
                </div>
                {rows.map((row, i) => (
                    <div key={i} className={`grid grid-cols-3 gap-3 items-center py-4 px-2 rounded-2xl transition hover:bg-white hover:shadow-md ${i % 2 === 0 ? 'bg-brand-soft/50' : ''}`}>
                      <div className="text-sm font-bold text-brand-dark">{row.m}</div>
                      <div className="flex items-center justify-center gap-2 text-center text-sm font-bold text-brand-cyan"><Check />{row.p}</div>
                      <div className="text-center text-sm font-medium text-brand-muted">{row.a}</div>
                    </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* APPLICATIONS */}
        <section className="bg-brand-soft py-20 lg:py-24" style={{ backgroundImage: 'radial-gradient(circle at 8% 12%, rgba(0,153,153,.1), transparent 42%), radial-gradient(circle at 92% 90%, rgba(255,204,102,.14), transparent 40%)' }}>
          <div className="container mx-auto px-6">
            <Reveal><Applications /></Reveal>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-brand-dark bg-dark-scientific py-16 overflow-hidden relative">
          <div className="container mx-auto px-6 relative z-10">
            <Reveal>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {steps.map((s, i) => (
                    <div key={i} className="reveal-child text-center" style={{ '--rd': `${i * 110}ms` } as React.CSSProperties}>
                      <div className="w-[52px] h-[52px] mx-auto mb-4 rounded-full border-2 border-brand-gold text-brand-gold font-black flex items-center justify-center shadow-[0_0_0_6px_rgba(255,204,102,0.08)]">{s.n}</div>
                      <div className="text-white font-bold mb-1">{s.t}</div>
                      <div className="text-white/45 text-xs font-medium leading-relaxed max-w-[220px] mx-auto">{s.d}</div>
                    </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONSULTATION */}
        <section id="consultation" className="relative bg-brand-cream py-20 lg:py-28 scroll-mt-24" style={{ backgroundImage: 'radial-gradient(circle at 90% 90%, rgba(255,204,102,.16), transparent 45%)' }}>
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-l from-brand-dark via-brand-cyan to-brand-gold" />
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 max-w-6xl mx-auto items-start">
              <Reveal className="lg:col-span-5 space-y-6">
                <LogoMark className="w-16 h-16" />
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight">
                  {h.consultTitle1}
                  <span className="block text-brand-cyan">{h.consultTitle2}</span>
                </h2>
                <p className="text-brand-muted font-medium leading-relaxed">{h.consultDesc}</p>
                <ul className="space-y-3">
                  {[h.consultItem1, h.consultItem2, h.consultItem3, h.consultItem4].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-bold text-brand-dark">
                        <span className="w-6 h-6 rounded-lg bg-brand-cyan/15 text-brand-cyan flex items-center justify-center shrink-0"><Check /></span>
                        {item}
                      </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href="tel:+983133934567" className="flex items-center gap-3 bg-white border border-brand-dark/10 rounded-2xl px-4 py-3 hover:border-brand-cyan hover:-translate-y-0.5 transition shadow-sm">
                    <svg className="w-5 h-5 text-brand-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" /></svg>
                    <span><small className="block text-[10px] text-brand-muted font-bold">{h.formCall}</small><b className="text-sm" dir="ltr">+98 31 3393 4567</b></span>
                  </a>
                  <a href="mailto:info@lyannanozist.com" className="flex items-center gap-3 bg-white border border-brand-dark/10 rounded-2xl px-4 py-3 hover:border-brand-cyan hover:-translate-y-0.5 transition shadow-sm">
                    <svg className="w-5 h-5 text-brand-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m2 7 10 7L22 7" /></svg>
                    <span><small className="block text-[10px] text-brand-muted font-bold">{h.formMail}</small><b className="text-sm" dir="ltr">info@lyannanozist.com</b></span>
                  </a>
                </div>
              </Reveal>
              <Reveal className="lg:col-span-7">
                <div className="bg-white rounded-[2rem] p-7 sm:p-9 shadow-xl border border-brand-dark/5">
                  <h3 className="text-lg font-black text-brand-dark mb-1">{h.formTitle}</h3>
                  <p className="text-xs text-brand-muted font-medium mb-6">{h.formHint}</p>
                  <ConsultationForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-brand-soft py-20">
          <div className="container mx-auto px-6 max-w-3xl">
            <Reveal>
              <div className="text-center mb-10">
                <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{h.faqEyebrow}</span>
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark">{h.faqTitle}</h2>
              </div>
              <FaqAccordion />
            </Reveal>
          </div>
        </section>

        {/* STRIP */}
        <section className="bg-brand-dark bg-dark-scientific py-12">
          <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <LogoMark className="w-14 h-14" />
              <div>
                <div className="text-white font-black">{h.stripName}</div>
                <div className="text-white/40 text-xs font-medium">{h.stripMeta}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/products" className="bg-brand-cyan text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-brand-gold hover:text-brand-deep transition">{h.stripProducts}</Link>
              <Link href="/contact" className="bg-white/10 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-white/20 transition">{h.stripContact}</Link>
            </div>
          </div>
        </section>
      </div>
  );
}