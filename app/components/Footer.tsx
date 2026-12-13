'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from './I18nProvider';

export default function Footer() {
    const { t } = useI18n();
    // سال ثابت برای جلوگیری از خطای prerender در Client Component
    const currentYear = 2026;

    return (
        <footer className="bg-brand-dark text-brand-cream">
            <div className="container mx-auto px-6 py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    <div className="lg:col-span-1 space-y-4">
                        <div className="flex items-center gap-3">
                            <Image
                                src="/logo.final-1.png"
                                alt={t.brand.tagline}
                                width={72}
                                height={72}
                                className="w-16 h-16 object-contain"
                                sizes="64px"
                            />
                            <div>
                                <div className="text-xl font-black text-white leading-none">{t.brand.tagline}</div>
                                <div className="text-[10px] text-brand-cyan font-bold tracking-wider mt-0.5">LYAN NANO ZIST</div>
                            </div>
                        </div>
                        <p className="text-sm text-brand-cream/60 leading-relaxed font-medium max-w-xs">
                            {t.footer.aboutText}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-brand-gold mb-5 tracking-wide">{t.footer.quickLinks}</h3>
                        <ul className="space-y-3 text-sm font-medium text-brand-cream/65">
                            <li><Link href="/about" className="hover:text-brand-cyan transition">{t.nav.about}</Link></li>
                            <li><Link href="/products" className="hover:text-brand-cyan transition">{t.nav.products}</Link></li>
                            <li><Link href="/services" className="hover:text-brand-cyan transition">{t.nav.services}</Link></li>
                            <li><Link href="/blog" className="hover:text-brand-cyan transition">{t.nav.blog}</Link></li>
                            <li><Link href="/contact" className="hover:text-brand-cyan transition">{t.nav.contact}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-brand-gold mb-5 tracking-wide">{t.footer.technology}</h3>
                        <ul className="space-y-3 text-sm font-medium text-brand-cream/65">
                            <li><Link href="/about" className="hover:text-brand-cyan transition">{t.footer.phageWhat}</Link></li>
                            <li><Link href="/products" className="hover:text-brand-cyan transition">{t.footer.diagnosticKits}</Link></li>
                            <li><Link href="/services" className="hover:text-brand-cyan transition">{t.footer.foodSafety}</Link></li>
                            <li><Link href="/services" className="hover:text-brand-cyan transition">{t.footer.animalHealth}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-brand-gold mb-5 tracking-wide">{t.footer.contactInfo}</h3>
                        <ul className="space-y-4 text-sm font-medium text-brand-cream/65">
                            <li className="flex items-start gap-3">
                                <span className="text-brand-cyan mt-0.5">📍</span>
                                <span>{t.footer.address}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-brand-cyan mt-0.5">📞</span>
                                <span dir="ltr">+98 31 1234 5678</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-brand-cyan mt-0.5">✉️</span>
                                <span dir="ltr">info@lyannanozist.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-cream/45 font-medium">
                    <p>© {currentYear} {t.footer.rights}</p>
                    <p className="flex items-center gap-1.5">
                        {t.footer.madeWith}
                        <span className="text-brand-gold">♥</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
