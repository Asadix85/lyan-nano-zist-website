import type { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'درباره ما',
    description: 'لیان نانو زیست؛ شرکت دانش‌بنیان اصفهان در حوزه زیست‌فناوری باکتریوفاژ، ایمنی غذایی و سلامت دام.',
    alternates: { canonical: '/about' },
};
export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}