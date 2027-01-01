'use client';
import dynamic from 'next/dynamic';
import { useI18n } from './components/I18nProvider';
import WorldBackdrop from './components/WorldBackdrop';
import StudioHero from './components/StudioHero';
import LyticScroll from './components/LyticScroll';
import Reveal from './components/Reveal';
import LogoMark from './components/LogoMark';
import { KitPanel, Microbiome, Industries, Faq } from './components/LabBits';

const ConsultationForm = dynamic(() => import('./components/ConsultationForm'), {
  loading: () => <div className="h-72 rounded-3xl bg-white/10 animate-pulse" aria-hidden />,
  ssr: false,
});

const T = {
  fa: {
    thresholdA: 'همان نمونه،', thresholdB: 'وارد آزمایشگاه می‌شود.',
    thresholdSub: 'از دامداری تا پاسخ تشخیصی، کمتر از ۶ ساعت.',
    barn: 'دامداری', lab: 'آزمایشگاه', environment: 'از نمونه تا پاسخ',
    consultA: 'بیایید از نمونهٔ شما', consultB: 'شروع کنیم',
    consultDesc: 'فرم را پر کنید تا در کمتر از یک روز کاری، کارشناس فنی برای ارزیابی اولیهٔ رایگان تماس بگیرد.',
    items: ['پاسخ در کمتر از ۲۴ ساعت کاری', 'ارزیابیٔ اولیهٔ رایگان', 'محرمانگی کامل اطلاعات', 'امکان بازدید از خط تولید'],
    formTitle: 'فرم درخواست مشاوره', formHint: 'فیلدهای ستاره‌دار الزامی‌اند؛ ایمیل یا تلفن کافی است.',
    call: 'تماس مستقیم', mail: 'ایمیل',
    marquee: ['صنایع لبنی', 'دام و طیور', 'آبزیان', 'صنایع دارویی', 'کنترل کیفیت غذا', 'پایش محیطی', 'پروتئین صادراتی'],
    strip: 'دانش‌بنیان · اصفهان · زیست‌فناوری فاژی', products: 'محصولات', contact: 'تماس با ما',
    mobileEyebrow: 'فناوری فاژی، در یک نگاه',
    mobileCycle: 'فاژ چگونه عمل می‌کند؟',
    mobileCycleLead: 'چرخهٔ لیتیک را در پنج گام ساده ببینید.',
    stages: [
      ['اتصال اختصاصی', 'فاژ گیرندهٔ سویهٔ هدف را شناسایی می‌کند.'],
      ['تزریق ژنوم', 'مادهٔ ژنتیکی فاژ وارد سلول میزبان می‌شود.'],
      ['تکثیر', 'سلول میزبان برای ساخت ذرات فاژی جدید به‌کار گرفته می‌شود.'],
      ['لیز سلول', 'ساختار سلول میزبان شکسته می‌شود.'],
      ['رهاسازی', 'فاژهای تازه آزاد می‌شوند و چرخه ادامه می‌یابد.'],
    ],
    mobileProduct: 'راهکار شاخص لیان',
    mobileProductLead: 'از فناوری فاژی تا راهکار تشخیصی کاربردی',
    mobileIndustries: 'حوزه‌های کاربرد',
    mobileContact: 'درخواست مشاوره',
  },
  en: {
    thresholdA: 'The same sample', thresholdB: 'enters the laboratory.',
    thresholdSub: 'From the barn to a diagnostic answer in under 6 hours.',
    barn: 'Barn', lab: 'Laboratory', environment: 'Sample to answer',
    consultA: "Let's start with", consultB: 'your sample',
    consultDesc: 'Fill the form and a technical specialist will contact you within one business day for a free initial assessment.',
    items: ['Reply within 24 business hours', 'Free initial assessment', 'Full confidentiality', 'Production-line visits'],
    formTitle: 'Consultation request', formHint: 'Starred fields are required; email or phone is enough.',
    call: 'Direct call', mail: 'Email',
    marquee: ['Dairy', 'Livestock & Poultry', 'Aquaculture', 'Pharma', 'Food QC', 'Environmental monitoring', 'Export protein'],
    strip: 'Knowledge-based · Isfahan · Phage biotechnology', products: 'Products', contact: 'Contact us',
    mobileEyebrow: 'Phage technology at a glance',
    mobileCycle: 'How do phages work?',
    mobileCycleLead: 'Explore the lytic cycle in five simple stages.',
    stages: [
      ['Specific attachment', 'The phage recognizes a receptor on its target strain.'],
      ['Genome injection', 'The phage genetic material enters the host cell.'],
      ['Replication', 'The host cell is used to produce new phage particles.'],
      ['Cell lysis', 'The host cell structure is broken down.'],
      ['Release', 'New phages are released and the cycle continues.'],
    ],
    mobileProduct: 'Lyan’s featured solution',
    mobileProductLead: 'From phage technology to a practical diagnostic solution',
    mobileIndustries: 'Application areas',
    mobileContact: 'Request a consultation',
  },
};

const IconArrow = () => <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function Home() {
  const { locale } = useI18n();
  const loc = locale === 'fa' ? 'fa' : 'en';
  const L = T[loc];

  return (
    <div className="relative">
      <WorldBackdrop />
      <div className="relative z-10">
        <StudioHero locale={loc} />

        {/* Desktop transition scene */}
        <section id="threshold" className="hidden md:flex relative min-h-[85svh] items-center">
          <div className="container mx-auto px-6 text-center max-w-3xl">
            <div className="inline-flex items-center gap-3 glass-dark rounded-full px-4 py-2 mb-7 text-[11px] font-extrabold text-white/70">
              <span>{L.environment}</span><span className="text-brand-gold">{L.barn}</span>
              <span className="relative w-24 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <span className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-brand-gold to-brand-glow" style={{ width: 'calc(var(--lab) * 100%)' }} />
              </span>
              <span className="text-brand-glow">{L.lab}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black leading-tight" style={{ color: 'color-mix(in srgb, #012a2a calc((1 - var(--lab)) * 100%), #ffffff)' }}>
              {L.thresholdA}<span className="block text-brand-gold">{L.thresholdB}</span>
            </h2>
            <p className="mt-5 font-medium leading-relaxed" style={{ color: 'color-mix(in srgb, #4a6b6b calc((1 - var(--lab)) * 100%), rgba(255,255,255,.62))' }}>{L.thresholdSub}</p>
          </div>
        </section>

        {/* Mobile: concise editorial bridge instead of the desktop scroll scene */}
        <section className="md:hidden px-4 pt-3 pb-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#063d3d]/90 p-5 text-white shadow-[0_22px_55px_-30px_rgba(0,0,0,.65)]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-black text-brand-glow">{L.mobileEyebrow}</span>
              <span className="rounded-full border border-brand-glow/25 bg-brand-glow/10 px-3 py-1 text-[10px] font-bold text-brand-cream">{L.barn} <span className="text-brand-gold">←→</span> {L.lab}</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.45]">{L.thresholdA}<span className="block text-brand-gold">{L.thresholdB}</span></h2>
            <p className="mt-2 text-sm leading-7 text-white/65">{L.thresholdSub}</p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-white/[.07] p-3"><span className="block text-[10px] text-white/45">{loc === 'fa' ? 'زمان پاسخ' : 'Response time'}</span><b className="mt-1 block text-lg text-brand-glow" dir="ltr">{loc === 'fa' ? 'کمتر از ۶ ساعت' : 'Under 6 hours'}</b></div>
              <div className="rounded-2xl bg-white/[.07] p-3"><span className="block text-[10px] text-white/45">{loc === 'fa' ? 'رویکرد' : 'Approach'}</span><b className="mt-1 block text-lg text-brand-gold">{loc === 'fa' ? 'اختصاصی و فاژی' : 'Specific & phage-based'}</b></div>
            </div>
          </div>
        </section>

        <div className="marquee relative border-y border-brand-dark/10 bg-brand-dark text-white overflow-hidden py-4" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((half) => <div key={half} className="flex items-center shrink-0" aria-hidden={half === 1}>{L.marquee.map((x) => <span key={x} className="flex items-center gap-6 px-6 text-[13px] font-bold text-brand-cream/65 whitespace-nowrap">{x}<i className="w-2 h-2 bg-brand-gold rotate-45 rounded-[2px] opacity-70" /></span>)}</div>)}
          </div>
        </div>

        <section id="kit" className="band-light bg-brand-paper text-brand-deep py-14 md:py-24 scroll-mt-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-6 text-center md:hidden"><span className="lab-eyebrow justify-center">{L.mobileProduct}</span><p className="mt-2 text-sm text-white/55">{L.mobileProductLead}</p></div>
            <Reveal><KitPanel locale={loc} /></Reveal>
          </div>
        </section>

        {/* Desktop keeps the immersive scroll-driven visualization. Mobile gets a readable step sequence. */}
        <div className="hidden md:block"><LyticScroll locale={loc} /></div>
        <section id="lytic" className="md:hidden scroll-mt-24 px-4 py-14 bg-brand-dark text-white">
          <div className="mx-auto max-w-xl">
            <div className="text-center mb-7"><span className="lab-eyebrow justify-center">{loc === 'fa' ? 'فناوری اختصاصی' : 'Proprietary technology'}</span><h2 className="mt-3 text-2xl font-black text-white">{L.mobileCycle}</h2><p className="mt-2 text-sm text-white/55">{L.mobileCycleLead}</p></div>
            <ol className="relative space-y-3 before:absolute before:inset-y-5 before:start-[19px] before:w-px before:bg-gradient-to-b before:from-brand-glow/70 before:to-brand-gold/30">
              {L.stages.map(([title, desc], i) => (
                <li key={title} className="relative flex gap-4 rounded-2xl border border-white/10 bg-white/[.045] p-4">
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand-glow/25 bg-[#064747] text-sm font-black text-brand-gold">{String(i + 1).padStart(2, '0')}</span>
                  <div className="min-w-0"><h3 className="font-black text-white">{title}</h3><p className="mt-1 text-xs leading-6 text-white/60">{desc}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band-light bg-brand-cream text-brand-deep py-14 md:py-24">
          <div className="container mx-auto px-4 md:px-6"><Reveal><Microbiome locale={loc} /></Reveal></div>
        </section>

        <section id="industries" className="band-light bg-brand-soft text-brand-deep py-14 md:py-24 scroll-mt-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-6 text-center md:hidden"><h2 className="text-2xl font-black text-brand-deep">{L.mobileIndustries}</h2></div>
            <Reveal><Industries locale={loc} /></Reveal>
          </div>
        </section>

        <section id="consultation" className="band-light bg-brand-cream text-brand-deep py-14 md:py-24 scroll-mt-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-12 gap-8 md:gap-10 max-w-6xl mx-auto items-start">
              <Reveal className="lg:col-span-5 space-y-5 md:space-y-6">
                <LogoMark className="w-14 h-14 md:w-16 md:h-16" />
                <h2 className="text-2xl md:text-4xl font-black text-white leading-tight">{L.consultA}<span className="block text-brand-glow">{L.consultB}</span></h2>
                <p className="text-sm md:text-base text-white/60 font-medium leading-relaxed">{L.consultDesc}</p>
                <ul className="space-y-3">{L.items.map((x) => <li key={x} className="flex items-center gap-3 text-sm font-bold text-white/85"><span className="w-6 h-6 rounded-lg bg-brand-glow/15 text-brand-glow flex items-center justify-center shrink-0"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg></span>{x}</li>)}</ul>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                  <a href="tel:+983133934567" className="glass-dark flex items-center gap-3 rounded-2xl px-4 py-3 hover:border-brand-glow/50 transition"><svg className="w-5 h-5 text-brand-glow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" /></svg><span><small className="block text-[10px] text-white/45 font-bold">{L.call}</small><b className="text-sm text-white" dir="ltr">+98 31 3393 4567</b></span></a>
                  <a href="mailto:info@lyannanozist.com" className="glass-dark flex items-center gap-3 rounded-2xl px-4 py-3 hover:border-brand-glow/50 transition"><svg className="w-5 h-5 text-brand-glow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m2 7 10 7L22 7" /></svg><span><small className="block text-[10px] text-white/45 font-bold">{L.mail}</small><b className="text-sm text-white" dir="ltr">info@lyannanozist.com</b></span></a>
                </div>
              </Reveal>
              <Reveal className="lg:col-span-7">
                <div className="rounded-[1.5rem] md:rounded-[2rem] bg-white p-5 sm:p-7 md:p-9 shadow-2xl">
                  <h3 className="text-lg font-black text-brand-deep mb-1">{L.formTitle}</h3><p className="text-xs text-brand-muted font-medium mb-6">{L.formHint}</p><ConsultationForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="band-light bg-brand-paper text-brand-deep py-14 md:py-24"><div className="container mx-auto px-4 md:px-6"><Reveal><Faq locale={loc} /></Reveal></div></section>

        <section className="py-10 md:py-12 border-t border-white/10 bg-brand-deep/50 backdrop-blur-md">
          <div className="container mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-5 md:gap-6">
            <div className="flex items-center gap-4"><LogoMark className="w-12 h-12 md:w-14 md:h-14" /><div><div className="text-white font-black">{loc === 'fa' ? 'لیان نانو زیست' : 'Lyan Nano Zist'}</div><div className="text-white/40 text-xs font-medium">{L.strip}</div></div></div>
            <div className="flex w-full sm:w-auto gap-3"><a href="/products" className="btn-neon flex-1 sm:flex-none text-center px-5 py-3 rounded-xl font-bold text-sm">{L.products}</a><a href="/contact" className="btn-shimmer flex-1 sm:flex-none text-center px-5 py-3 rounded-xl font-black text-sm">{L.contact}</a></div>
          </div>
        </section>
      </div>
    </div>
  );
}
