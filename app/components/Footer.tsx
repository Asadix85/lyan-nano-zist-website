'use client';
import Link from 'next/link';
import { useI18n } from './I18nProvider';
import LogoMark from './LogoMark';

export default function Footer() {
    const { t } = useI18n();
    const currentYear = 2026; // ثابت برای جلوگیری از خطای prerender
    return (
        <footer className="relative z-10 bg-brand-deep text-brand-cream" style={{ backgroundImage: 'radial-gradient(circle at 85% 10%, rgba(0,153,153,.16), transparent 45%)' }}>
            <div className="container mx-auto px-6 py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <LogoMark className="w-13 h-13 w-[52px] h-[52px]" />
                            <div>
                                <div className="text-lg font-black text-white leading-tight">{t.brand.name}</div>
                                <div className="text-[9px] text-brand-glow font-extrabold tracking-[0.2em] mt-0.5">LYAN NANO ZIST</div>
                            </div>
                        </div>
                        <p className="text-sm text-brand-cream/55 leading-relaxed font-medium max-w-xs">{t.footer.aboutText}</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-extrabold text-brand-gold mb-5 tracking-wide">{t.footer.quickLinks}</h3>
                        <ul className="space-y-3 text-sm font-medium text-brand-cream/65">
                            {[['/about', t.nav.about], ['/products', t.nav.products], ['/services', t.nav.services], ['/blog', t.nav.blog], ['/contact', t.nav.contact]].map(([href, label]) => (
                                <li key={href}><Link href={href} className="hover:text-brand-glow transition">{label}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-extrabold text-brand-gold mb-5 tracking-wide">{t.footer.technology}</h3>
                        <ul className="space-y-3 text-sm font-medium text-brand-cream/65">
                            <li><Link href="/about" className="hover:text-brand-glow transition">{t.footer.phageWhat}</Link></li>
                            <li><Link href="/products" className="hover:text-brand-glow transition">{t.footer.diagnosticKits}</Link></li>
                            <li><Link href="/services" className="hover:text-brand-glow transition">{t.footer.foodSafety}</Link></li>
                            <li><Link href="/services" className="hover:text-brand-glow transition">{t.footer.animalHealth}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-extrabold text-brand-gold mb-5 tracking-wide">{t.footer.contactInfo}</h3>
                        <ul className="space-y-4 text-sm font-medium text-brand-cream/65">
                            <li className="flex items-start gap-3">
                                <svg className="w-4 h-4 text-brand-glow mt-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                <span>
                  {t.footer.address}
                                    <br />
                  <a className="text-xs text-brand-glow font-extrabold border-b border-dashed border-brand-glow/40 hover:text-brand-gold transition" href="https://maps.app.goo.gl/dgkCr74Erc23UYnv8" target="_blank" rel="noopener">{t.footer.map}</a>
                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-4 h-4 text-brand-glow mt-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" /></svg>
                                <a href="tel:+983133934567" dir="ltr" className="hover:text-brand-glow transition">+98 31 3393 4567</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-4 h-4 text-brand-glow mt-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m2 7 10 7L22 7" /></svg>
                                <a href="mailto:info@lyannanozist.com" dir="ltr" className="hover:text-brand-glow transition">info@lyannanozist.com</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-cream/45 font-medium">
                    <p>© {currentYear} {t.footer.rights}</p>
                    <a href="https://github.com/Asadix85" target="_blank" rel="noopener noreferrer" className="font-extrabold tracking-wider text-brand-cream/55 hover:text-brand-glow transition-colors duration-200">ASADIX</a>
                </div>
            </div>
        </footer>
    );
}