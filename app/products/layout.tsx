import type { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'محصولات | PhageParvar',
    description: 'کیت تشخیص سریع آلودگی لبنی PhageParvar و خانواده محصولات فاژی لیان نانو زیست؛ پاسخ کمتر از ۶ ساعت، اختصاصیت ۹۸٪.',
    alternates: { canonical: '/products' },
};
export default function ProductsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}