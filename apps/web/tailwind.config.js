/** @type {import('tailwindcss').Config} */
const MONO = ['ui-monospace', '"SFMono-Regular"', '"JetBrains Mono"', 'Menlo', 'Consolas', '"Liberation Mono"', 'monospace'];

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: MONO,
        mono: MONO,
      },
      colors: {
        night: '#0A0C10',
        panel: { DEFAULT: '#11151C', soft: '#161C26', deep: '#07090D' },
        ink: { DEFAULT: '#EDF1F5', soft: '#9AA5B4', pale: '#C6CEDA' },
        fog: '#0A0C10',
        rule: '#1E2530',
        line: '#2B3543',
        ultra: { DEFAULT: '#8BFF5A', light: '#B6FF98', deep: '#6FE043' },
        marigold: '#8BFF5A',
        alert: '#FF9B8A',
      },
      borderRadius: {
        DEFAULT: '10px',
        sm: '8px',
        md: '10px',
        lg: '12px',
        xl: '16px',
      },
    },
  },
  plugins: [],
};
