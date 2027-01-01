export default function LogoMark({ className = 'w-12 h-12' }: { className?: string; variant?: 'dark' | 'light' | 'gold' | 'cyan' }) {
    return (
        <span className={`block shrink-0 overflow-hidden ${className}`}>
            <img
                src="/logo.final-1.png"
                alt="نشان رسمی لیان نانو زیست"
                width={337}
                height={337}
                loading="eager"
                decoding="async"
                className="block h-full w-full object-contain"
            />
        </span>
    );
}