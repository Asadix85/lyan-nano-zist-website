/**
 * نشان رسمی لیان نانو زیست — منطبق با logo.final.ai
 */
export default function LogoMark({
                                     className = 'w-12 h-12',
                                     variant = 'dark',
                                 }: {
    className?: string;
    variant?: 'dark' | 'light' | 'gold' | 'cyan';
}) {
    const bg =
        variant === 'dark'
            ? '#003333'
            : variant === 'light'
                ? '#FFFFFF'
                : variant === 'gold'
                    ? '#FFCC66'
                    : '#009999';

    const fg =
        variant === 'dark' || variant === 'cyan'
            ? '#FFFFFF'
            : '#003333';

    return (
        <svg
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="لیان نانو زیست"
            role="img"
        >
            {/* outer rounded square */}
            <rect x="4" y="4" width="112" height="112" rx="26" fill={bg} />

            {/* inner rounded frame */}
            <rect
                x="18"
                y="18"
                width="84"
                height="84"
                rx="16"
                stroke={fg}
                strokeWidth="6"
                fill="none"
            />

            {/* diamond / phage head — pointed hexagon */}
            <path
                d="M60 32
           L72 42
           L72 50
           L60 60
           L48 50
           L48 42
           Z"
                fill={fg}
            />

            {/* M-wave base */}
            <path
                d="M34 78
           C40 64 48 64 60 76
           C72 64 80 64 86 78
           L86 84
           C80 72 72 72 60 84
           C48 72 40 72 34 84
           Z"
                fill={fg}
            />
        </svg>
    );
}
