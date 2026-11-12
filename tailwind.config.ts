import type { Config } from 'tailwindcss';

/**
 * اگر پروژه هنوز روی Tailwind v3 است از این کانفیگ استفاده می‌شود.
 * برای Tailwind v4 معمولاً لازم نیست و theme در CSS با @theme تعریف می‌شود.
 */
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#003333',
          cyan: '#009999',
          gold: '#FFCC66',
          cream: '#F7E8CB',
          soft: '#E8F5F5',
          muted: '#4A6B6B',
        },
      },
      fontFamily: {
        sans: ['var(--font-vazir)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
