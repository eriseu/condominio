import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f6fbff',
          100: '#e5f3ff',
          500: '#1f8ef1',
          700: '#1668b3',
          900: '#0d355d',
        },
      },
    },
  },
  plugins: [],
};

export default config;
