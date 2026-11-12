'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useI18n } from './I18nProvider';
import {
    canSubmitForm,
    isValidIranPhone,
    sanitizeText,
} from '@/lib/security';

type FormState = {
    name: string;
    phone: string;
    farmName: string;
    herdSize: string;
    city: string;
    message: string;
    /** honeypot — باید خالی بماند */
    website: string;
};

const initial: FormState = {
    name: '',
    phone: '',
    farmName: '',
    herdSize: '',
    city: '',
    message: '',
    website: '',
};

export default function ConsultationForm({ compact = false }: { compact?: boolean }) {
    const { t } = useI18n();
    const [form, setForm] = useState<FormState>(initial);
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const [error, setError] = useState('');

    const onChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // honeypot: ربات‌ها این فیلد را پر می‌کنند
        if (form.website.trim()) {
            setDone(true);
            return;
        }

        if (!canSubmitForm(12000)) {
            setError(t.form.error);
            return;
        }

        const name = sanitizeText(form.name, 120);
        const phone = sanitizeText(form.phone, 20);
        const farmName = sanitizeText(form.farmName, 150);
        const city = sanitizeText(form.city, 80);
        const message = sanitizeText(form.message, 2000);
        const herdSize = sanitizeText(form.herdSize, 40);

        if (name.length < 2) {
            setError(t.form.error);
            return;
        }
        if (!isValidIranPhone(phone)) {
            setError(t.form.error);
            return;
        }

        setLoading(true);

        const payload = {
            name,
            phone,
            farmName,
            herdSize,
            city,
            message,
            timestamp: new Date().toISOString(),
            source: 'website-consultation',
        };

        let sheetOk = false;
        let supabaseOk = false;

        const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
        if (scriptUrl) {
            try {
                await fetch(scriptUrl, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });
                sheetOk = true;
            } catch (err) {
                console.error('Google Sheet error', err);
            }
        }

        try {
            const subject = `Consultation | ${farmName || name}`;
            const messageBody = [
                `Name: ${name}`,
                `Phone: ${phone}`,
                `Farm: ${farmName}`,
                `Herd: ${herdSize}`,
                `City: ${city}`,
                message ? `Message: ${message}` : '',
            ]
                .filter(Boolean)
                .join('\n');

            const { error: sbError } = await supabase.from('messages').insert([
                {
                    name,
                    email: phone,
                    subject,
                    message: messageBody,
                    status: 'unread',
                },
            ]);
            if (!sbError) supabaseOk = true;
        } catch (err) {
            console.error('Supabase error', err);
        }

        setLoading(false);

        if (supabaseOk || sheetOk) {
            setDone(true);
            setForm(initial);
            setTimeout(() => setDone(false), 6000);
        } else {
            setError(t.form.error);
        }
    };

    if (done) {
        return (
            <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-8 text-center animate-scale-in">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-xl font-black text-brand-dark mb-2">{t.form.successTitle}</h3>
                <p className="text-brand-muted text-sm font-medium">{t.form.successDesc}</p>
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className={compact ? 'space-y-4' : 'space-y-5'} autoComplete="on">
            {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm font-bold border border-red-100">
                    {error}
                </div>
            )}

            {/* Honeypot — مخفی از کاربر، قابل‌دیدن برای ربات */}
            <div className="absolute -left-[9999px] opacity-0 h-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={onChange}
                />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-bold text-brand-dark mb-1.5">{t.form.name}</label>
                    <input
                        required
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        maxLength={120}
                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-brand-dark mb-1.5">{t.form.phone}</label>
                    <input
                        required
                        name="phone"
                        value={form.phone}
                        onChange={onChange}
                        type="tel"
                        dir="ltr"
                        maxLength={20}
                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium text-left"
                        placeholder="0912..."
                    />
                </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-bold text-brand-dark mb-1.5">{t.form.farmName}</label>
                    <input
                        name="farmName"
                        value={form.farmName}
                        onChange={onChange}
                        maxLength={150}
                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-brand-dark mb-1.5">{t.form.herdSize}</label>
                    <select
                        name="herdSize"
                        value={form.herdSize}
                        onChange={onChange}
                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium"
                    >
                        <option value="">{t.form.herdPlaceholder}</option>
                        <option value={t.form.herd1}>{t.form.herd1}</option>
                        <option value={t.form.herd2}>{t.form.herd2}</option>
                        <option value={t.form.herd3}>{t.form.herd3}</option>
                        <option value={t.form.herd4}>{t.form.herd4}</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-xs font-bold text-brand-dark mb-1.5">{t.form.city}</label>
                <input
                    name="city"
                    value={form.city}
                    onChange={onChange}
                    maxLength={80}
                    className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium"
                />
            </div>

            <div>
                <label className="block text-xs font-bold text-brand-dark mb-1.5">{t.form.message}</label>
                <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={3}
                    maxLength={2000}
                    className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium resize-none"
                    placeholder={t.form.messagePlaceholder}
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full btn-shimmer text-brand-dark py-4 rounded-2xl font-black text-sm hover:opacity-95 transition shadow-lg disabled:opacity-60"
            >
                {loading ? t.form.submitting : t.form.submit}
            </button>

            <p className="text-[11px] text-brand-muted text-center font-medium">{t.form.privacy}</p>
        </form>
    );
}
