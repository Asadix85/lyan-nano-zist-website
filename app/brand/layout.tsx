import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'استودیو لوگو و هویت بصری',
    description: 'معرفی هویت بصری لیان نانو زیست و ابزار تعاملی مشاهده و دریافت نسخه‌های مختلف نشان تجاری.',
    alternates: { canonical: '/brand' },
};

export default function BrandLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
