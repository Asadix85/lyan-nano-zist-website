'use client';

import React, { useState } from 'react';

import Link from 'next/link';
import { useI18n } from '../components/I18nProvider';
import { canSubmitForm, isValidEmail, sanitizeText } from '@/lib/security';

export default function ContactPage() {
    const { t } = useI18n();
    const c = t.contact;
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!canSubmitForm(12000)) {
            alert(c.error);
            return;
        }

        const name = sanitizeText(formData.name, 120);
        const email = sanitizeText(formData.email, 254);
        const subject = sanitizeText(formData.subject, 200);
        const message = sanitizeText(formData.message, 3000);

        if (!isValidEmail(email) || name.length < 2) {
            alert(c.error);
            return;
        }

        setIsLoading(true);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, subject, message }),
            });
            const data = (await res.json().catch(() => ({}))) as { ok?: boolean };

            if (res.ok && data.ok) {
                setIsSubmitted(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setIsSubmitted(false), 5000);
            } else {
                alert(c.error);
            }
        } catch {
            alert(c.error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col overflow-hidden">
            <section className="relative bg-brand-dark bg-dark-scientific text-white py-20 lg:py-24">
                <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="inline-block text-brand-gold font-bold text-sm tracking-widest uppercase mb-4">
            {c.eyebrow}
          </span>
                    <h1 className="text-4xl md:text-5xl font-black mb-5">{c.title}</h1>
                    <p className="text-white/70 max-w-2xl mx-auto text-lg font-medium leading-relaxed">{c.intro}</p>
                </div>
            </section>

            <section className="bg-white py-16 lg:py-24">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 max-w-6xl mx-auto">
                        <div className="lg:col-span-3">
                            <div className="bg-brand-soft/40 rounded-3xl border border-brand-cyan/10 p-8 lg:p-10">
                                {isSubmitted ? (
                                    <div className="text-center py-10">
                                        <div className="text-4xl mb-4">✓</div>
                                        <p className="text-brand-dark font-bold text-lg">{c.success}</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-brand-dark mb-1.5">{c.name}</label>
                                                <input
                                                    required
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-brand-dark mb-1.5">{c.email}</label>
                                                <input
                                                    required
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    dir="ltr"
                                                    className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium text-left"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-brand-dark mb-1.5">{c.subject}</label>
                                            <input
                                                required
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-brand-dark mb-1.5">{c.message}</label>
                                            <textarea
                                                required
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                rows={5}
                                                className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-white focus:ring-2 focus:ring-brand-cyan outline-none text-sm font-medium resize-none"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full bg-brand-cyan text-white py-3.5 rounded-xl font-black text-sm hover:bg-brand-dark transition disabled:opacity-60"
                                        >
                                            {isLoading ? c.sending : c.send}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-2 space-y-5">
                            <div className="bg-white rounded-3xl border border-brand-dark/5 p-6 shadow-sm">
                                <h3 className="text-lg font-black text-brand-dark mb-4">{c.infoTitle}</h3>
                                <ul className="space-y-4 text-sm font-medium text-brand-muted">
                                    <li>
                                        <div className="text-xs text-brand-cyan font-bold mb-0.5">{c.addressLabel}</div>
                                        {c.address}
                                    </li>
                                    <li>
                                        <div className="text-xs text-brand-cyan font-bold mb-0.5">{c.phoneLabel}</div>
                                        <span dir="ltr">+98 31 1234 5678</span>
                                    </li>
                                    <li>
                                        <div className="text-xs text-brand-cyan font-bold mb-0.5">{c.emailLabel}</div>
                                        <span dir="ltr">info@lyannanozist.com</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-brand-dark rounded-3xl p-6 text-white">
                                <h3 className="text-lg font-bold text-brand-gold mb-3">{t.nav.consult}</h3>
                                <Link
                                    href="/#consultation"
                                    className="inline-flex items-center gap-2 text-brand-cyan font-bold text-sm hover:text-brand-gold transition"
                                >
                                    {t.nav.consult}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
