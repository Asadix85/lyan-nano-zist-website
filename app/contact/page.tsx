'use client';

import { useState } from 'react';
import { useI18n } from '../components/I18nProvider';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function ContactPage() {
  const { t, locale } = useI18n();
  const c = t.contact;
  const fa = locale === 'fa';
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [notice, setNotice] = useState('');

  const update = (key: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!values.name.trim() || !values.message.trim() || (!values.email.trim() && !/^[0-9+()\\s-]{7,}$/.test(values.email))) {
      setNotice(fa ? 'نام، پیام و راه ارتباطی را وارد کنید.' : 'Please enter your name, message, and a way to contact you.');
      return;
    }
    const body = [
      fa ? 'پیام از وب‌سایت لیان نانو زیست' : 'Message from Lyan Nano Zist website',
      '',
      `${c.name}: ${values.name}`,
      `${c.email}: ${values.email}`,
      `${c.subject}: ${values.subject}`,
      '',
      `${c.message}:`,
      values.message,
    ].join('\\n');
    window.location.href = `mailto:info@lyannanozist.com?subject=${encodeURIComponent(values.subject || (fa ? 'پیام از وب‌سایت' : 'Website message'))}&body=${encodeURIComponent(body)}`;
    setNotice(fa ? 'برنامه ایمیل شما برای ارسال پیام باز می‌شود.' : 'Your email app will open with the message ready to send.');
  };

  const inputClass = 'mt-2 w-full rounded-xl border border-brand-dark/15 bg-white px-4 py-3 text-sm font-semibold text-brand-dark outline-none transition focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/10';

  return (
    <div className="min-h-screen bg-brand-cream">
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />

      <section className="py-20">
        <div className="container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="rounded-[2rem] bg-brand-deep p-8 text-white shadow-2xl">
              <h2 className="text-xl font-black text-brand-gold">{c.infoTitle}</h2>
              <div className="mt-8 space-y-7">
                <div>
                  <div className="text-xs font-extrabold text-brand-glow">{c.addressLabel}</div>
                  <a href="https://maps.app.goo.gl/dgkCr74Erc23UYnv8" target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm font-semibold leading-7 text-white/80 transition hover:text-brand-gold">{c.address}</a>
                </div>
                <div>
                  <div className="text-xs font-extrabold text-brand-glow">{c.phoneLabel}</div>
                  <a href="tel:+983133934567" dir="ltr" className="mt-2 inline-block text-lg font-black text-white transition hover:text-brand-gold">+98 31 3393 4567</a>
                </div>
                <div>
                  <div className="text-xs font-extrabold text-brand-glow">{c.emailLabel}</div>
                  <a href="mailto:info@lyannanozist.com" dir="ltr" className="mt-2 inline-block text-sm font-bold text-white transition hover:text-brand-gold">info@lyannanozist.com</a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3">
            <div className="rounded-[2rem] border border-brand-dark/5 bg-white p-7 shadow-xl shadow-brand-deep/5 sm:p-9">
              <h2 className="text-xl font-black text-brand-dark">{fa ? 'برای ما پیام بگذارید' : 'Send us a message'}</h2>
              <form onSubmit={submit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-xs font-extrabold text-brand-dark">
                    {c.name}
                    <input required value={values.name} onChange={update('name')} className={inputClass} autoComplete="name" />
                  </label>
                  <label className="block text-xs font-extrabold text-brand-dark">
                    {c.email}
                    <input type="email" value={values.email} onChange={update('email')} className={inputClass} dir="ltr" autoComplete="email" />
                  </label>
                </div>
                <label className="block text-xs font-extrabold text-brand-dark">
                  {c.subject}
                  <input value={values.subject} onChange={update('subject')} className={inputClass} />
                </label>
                <label className="block text-xs font-extrabold text-brand-dark">
                  {c.message}
                  <textarea required rows={6} value={values.message} onChange={update('message')} className={inputClass} />
                </label>
                {notice && <p role="status" className="rounded-xl bg-brand-cyan/10 px-4 py-3 text-sm font-bold text-brand-deep">{notice}</p>}
                <button type="submit" className="w-full rounded-xl bg-brand-deep px-6 py-4 text-sm font-black text-white transition hover:bg-brand-cyan">{c.send}</button>
                <p className="text-xs leading-6 text-brand-muted">{fa ? 'با ارسال فرم، برنامه ایمیل شما باز می‌شود؛ پیام مستقیماً از طریق ایمیل ارسال خواهد شد.' : 'Submitting opens your email app; the message is sent directly from your email client.'}</p>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
