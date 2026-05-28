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
        primary: {
          DEFAULT: '#C65628',
          light: '#FFAC8B',
          50: '#FFF5F0',
        },
        navy: {
          50: '#E2EDFF',
          100: '#A3BDE8',
          400: '#637EAA',
          700: '#243859',
          800: '#1a2b47',
        },
        success: '#2B8B56',
        danger: '#D93737',
      },
    },
  },
  plugins: [],
};

export default config;
