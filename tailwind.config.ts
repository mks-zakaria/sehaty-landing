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
          dark: '#1b3d5e',
          mint: '#2fae9b',
        },
      },
    },
  },
  plugins: [],
};

export default config;
