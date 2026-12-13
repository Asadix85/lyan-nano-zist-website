'use client';

import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useI18n } from './components/I18nProvider';
import Reveal from './components/Reveal';

const ConsultationForm = dynamic(() => import('./components/ConsultationForm'), {
  loading: () => (
    <div className="h-72 rounded-3xl bg-brand-soft/60 animate-pulse" aria-hidden />
  ),
  ssr: false,
});

export default function Home() {
  const { t } = useI18n();
  const h = t.home;

  return (
      <div className="flex flex-col overflow-hidden">

        {/* HERO */}
        <section className="relative min-h-[92vh] bg-brand-dark bg-dark-scientific text-white overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full border border-brand-cyan/20" />
            <div className="absolute -top-20 -left-20 w-[360px] h-[360px] rounded-full border border-brand-gold/15 animate-spin-slow" />
            <div className="absolute top-1/3 -right-24 w-72 h-72 rounded-[2rem] bg-brand-cyan/10 rotate-12 blur-sm" />
            <div className="absolute bottom-10 right-1/4 w-40 h-40 rounded-full bg-brand-gold/10 blur-2xl animate-pulse-soft" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-cream/5 to-transparent" />
          </div>

          <div className="container mx-auto px-6 pt-20 pb-28 lg:pt-28 lg:pb-32 relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-8 text-center lg:text-start order-2 lg:order-1 animate-fade-in-up">
                <div className="inline-flex items-center gap-2.5 bg-brand-cyan/20 text-brand-gold px-4 py-2 rounded-full text-sm font-bold border border-brand-gold/25 backdrop-blur-sm">
                  <Image src="/logo.final-1.png" alt="" width={20} height={20} sizes="20px"
                  className="w-5 h-5 object-contain logo-on-dark" />
                  {h.badge}
                </div>

                <h1 className="text-[2.4rem] sm:text-5xl lg:text-[3.5rem] font-black leading-[1.18] tracking-tight">
                  {h.heroTitle1}
                  <span className="block text-brand-cream">{h.heroTitle2}</span>
                  <span className="block mt-1">
                  {h.heroTitle3Before}{' '}
                    <span className="relative inline-block">
                    <span className="relative z-10 text-brand-gold">{h.heroTitle3Highlight}</span>
                    <span className="absolute bottom-1 inset-x-0 h-3 bg-brand-cyan/30 -z-0 rounded" />
                  </span>{' '}
                    {h.heroTitle3After}
                </span>
                </h1>

                <p className="text-base sm:text-lg text-white/65 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                  {h.heroDesc}
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                  {[
                    { v: h.stat1Value, l: h.stat1Label },
                    { v: h.stat2Value, l: h.stat2Label },
                    { v: h.stat3Value, l: h.stat3Label },
                  ].map((m, i) => (
                      <div
                          key={i}
                          className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 min-w-[110px] backdrop-blur-sm"
                      >
                        <div className="text-2xl font-black text-brand-gold">{m.v}</div>
                        <div className="text-[11px] text-white/50 font-medium mt-0.5">{m.l}</div>
                      </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-1">
                  <a
                      href="#consultation"
                      className="inline-flex items-center justify-center gap-2 btn-shimmer text-brand-dark px-8 py-4 rounded-2xl font-black text-sm hover:opacity-95 transition shadow-xl shadow-brand-gold/20"
                  >
                    {h.ctaPrimary}
                  </a>
                  <Link
                      href="/products"
                      className="inline-flex items-center justify-center gap-2 bg-transparent text-white border-2 border-white/25 px-8 py-4 rounded-2xl font-bold text-sm hover:border-brand-cyan hover:text-brand-cyan transition"
                  >
                    {h.ctaSecondary}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
                <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]">
                  <div className="absolute inset-0 rounded-[2.5rem] border-2 border-brand-cyan/30 rotate-6 animate-spin-slow" style={{ animationDuration: '40s' }} />
                  <div className="absolute inset-4 rounded-[2.2rem] border border-brand-gold/40 -rotate-3 animate-spin-reverse" style={{ animationDuration: '30s' }} />
                  <div className="absolute inset-10 rounded-[1.8rem] bg-gradient-to-br from-brand-cyan/30 to-brand-dark border border-white/10 backdrop-blur-sm flex items-center justify-center animate-float">
                    <div className="text-center">
                      <Image
                          src="/logo.final-1.png"
                          alt={h.phageName}
                          width={160}
                          height={160}
                          className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-3 object-contain drop-shadow-lg logo-on-dark-gold"
                          priority
                      />
                      <div className="text-brand-gold font-black text-lg tracking-wide">{h.phageName}</div>
                      <div className="text-white/40 text-[10px] font-bold tracking-[0.2em] mt-1">PHAGEPARVAR</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="bg-brand-cream py-20 lg:py-24">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
              <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">
                {h.benefitsEyebrow}
              </span>
                  <h2 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight">
                    {h.benefitsTitle}
                  </h2>
                </div>
                <p className="text-brand-muted font-medium max-w-sm text-sm leading-relaxed">
                  {h.benefitsSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
                {/* کارت اصلی — گرادیانت تیره */}
                <div className="md:col-span-7 rounded-[2rem] p-8 md:p-10 relative overflow-hidden group text-white bg-gradient-to-br from-[#003333] via-[#004d4d] to-[#009999]">
                  <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-brand-gold/15 blur-2xl group-hover:bg-brand-gold/25 transition" />
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-cyan/20 blur-3xl" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-brand-gold/25 text-brand-gold flex items-center justify-center text-2xl mb-6 backdrop-blur-sm">🥛</div>
                    <h3 className="text-2xl font-black mb-3">{h.benefit1Title}</h3>
                    <p className="text-white/70 font-medium leading-relaxed max-w-md text-sm">{h.benefit1Desc}</p>
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col gap-4 md:gap-5">
                  {/* کارت فرعی ۱ — گرادیانت کرم به سفید با لبه فیروزه‌ای */}
                  <div className="flex-1 rounded-[2rem] p-7 relative overflow-hidden card-lift border border-brand-cyan/15 bg-gradient-to-br from-[#F7E8CB] via-white to-[#E8F5F5] shadow-sm">
                    <div className="absolute -top-8 -left-8 w-28 h-28 rounded-full bg-brand-cyan/10 blur-2xl" />
                    <div className="relative z-10">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-cyan/20 to-brand-dark/10 text-brand-cyan flex items-center justify-center text-xl mb-4">📈</div>
                      <h3 className="text-lg font-black text-brand-dark mb-2">{h.benefit2Title}</h3>
                      <p className="text-brand-muted text-sm font-medium leading-relaxed">{h.benefit2Desc}</p>
                    </div>
                  </div>
                  {/* کارت فرعی ۲ — گرادیانت فیروزه‌ای به تیره */}
                  <div className="flex-1 rounded-[2rem] p-7 relative overflow-hidden card-lift text-white bg-gradient-to-br from-[#009999] via-[#007a7a] to-[#003333]">
                    <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-brand-gold/20 blur-2xl" />
                    <div className="relative z-10">
                      <div className="w-11 h-11 rounded-xl bg-white/15 text-brand-gold flex items-center justify-center text-xl mb-4 backdrop-blur-sm">🎯</div>
                      <h3 className="text-lg font-black mb-2">{h.benefit3Title}</h3>
                      <p className="text-white/80 text-sm font-medium leading-relaxed">{h.benefit3Desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* COMPARISON */}
        <section className="bg-white py-20 lg:py-24">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="text-center mb-12">
            <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">
              {h.compareEyebrow}
            </span>
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark">
                  {h.compareTitle}{' '}
                  <span className="text-brand-muted font-bold text-2xl">{h.compareVs}</span>{' '}
                  {h.colAntibiotic}
                </h2>
              </div>

              <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-xs font-bold text-brand-muted px-2">{h.colMetric}</div>
                  <div className="bg-brand-dark text-brand-gold text-center text-sm font-black py-3 rounded-2xl">
                    {h.colPhage}
                  </div>
                  <div className="bg-brand-cream text-brand-muted text-center text-sm font-bold py-3 rounded-2xl">
                    {h.colAntibiotic}
                  </div>
                </div>

                {[
                  { m: h.row1Metric, p: h.row1Phage, a: h.row1Anti },
                  { m: h.row2Metric, p: h.row2Phage, a: h.row2Anti },
                  { m: h.row3Metric, p: h.row3Phage, a: h.row3Anti },
                  { m: h.row4Metric, p: h.row4Phage, a: h.row4Anti },
                ].map((row, i) => (
                    <div
                        key={i}
                        className={`grid grid-cols-3 gap-3 items-center py-4 px-2 rounded-2xl ${
                            i % 2 === 0 ? 'bg-brand-soft/50' : ''
                        }`}
                    >
                      <div className="text-sm font-bold text-brand-dark">{row.m}</div>
                      <div className="text-center text-sm font-bold text-brand-cyan">{row.p}</div>
                      <div className="text-center text-sm font-medium text-brand-muted">{row.a}</div>
                    </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-brand-dark bg-dark-scientific py-16 overflow-hidden relative">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { n: '01', t: h.step1Title, d: h.step1Desc },
                { n: '02', t: h.step2Title, d: h.step2Desc },
                { n: '03', t: h.step3Title, d: h.step3Desc },
                { n: '04', t: h.step4Title, d: h.step4Desc },
              ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-brand-gold font-black text-3xl mb-2">{s.n}</div>
                    <div className="text-white font-bold mb-1">{s.t}</div>
                    <div className="text-white/45 text-xs font-medium leading-relaxed">{s.d}</div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONSULTATION */}
        <section id="consultation" className="relative bg-brand-cream py-20 lg:py-28">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-l from-brand-dark via-brand-cyan to-brand-gold" />

          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 max-w-6xl mx-auto items-start">
              <div className="lg:col-span-5 space-y-6">
                <Image src="/logo.final-1.png" alt="" width={72} height={72} sizes="72px"
                  className="w-16 h-16 sm:w-18 sm:h-18 object-contain" />
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight">
                  {h.consultTitle1}
                  <span className="block text-brand-cyan">{h.consultTitle2}</span>
                </h2>
                <p className="text-brand-muted font-medium leading-relaxed">{h.consultDesc}</p>
                <ul className="space-y-3">
                  {[h.consultItem1, h.consultItem2, h.consultItem3, h.consultItem4].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-bold text-brand-dark">
                    <span className="w-6 h-6 rounded-lg bg-brand-cyan/15 text-brand-cyan flex items-center justify-center shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                        {item}
                      </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white rounded-[2rem] p-7 sm:p-9 shadow-xl border border-brand-dark/5">
                  <h3 className="text-lg font-black text-brand-dark mb-1">{h.formTitle}</h3>
                  <p className="text-xs text-brand-muted font-medium mb-6">{h.formHint}</p>
                  <ConsultationForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STRIP */}
        <section className="bg-brand-dark bg-dark-scientific py-12">
          <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Image src="/logo.final-1.png" alt="" width={64} height={64} sizes="56px"
                  className="w-14 h-14 object-contain logo-on-dark" />
              <div>
                <div className="text-white font-black">{h.stripName}</div>
                <div className="text-white/40 text-xs font-medium">{h.stripMeta}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <Link
                  href="/products"
                  className="bg-brand-cyan text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-brand-gold hover:text-brand-dark transition"
              >
                {h.stripProducts}
              </Link>
              <Link
                  href="/contact"
                  className="bg-white/10 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-white/20 transition"
              >
                {h.stripContact}
              </Link>
            </div>
          </div>
        </section>
      </div>
  );
}
