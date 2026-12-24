import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'خدمات',
    description: 'خدمات تخصصی لیان نانو زیست در حوزه کیت‌های تشخیصی باکتریوفاژ، ایمنی غذایی و سلامت دام.',
    alternates: { canonical: '/services' },
};

export default function ServicesLayout({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
