import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f1ff',
          100: '#ebe5ff',
          200: '#d8cfff',
          300: '#bca9ff',
          400: '#9c7bff',
          500: '#7c4dff',
          600: '#6832f5',
          700: '#5724d9',
          800: '#481eae',
          900: '#3d1c8a',
          950: '#231057',
        },
        ink: {
          DEFAULT: '#111111',
          muted: '#4b4b4b',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        card: '0 2px 10px rgba(0,0,0,0.05), 0 8px 30px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
