import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Soft blue primary
          DEFAULT: '#2b73b3',
          light: '#5aade8',
          dark: '#1b3d5e',
          mint: {
            DEFAULT: '#34b3a0',
            // Darker mint for small text on light backgrounds (AA contrast)
            deep: '#177a6b',
          },
        },
        // Dark-mode surfaces: deep blue-gray, never pure black
        ink: {
          950: '#0b1624',
          900: '#101f33',
          800: '#17293f',
          700: '#22384f',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-inter)',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Noto Sans',
          'Noto Sans Arabic',
          'Noto Kufi Arabic',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        // Fluid type scale
        'fluid-hero': [
          'clamp(2.5rem, 4.5vw + 1.25rem, 4.25rem)',
          { lineHeight: '1.06', letterSpacing: '-0.035em', fontWeight: '800' },
        ],
        'fluid-h2': [
          'clamp(1.65rem, 2vw + 1rem, 2.35rem)',
          { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' },
        ],
        'fluid-lead': [
          'clamp(1.05rem, 0.6vw + 0.9rem, 1.25rem)',
          { lineHeight: '1.6' },
        ],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(27, 61, 94, 0.05), 0 8px 24px -8px rgba(27, 61, 94, 0.12)',
        lift: '0 2px 4px rgba(27, 61, 94, 0.06), 0 16px 40px -12px rgba(27, 61, 94, 0.22)',
        cta: '0 8px 24px -6px rgba(43, 115, 179, 0.45)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
