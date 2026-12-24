'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { canSubmitForm, isValidEmail, sanitizeText } from '@/lib/security';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const UI = {
    fa: {
        badge: 'پاسخ در کمتر از ۲۴ ساعت کاری',
        errName: 'نام را کامل وارد کنید', errEmail: 'ایمیل معتبر وارد کنید', errSubject: 'موضوع را وارد کنید', errMsg: 'پیام باید حداقل ۱۰ نویسه باشد',
        errRate: 'لطفاً چند لحظه صبر کنید و دوباره تلاش کنید.',
        okTitle: 'پیام شما ثبت شد', okDesc: 'در نخستین فرصت کاری پاسخ می‌دهیم.', okNew: 'ارسال پیام جدید',
        chips: ['درخواست مشاوره', 'همکاری پژوهشی', 'پشتیبانی محصول', 'سایر'],
        hoursT: 'ساعات پاسخ‌گویی', hours: 'شنبه تا چهارشنبه، ۸ تا ۱۷',
        mapT: 'موقعیت ما', mapNote: 'خمینی‌شهر، استان اصفهان، کد مکانی PG98+7G3', mapLink: 'مشاهده در نقشه',
        phName: 'مثلاً سارا محمدی', phSubject: 'موضوع پیام…', phMsg: 'پیام خود را بنویسید…',
    },
    en: {
        badge: 'Reply within 24 business hours',
        errName: 'Enter your full name', errEmail: 'Enter a valid email', errSubject: 'Enter a subject', errMsg: 'Message must be at least 10 characters',
        errRate: 'Please wait a moment and try again.',
        okTitle: 'Message registered', okDesc: 'We will reply at the first business opportunity.', okNew: 'Send a new message',
        chips: ['Consultation request', 'Research collaboration', 'Product support', 'Other'],
        hoursT: 'Office hours', hours: 'Sat–Wed, 8:00–17:00',
        mapT: 'Our location', mapNote: 'PG98+7G3, Khomeyni Shahr, Isfahan Province, Iran', mapLink: 'Open in maps',
        phName: 'e.g. Sara Mohammadi', phSubject: 'Message subject…', phMsg: 'Write your message…',
    },
};
type Errs = Partial<Record<'name' | 'email' | 'subject' | 'message' | 'general', string>>;

export default function ContactPage() {
    const { t, locale } = useI18n();
    const c = t.contact;
    const L = UI[locale === 'fa' ? 'fa' : 'en'];
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<Errs>({});
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors((prev) => ({ ...prev, [e.target.name]: undefined, general: undefined }));
    };
    const inputCls = (err?: string) =>
        `w-full px-4 py-3 rounded-xl border-[1.5px] bg-white outline-none text-sm font-semibold transition focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 ${err ? 'border-brand-danger bg-[#fdf3f3]' : 'border-brand-dark/12'}`;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const name = sanitizeText(formData.name, 120);
        const email = sanitizeText(formData.email, 254);
        const subject = sanitizeText(formData.subject, 200);
        const message = sanitizeText(formData.message, 3000);
        const errs: Errs = {};
        if (name.length < 2) errs.name = L.errName;
        if (!isValidEmail(email)) errs.email = L.errEmail;
        if (!subject) errs.subject = L.errSubject;
        if (message.length < 10) errs.message = L.errMsg;
        setErrors(errs);
        if (Object.keys(errs).length) return;
        if (!canSubmitForm(12000)) { setErrors({ general: L.errRate }); return; }
        setIsLoading(true);
        try {
            const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, subject, message }) });
            const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
            if (res.ok && data.ok) { setIsSubmitted(true); setFormData({ name: '', email: '', subject: '', message: '' }); }
            else setErrors({ general: c.error });
        } catch { setErrors({ general: c.error }); }
        finally { setIsLoading(false); }
    };

    return (
        <div className="flex flex-col overflow-hidden">
            <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <span className="inline-flex items-center gap-2 bg-brand-ok/15 border border-brand-ok/30 text-[#7fe0b0] text-xs font-extrabold px-4 py-2 rounded-full">
          <i className="w-1.5 h-1.5 rounded-full bg-brand-ok shadow-[0_0_8px_#2fbf71]" />
            {L.badge}
        </span>
            </PageHero>

            <section className="bg-white py-16 lg:py-24">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 max-w-6xl mx-auto items-start">
                        {/* FORM */}
                        <Reveal className="lg:col-span-3">
                            <div className="bg-white rounded-[2rem] border border-brand-dark/8 p-8 lg:p-10 shadow-xl">
                                {isSubmitted ? (
                                    <div className="text-center py-10">
                                        <svg className="w-20 h-20 mx-auto mb-5" viewBox="0 0 88 88" fill="none">
                                            <circle className="ok-circle" cx="44" cy="44" r="40" stroke="#2fbf71" strokeWidth="4" />
                                            <path className="ok-check" d="M28 45l11 11 21-23" stroke="#2fbf71" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        <h3 className="font-black text-xl text-brand-dark mb-2">{L.okTitle}</h3>
                                        <p className="text-brand-muted text-sm font-medium mb-7">{L.okDesc}</p>
                                        <button type="button" onClick={() => setIsSubmitted(false)} className="bg-brand-cyan text-white px-7 py-3 rounded-xl font-extrabold text-sm hover:bg-brand-dark transition">{L.okNew}</button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="ct-name" className="block text-xs font-extrabold text-brand-dark mb-1.5">{c.name} <span className="text-brand-danger">*</span></label>
                                                <input id="ct-name" name="name" value={formData.name} onChange={handleChange} placeholder={L.phName} className={inputCls(errors.name)} aria-invalid={!!errors.name} />
                                                {errors.name && <span className="block text-[11px] text-brand-danger font-bold mt-1">{errors.name}</span>}
                                            </div>
                                            <div>
                                                <label htmlFor="ct-email" className="block text-xs font-extrabold text-brand-dark mb-1.5">{c.email} <span className="text-brand-danger">*</span></label>
                                                <input id="ct-email" type="email" name="email" dir="ltr" value={formData.email} onChange={handleChange} placeholder="you@company.com" className={`${inputCls(errors.email)} text-left`} aria-invalid={!!errors.email} />
                                                {errors.email && <span className="block text-[11px] text-brand-danger font-bold mt-1">{errors.email}</span>}
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="ct-subject" className="block text-xs font-extrabold text-brand-dark mb-1.5">{c.subject} <span className="text-brand-danger">*</span></label>
                                            <input id="ct-subject" name="subject" value={formData.subject} onChange={handleChange} placeholder={L.phSubject} className={inputCls(errors.subject)} aria-invalid={!!errors.subject} />
                                            <div className="flex flex-wrap gap-2 mt-2.5">
                                                {L.chips.map((ch) => (
                                                    <button key={ch} type="button" onClick={() => { setFormData((f) => ({ ...f, subject: ch })); setErrors((p) => ({ ...p, subject: undefined })); }}
                                                            className={`text-[11px] font-bold px-3 py-1.5 rounded-full border transition ${formData.subject === ch ? 'bg-brand-dark text-brand-gold border-brand-dark' : 'bg-brand-soft/60 text-brand-muted border-brand-cyan/15 hover:border-brand-cyan hover:text-brand-cyan'}`}>
                                                        {ch}
                                                    </button>
                                                ))}
                                            </div>
                                            {errors.subject && <span className="block text-[11px] text-brand-danger font-bold mt-1">{errors.subject}</span>}
                                        </div>
                                        <div>
                                            <label htmlFor="ct-msg" className="block text-xs font-extrabold text-brand-dark mb-1.5">{c.message} <span className="text-brand-danger">*</span></label>
                                            <textarea id="ct-msg" name="message" rows={5} value={formData.message} onChange={handleChange} placeholder={L.phMsg} className={`${inputCls(errors.message)} resize-y min-h-32`} aria-invalid={!!errors.message} />
                                            {errors.message && <span className="block text-[11px] text-brand-danger font-bold mt-1">{errors.message}</span>}
                                        </div>
                                        {errors.general && <p role="alert" className="text-xs font-bold text-brand-danger bg-brand-danger/10 border border-brand-danger/20 rounded-xl px-4 py-2.5">{errors.general}</p>}
                                        <button type="submit" disabled={isLoading} className="w-full btn-shimmer text-brand-deep py-4 rounded-2xl font-black text-sm inline-flex items-center justify-center gap-2 transition hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 shadow-xl shadow-brand-gold/20">
                                            {isLoading ? c.sending : c.send}
                                            {isLoading && <span className="w-4 h-4 border-2 border-brand-deep/25 border-t-brand-deep rounded-full animate-spin" />}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </Reveal>

                        {/* INFO */}
                        <Reveal className="lg:col-span-2 space-y-5">
                            <div className="bg-white rounded-[2rem] border border-brand-dark/8 p-7 shadow-sm">
                                <h3 className="text-lg font-black text-brand-dark mb-5">{c.infoTitle}</h3>
                                <ul className="space-y-5 text-sm font-medium text-brand-muted">
                                    <li className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-brand-cyan/12 text-brand-cyan flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                    </span>
                                        <span><span className="block text-xs text-brand-cyan font-extrabold mb-0.5">{c.addressLabel}</span>{c.address}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-brand-cyan/12 text-brand-cyan flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" /></svg>
                    </span>
                                        <span><span className="block text-xs text-brand-cyan font-extrabold mb-0.5">{c.phoneLabel}</span><a href="tel:+983133934567" dir="ltr" className="hover:text-brand-cyan transition font-bold text-brand-dark">+98 31 3393 4567</a></span>
                                    </li>
                                    <li className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-brand-cyan/12 text-brand-cyan flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m2 7 10 7L22 7" /></svg>
                    </span>
                                        <span><span className="block text-xs text-brand-cyan font-extrabold mb-0.5">{c.emailLabel}</span><a href="mailto:info@lyannanozist.com" dir="ltr" className="hover:text-brand-cyan transition font-bold text-brand-dark">info@lyannanozist.com</a></span>
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-brand-soft/70 rounded-[2rem] border border-brand-cyan/12 p-7">
                                <h3 className="text-sm font-black text-brand-dark mb-2 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-brand-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
                                    {L.hoursT}
                                </h3>
                                <p className="text-sm text-brand-muted font-bold">{L.hours}</p>
                            </div>
                            <div className="relative overflow-hidden bg-gradient-to-br from-brand-dark to-[#004d4d] rounded-[2rem] p-7 text-white">
                                <div className="absolute -bottom-8 -end-8 w-32 h-32 rounded-full bg-brand-gold/15 blur-2xl" />
                                <h3 className="text-lg font-black text-brand-gold mb-2 relative z-10">{t.nav.consult}</h3>
                                <p className="text-white/60 text-xs font-medium mb-4 relative z-10">{t.home.consultDesc}</p>
                                <Link href="/?product=general#consultation" className="relative z-10 inline-flex items-center gap-2 text-brand-glow font-extrabold text-sm hover:text-brand-gold transition hover:gap-3">
                                    {t.nav.consult}
                                    <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* MAP */}
            <section className="bg-brand-cream py-16" style={{ backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(255,204,102,.16), transparent 42%)' }}>
                <div className="container mx-auto px-6 max-w-6xl">
                    <Reveal>
                        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                            <div>
                                <span className="text-brand-cyan font-bold text-xs tracking-[0.2em] uppercase mb-2 block">{L.mapT}</span>
                                <h2 className="text-2xl font-black text-brand-dark">{L.mapNote}</h2>
                            </div>
                            <a href="https://maps.app.goo.gl/dgkCr74Erc23UYnv8" target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-brand-cyan font-extrabold text-sm hover:text-brand-dark transition">
                                {L.mapLink}
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
                            </a>
                        </div>
                        <div className="rounded-[2rem] overflow-hidden border border-brand-dark/10 shadow-xl ring-4 ring-white">
                            <iframe
                                title={L.mapT}
                                src="https://maps.google.com/maps?q=PG98%2B7G3%2C%20Khomeyni%20Shahr%2C%20Isfahan%20Province%2C%20Iran&z=17&output=embed"
                                className="w-full h-[380px] border-0 block"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}