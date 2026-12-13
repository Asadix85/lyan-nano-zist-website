import { logoSVG, type LogoTone } from '@/lib/logo';

export default function LogoMark({ className = 'w-12 h-12', variant = 'dark' }: { className?: string; variant?: LogoTone }) {
    return (
        <span
            className={`block shrink-0 ${className}`}
            dangerouslySetInnerHTML={{ __html: logoSVG({ variant: 'mark', tone: variant, className: 'w-full h-full block' }) }}
        />
    );
}