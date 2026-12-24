import type { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'تماس با ما',
    description: 'تماس با لیان نانو زیست؛ مشاوره، همکاری پژوهشی و پشتیبانی محصولات. پاسخ در کمتر از یک روز کاری.',
    alternates: { canonical: '/contact' },
};
export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}