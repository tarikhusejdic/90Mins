import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark theme base
        dark: {
          950: '#0a0e27',
          900: '#0f1335',
          850: '#151d47',
          800: '#1a2555',
          700: '#252d6b',
          600: '#2a3880',
          500: '#364aa3',
        },
        // Accent colors
        neon: {
          green: '#00ff88',
          cyan: '#00d9ff',
          purple: '#b833ff',
          pink: '#ff1493',
        },
        // Status colors
        match: {
          live: '#ff4444',
          finished: '#4ade80',
          scheduled: '#94a3b8',
        },
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-live': 'pulse-live 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-live': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
