'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useI18n } from './I18nProvider';
import Select from './Select';
import { canSubmitForm, isValidEmail, isValidPhone, sanitizeText } from '@/lib/security';

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'general', string>>;
const FIELD_IDS = ['dairy', 'livestock', 'aqua', 'pharma', 'other'];
const PRODUCT_IDS = ['general', 'parvar', 'track', 'guard', 'other'];
const INITIAL = { name: '', org: '', email: '', phone: '', field: 'dairy', product: 'general', message: '' };

export default function ConsultationForm() {
    const { t } = useI18n();
    const h = t.home;
    const searchParams = useSearchParams();
    const [data, setData] = useState(INITIAL);
    const [errors, setErrors] = useState<Errors>({});
    const [loading, setLoading] = useState(false);
    const [code, setCode] = useState<string | null>(null);

    useEffect(() => {
        const qp = searchParams.get('product');
        if (qp && PRODUCT_IDS.includes(qp)) setData((d) => ({ ...d, product: qp }));
    }, [searchParams]);

    const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setData((d) => ({ ...d, [k]: e.target.value }));
        if (k === 'name' || k === 'email' || k === 'phone') setErrors((prev) => ({ ...prev, [k]: undefined, general: undefined }));
    };

    const inputCls = (err?: string) =>
        `w-full px-4 py-3 rounded-xl border-[1.5px] bg-brand-paper focus:bg-white outline-none text-sm font-semibold transition focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 ${err ? 'border-brand-danger bg-[#fdf3f3]' : 'border-brand-dark/15'}`;

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errs: Errors = {};
        const name = sanitizeText(data.name, 120);
        const email = sanitizeText(data.email, 254);
        const phone = sanitizeText(data.phone, 32);
        if (name.length < 2) errs.name = h.formErrRequired;
        if (email && !isValidEmail(email)) errs.email = h.formErrEmail;
        if (phone && !isValidPhone(phone)) errs.phone = h.formErrPhone;
        if (!email && !phone) errs.phone = h.formErrContact;
        setErrors(errs);
        if (Object.keys(errs).length) return;
        if (!canSubmitForm(12000)) { setErrors({ general: h.formErrRate }); return; }
        setLoading(true);
        try {
            const res = await fetch('/api/consultation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    org: sanitizeText(data.org, 160),
                    email,
                    phone,
                    field: data.field,
                    product: data.product,
                    message: sanitizeText(data.message, 3000),
                }),
            });
            const json = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };
            if (res.ok && json.ok) setCode(json.code || 'LY-2026-0000');
            else setErrors({ general: h.formErrServer });
        } catch {
            setErrors({ general: h.formErrServer });
        } finally {
            setLoading(false);
        }
    };

    if (code) {
        return (
            <div className="text-center py-7">
                <svg className="w-20 h-20 mx-auto mb-5" viewBox="0 0 88 88" fill="none">
                    <circle className="ok-circle" cx="44" cy="44" r="40" stroke="#2fbf71" strokeWidth="4" />
                    <path className="ok-check" d="M28 45l11 11 21-23" stroke="#2fbf71" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h4 className="font-black text-xl text-brand-dark mb-2">{h.formOkTitle}</h4>
                <p className="text-brand-muted text-sm font-medium">{h.formOkDesc}</p>
                <div className="mt-4 mb-5">
                    <span className="text-[11px] font-extrabold text-brand-muted">{h.formOkCode}</span>
                    <div className="inline-block mt-1 bg-brand-soft border border-dashed border-brand-cyan/40 text-brand-cyan font-black px-5 py-2.5 rounded-xl">{code}</div>
                </div>
                <button type="button" onClick={() => { setCode(null); setErrors({}); setData(INITIAL); }}
                        className="bg-brand-cyan text-white px-7 py-3 rounded-xl font-extrabold text-sm hover:bg-brand-dark transition">
                    {h.formOkNew}
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} noValidate className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="cf-name" className="block text-xs font-extrabold text-brand-dark mb-1.5">{h.formName} <span className="text-brand-danger">*</span></label>
                    <input id="cf-name" value={data.name} onChange={set('name')} placeholder={h.formNamePh} className={inputCls(errors.name)} aria-invalid={!!errors.name} />
                    {errors.name && <span className="block text-[11px] text-brand-danger font-bold mt-1">{errors.name}</span>}
                </div>
                <div>
                    <label htmlFor="cf-org" className="block text-xs font-extrabold text-brand-dark mb-1.5">{h.formOrg}</label>
                    <input id="cf-org" value={data.org} onChange={set('org')} placeholder={h.formOrgPh} className={inputCls()} />
                </div>
                <div>
                    <label htmlFor="cf-email" className="block text-xs font-extrabold text-brand-dark mb-1.5">{h.formEmail}</label>
                    <input id="cf-email" type="email" dir="ltr" value={data.email} onChange={set('email')} placeholder="you@company.com" className={`${inputCls(errors.email)} text-left`} aria-invalid={!!errors.email} />
                    {errors.email && <span className="block text-[11px] text-brand-danger font-bold mt-1">{errors.email}</span>}
                </div>
                <div>
                    <label htmlFor="cf-phone" className="block text-xs font-extrabold text-brand-dark mb-1.5">{h.formPhone}</label>
                    <input id="cf-phone" type="tel" dir="ltr" inputMode="tel" value={data.phone} onChange={set('phone')} placeholder="+98 912 000 0000" className={`${inputCls(errors.phone)} text-left`} aria-invalid={!!errors.phone} />
                    {errors.phone && <span className="block text-[11px] text-brand-danger font-bold mt-1">{errors.phone}</span>}
                </div>
                <div>
                    <label htmlFor="cf-field" className="block text-xs font-extrabold text-brand-dark mb-1.5">{h.formField}</label>
                    <Select id="cf-field" value={data.field} onChange={(v) => setData((d) => ({ ...d, field: v }))} ariaLabel={h.formField}
                            options={FIELD_IDS.map((id, i) => ({ value: id, label: h.formFields[i] }))} />
                </div>
                <div>
                    <label htmlFor="cf-product" className="block text-xs font-extrabold text-brand-dark mb-1.5">{h.formProduct}</label>
                    <Select id="cf-product" value={data.product} onChange={(v) => setData((d) => ({ ...d, product: v }))} ariaLabel={h.formProduct}
                            options={PRODUCT_IDS.map((id, i) => ({ value: id, label: h.formProducts[i] }))} />
                </div>
            </div>
            <div>
                <label htmlFor="cf-msg" className="block text-xs font-extrabold text-brand-dark mb-1.5">{h.formMessage}</label>
                <textarea id="cf-msg" rows={3} value={data.message} onChange={set('message')} placeholder={h.formMsgPh} className={`${inputCls()} resize-y min-h-24`} />
            </div>
            {errors.general && <p className="text-xs font-bold text-brand-danger bg-brand-danger/10 border border-brand-danger/20 rounded-xl px-4 py-2.5" role="alert">{errors.general}</p>}
            <button type="submit" disabled={loading}
                    className="w-full btn-shimmer text-brand-deep py-4 rounded-2xl font-black text-sm inline-flex items-center justify-center gap-2 transition hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 shadow-xl shadow-brand-gold/20">
                {loading ? h.formSending : h.formSubmit}
                {loading ? (
                    <span className="w-4 h-4 border-2 border-brand-deep/25 border-t-brand-deep rounded-full animate-spin" />
                ) : (
                    <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                )}
            </button>
        </form>
    );
}