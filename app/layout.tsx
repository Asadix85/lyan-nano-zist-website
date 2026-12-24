import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { I18nProvider } from './components/I18nProvider';

const vazir = Vazirmatn({
    subsets: ['arabic', 'latin'],
    weight: ['300', '400', '500', '700', '800', '900'],
    variable: '--font-vazir',
    display: 'swap',
});

const siteName = 'لیان نانو زیست';
const siteDescription =
    'لیان نانو زیست، شرکت دانش‌بنیان فعال در زیست‌فناوری باکتریوفاژ و توسعه کیت‌های تشخیصی برای ایمنی صنایع غذایی، لبنی و سلامت دام.';

export const metadata: Metadata = {
    metadataBase: new URL('https://lyannanozist.com'),
    applicationName: siteName,
    title: {
        default: 'لیان نانو زیست | کیت‌های تشخیصی باکتریوفاژ و زیست‌فناوری',
        template: '%s | لیان نانو زیست',
    },
    description: siteDescription,
    category: 'Biotechnology',
    keywords: [
        'لیان نانو زیست', 'کیت تشخیص باکتریوفاژ', 'کیت تشخیص آلودگی شیر',
        'تشخیص آلودگی لبنی', 'ایمنی صنایع غذایی', 'پایش میکروبی محیط',
        'زیست فناوری', 'باکتریوفاژ', 'PhageParvar', 'PhageTrack', 'PhageGuard',
        'bacteriophage diagnostics', 'food safety testing',
    ],
    authors: [{ name: 'Lyan Nano Zist' }],
    creator: 'Lyan Nano Zist',
    publisher: 'Lyan Nano Zist',
    alternates: { canonical: '/' },
    icons: {
        icon: '/logo.final-1.png',
        shortcut: '/logo.final-1.png',
        apple: '/logo.final-1.png',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'fa_IR',
        url: '/',
        siteName,
        title: 'لیان نانو زیست | کیت‌های تشخیصی باکتریوفاژ و زیست‌فناوری',
        description: siteDescription,
        images: [{
            url: '/logo.final-1.png',
            width: 512,
            height: 512,
            alt: 'نشان تجاری لیان نانو زیست',
        }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'لیان نانو زیست | زیست‌فناوری باکتریوفاژ',
        description: siteDescription,
        images: ['/logo.final-1.png'],
    },
};

const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'لیان نانو زیست',
    alternateName: 'Lyan Nano Zist',
    url: 'https://lyannanozist.com',
    logo: 'https://lyannanozist.com/logo.final-1.png',
    email: 'info@lyannanozist.com',
    telephone: '+983133934567',
    description: siteDescription,
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plus Code PG98+7G3',
        addressLocality: 'شهرک علمی تحقیقات',
        addressRegion: 'استان اصفهان',
        addressCountry: 'IR',
    },
    contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+983133934567',
        email: 'info@lyannanozist.com',
        contactType: 'customer support',
        availableLanguage: ['Persian', 'English'],
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fa" dir="rtl" className={vazir.variable}>
        <body className="font-sans bg-brand-cream text-brand-deep antialiased">
        <I18nProvider>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
            />
            <div className="grain-overlay" aria-hidden />
            <Header />
            <main id="main">{children}</main>
            <Footer />
        </I18nProvider>
        </body>
        </html>
    );
}