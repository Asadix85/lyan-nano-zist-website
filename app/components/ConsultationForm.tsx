'use client';

import { useState } from 'react';

/** Static-release form: prepares an email; it does not claim server-side storage. */
export default function ConsultationForm() {
  const [values, setValues] = useState({ name: '', organization: '', email: '', phone: '', message: '' });
  const [error, setError] = useState('');
  const update = (key: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [key]: event.target.value }));
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!values.name.trim() || (!values.email.trim() && !values.phone.trim())) { setError('نام و حداقل یکی از راه‌های تماس را وارد کنید.'); return; }
    const body = ['درخواست مشاوره از وب‌سایت لیان نانو زیست', '', `نام: ${values.name}`, `مجموعه: ${values.organization}`, `ایمیل: ${values.email}`, `تلفن: ${values.phone}`, '', 'توضیحات:', values.message].join('\n');
    window.location.href = `mailto:info@lyannanozist.com?subject=${encodeURIComponent('درخواست مشاوره وب‌سایت')}&body=${encodeURIComponent(body)}`;
  };
  const inputClass = 'w-full rounded-xl border border-brand-dark/15 bg-brand-paper px-4 py-3 text-sm font-semibold outline-none focus:border-brand-cyan';
  return <form onSubmit={submit} className="space-y-4">
    <div className="grid sm:grid-cols-2 gap-4">
      <label className="block text-xs font-extrabold text-brand-dark">نام و نام خانوادگی *
        <input required value={values.name} onChange={update('name')} className={inputClass} />
      </label>
      <label className="block text-xs font-extrabold text-brand-dark">نام مجموعه
        <input value={values.organization} onChange={update('organization')} className={inputClass} />
      </label>
      <label className="block text-xs font-extrabold text-brand-dark">ایمیل
        <input type="email" dir="ltr" value={values.email} onChange={update('email')} className={inputClass} />
      </label>
      <label className="block text-xs font-extrabold text-brand-dark">شماره تماس
        <input type="tel" dir="ltr" value={values.phone} onChange={update('phone')} className={inputClass} />
      </label>
    </div>
    <label className="block text-xs font-extrabold text-brand-dark">توضیحات
      <textarea rows={4} value={values.message} onChange={update('message')} className={inputClass} />
    </label>
    {error && <p role="alert" className="text-xs font-bold text-red-600">{error}</p>}
    <p className="text-xs leading-6 text-brand-muted">با زدن دکمه، برنامه ایمیل شما برای ارسال درخواست باز می‌شود؛ درخواست در این صفحه ذخیره نمی‌شود.</p>
    <button type="submit" className="w-full btn-shimmer text-brand-deep py-4 rounded-2xl font-black text-sm">آماده‌سازی ایمیل درخواست</button>
  </form>;
}
