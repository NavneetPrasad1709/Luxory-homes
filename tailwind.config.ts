import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', lg: '2rem' },
      screens: { '2xl': '1480px' },
    },
    extend: {
      colors: {
        // Light, bold, architecture-studio system — warm paper + near-black ink,
        // a single restrained pine accent.
        paper: '#F2EFE7', // main background (warm off-white)
        'paper-2': '#E9E5DA', // alternating sections
        'paper-3': '#DED9CB', // deeper panel
        ink: '#15130E', // near-black text / dark sections
        'ink-soft': '#3A362E', // secondary text
        muted: '#7A7468', // meta / captions
        line: '#15130E1f', // hairline (12%)
        'line-soft': '#15130E12',
        pine: '#1F4D38', // restrained brand accent
        'pine-2': '#2C6B4E',
        sand: '#C9B89A', // warm secondary accent
      },
      fontFamily: {
        display: ['var(--font-phudu)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-urbanist)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['var(--font-caveat)', 'ui-serif', 'cursive'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter2: '-0.03em',
        wide2: '0.16em',
        widest3: '0.26em',
      },
      borderRadius: { pill: '999px', card: '14px', panel: '20px', xl2: '28px' },
      maxWidth: { content: '1480px', prose2: '40ch' },
      boxShadow: {
        card: '0 1px 2px rgba(21,19,14,0.04), 0 30px 60px -34px rgba(21,19,14,0.42)',
        lift: '0 2px 4px rgba(21,19,14,0.05), 0 50px 90px -40px rgba(21,19,14,0.5)',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        kenburns: { '0%': { transform: 'scale(1.05)' }, '100%': { transform: 'scale(1.16)' } },
        scrollcue: {
          '0%': { transform: 'translateY(-50%)', opacity: '0' },
          '40%': { opacity: '1' },
          '100%': { transform: 'translateY(220%)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-fast': 'marquee 22s linear infinite',
        kenburns: 'kenburns 16s ease-out forwards',
        scrollcue: 'scrollcue 2.2s ease-in-out infinite',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
