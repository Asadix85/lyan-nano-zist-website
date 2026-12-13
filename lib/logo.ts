export type LogoTone = 'dark' | 'light' | 'gold' | 'cyan';
export type LogoVariant = 'mark' | 'fa' | 'faFull' | 'en' | 'horizontal';

export type LogoParams = {
    variant?: LogoVariant;
    tone?: LogoTone;
    rx?: number;
    ring?: number;
    wave?: number;
    size?: number;
    bg?: string | null;
    className?: string;
};

const TONES: Record<LogoTone, [string, string]> = {
    dark: ['#003333', '#FFFFFF'],
    light: ['#FFFFFF', '#003333'],
    gold: ['#FFCC66', '#003333'],
    cyan: ['#009999', '#FFFFFF'],
};

const FONT = "Vazirmatn, 'Segoe UI', sans-serif";

function mark(p: Required<Pick<LogoParams, 'rx' | 'ring' | 'wave'>>, bg: string, fg: string) {
    const inset = 13.5;
    const innerRx = Math.max(6, p.rx - 10);
    return [
        `<rect x="2" y="2" width="116" height="116" rx="${p.rx}" fill="${bg}"/>`,
        `<rect x="${inset}" y="${inset}" width="${120 - inset * 2}" height="${120 - inset * 2}" rx="${innerRx}" fill="none" stroke="${fg}" stroke-width="${p.ring}"/>`,
        `<path fill-rule="evenodd" fill="${fg}" d="M48 31 H72 L78 37 V47 L60 65 L42 47 V37 Z M52.5 37.5 H67.5 L60 48 Z"/>`,
        `<path d="M30 59 L45 83 L60 67 L75 83 L90 59" fill="none" stroke="${fg}" stroke-width="${p.wave}" stroke-linecap="round" stroke-linejoin="round"/>`,
    ].join('');
}

export function logoSVG(params: LogoParams = {}): string {
    const variant = params.variant ?? 'mark';
    const tone = params.tone ?? 'dark';
    const p = { rx: params.rx ?? 27, ring: params.ring ?? 5.5, wave: params.wave ?? 9 };
    const [bg, fg] = TONES[tone];
    const m = mark(p, bg, fg);
    const cls = params.className ? ` class="${params.className}"` : '';
    const dim = params.size ? ` width="${params.size}" height="${params.size}"` : ' width="100%" height="100%"';
    const bgRect = (w: number, h: number) => (params.bg ? `<rect width="${w}" height="${h}" fill="${params.bg}"/>` : '');
    const fa = (x: number, y: number, size: number, text: string, weight = 800, ls = 0) =>
        `<text x="${x}" y="${y}" text-anchor="middle" font-family="${FONT}" font-weight="${weight}" font-size="${size}" letter-spacing="${ls}" fill="${fg === '#FFFFFF' ? '#003333' : fg}" direction="rtl">${text}</text>`;
    const en = (x: number, y: number, size: number, text: string, weight = 600, ls = 6, anchor = 'middle') =>
        `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${FONT}" font-weight="${weight}" font-size="${size}" letter-spacing="${ls}" fill="#003333">${text}</text>`;

    if (variant === 'mark') {
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"${dim}${cls} role="img" aria-label="لیان نانو زیست">${bgRect(120, 120)}${m}</svg>`;
    }
    if (variant === 'horizontal') {
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 140"${dim}${cls} role="img" aria-label="لیان نانو زیست">${bgRect(320, 140)}<g transform="translate(10,10)">${m}</g>${fa(232, 66, 42, 'لیان')}${en(232, 110, 28, 'LYAN', 600, 7)}</svg>`;
    }
    const second = variant === 'fa' ? en(100, 234, 30, 'LYAN', 600, 7) : variant === 'faFull' ? fa(100, 236, 27, 'نانوزیست', 700) : en(100, 232, 24, 'Nanozist', 600, 1);
    const first = variant === 'en' ? en(100, 192, 34, 'LYAN', 600, 9) : fa(100, 190, 46, 'لیان');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260"${dim}${cls} role="img" aria-label="لیان نانو زیست">${bgRect(200, 260)}<g transform="translate(40,8)">${m}</g>${first}${second}</svg>`;
}