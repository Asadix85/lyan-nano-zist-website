import { logoSVG, type LogoTone, type LogoVariant } from '@/lib/logo';

export default function Logo({ className = 'w-40', variant = 'fa', tone = 'dark' }: { className?: string; variant?: LogoVariant; tone?: LogoTone }) {
    return (
        <span
            className={`block ${className}`}
            dangerouslySetInnerHTML={{ __html: logoSVG({ variant, tone, className: 'w-full h-auto block' }) }}
        />
    );
}