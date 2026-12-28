'use client';

import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function ProductsPage() {
  const { t, locale } = useI18n();
  const p = t.products;
  const stats = [
    [p.stat1, p.stat1Label],
    [p.stat2, p.stat2Label],
    [p.stat3, p.stat3Label],
  ];
  const features = [p.feature1, p.feature2, p.feature3, p.feature4, p.feature5];
  const comparison = [
    [p.p1, p.a1],
    [p.p2, p.a2],
    [p.p3, p.a3],
    [p.p4, p.a4],
  ];

  return (
    <div className="min-h-screen bg-brand-cream">
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro}>
        <Link href="/contact/" className="inline-flex items-center justify-center rounded-2xl bg-brand-gold px-7 py-3.5 font-black text-brand-deep shadow-lg shadow-brand-gold/15 transition hover:-translate-y-0.5">
          {p.pilotBtn}
        </Link>
      </PageHero>

      <section className="relative z-10 -mt-7 px-6">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-3xl border border-brand-cyan/15 bg-white p-6 text-center shadow-xl shadow-brand-deep/5">
              <div className="text-3xl font-black text-brand-cyan">{value}</div>
              <p className="mt-2 text-sm font-bold leading-6 text-brand-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="mb-3 block text-xs font-extrabold tracking-widest text-brand-cyan">{p.whatEyebrow}</span>
            <h2 className="text-3xl font-black leading-tight text-brand-dark md:text-4xl">{p.whatTitle}</h2>
            <p className="mt-6 leading-8 text-brand-muted">{p.whatP1}</p>
            <p className="mt-4 leading-8 text-brand-muted">{p.whatP2}</p>
            <Link href="/contact/" className="mt-7 inline-flex rounded-xl bg-brand-deep px-6 py-3 font-extrabold text-white transition hover:bg-brand-cyan">
              {p.pilotBtn}
            </Link>
          </Reveal>

          <Reveal>
            <div className="rounded-[2rem] bg-gradient-to-br from-brand-deep to-[#006b68] p-8 text-white shadow-2xl">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-glow/15 text-brand-glow">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83" />
                  <circle cx="12" cy="12" r="5" />
                </svg>
              </div>
              <h3 className="text-xl font-black">{p.title}</h3>
              <p className="mt-3 leading-7 text-white/70">{p.intro}</p>
              <ul className="mt-7 space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm font-semibold leading-6 text-white/90">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-glow/15 text-brand-glow">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-paper py-20">
        <div className="container mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="mb-10 text-center">
              <span className="text-xs font-extrabold tracking-widest text-brand-cyan">{locale === 'fa' ? 'نگاه مقایسه‌ای' : 'AT A GLANCE'}</span>
              <h2 className="mt-3 text-3xl font-black text-brand-dark">{p.compareTitle}</h2>
            </div>
            <div className="overflow-hidden rounded-3xl border border-brand-dark/10 bg-white shadow-xl shadow-brand-deep/5">
              <div className="grid grid-cols-2 bg-brand-deep text-white">
                <div className="p-5 text-center font-black">{p.phageCol}</div>
                <div className="border-s border-white/10 p-5 text-center font-black">{p.antiCol}</div>
              </div>
              {comparison.map(([phage, antibiotic], index) => (
                <div key={phage} className={`grid grid-cols-2 ${index % 2 === 0 ? 'bg-white' : 'bg-brand-paper/70'}`}>
                  <div className="p-5 text-center text-sm font-bold leading-6 text-brand-deep">{phage}</div>
                  <div className="border-s border-brand-dark/10 p-5 text-center text-sm font-medium leading-6 text-brand-muted">{antibiotic}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-deep py-20 text-white">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <h2 className="text-3xl font-black leading-tight md:text-4xl">{p.ctaTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/65">{p.ctaDesc}</p>
            <Link href="/contact/" className="mt-8 inline-flex rounded-2xl bg-brand-gold px-8 py-4 font-black text-brand-deep transition hover:-translate-y-0.5">
              {p.ctaBtn}
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
