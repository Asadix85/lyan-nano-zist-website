export default function LogoMark({ className = 'w-12 h-12', variant = 'dark' }: { className?: string; variant?: 'dark' | 'light' | 'gold' | 'cyan' }) {
    const color = { dark: '#009999', light: '#f7e8cb', gold: '#ffcc66', cyan: '#17e3d4' }[variant];
    return (
        <span role="img" aria-label="نشان رسمی لیان نانو زیست" className={`block shrink-0 ${className}`}
            style={{ backgroundColor: color, WebkitMaskImage: "url('/logo.final-1.png')", maskImage: "url('/logo.final-1.png')",
                WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center',
                WebkitMaskSize: 'contain', maskSize: 'contain' }} />
    );
}
