/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', '"Segoe UI"', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['"Instrument Serif"', '"Instrument Serif Fallback"', 'Georgia', 'serif'],
      },
      colors: {
        ultra: { DEFAULT: '#2338E0', light: '#A3AEF8', deep: '#1A2AB0' },
        ink: { DEFAULT: '#0D1230', soft: '#4A5170', pale: '#A9B0D0' },
        night: { DEFAULT: '#07080F', panel: '#0F1120' },
        fog: '#EEF0F6',
        paper: '#F7F8FC',
        rule: '#CBD0E2',
        marigold: '#FFC21A',
      },
      borderRadius: {
        DEFAULT: '4px',
        card: '10px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,18,48,0.05), 0 12px 32px -14px rgba(13,18,48,0.22)',
        window: '0 2px 4px rgba(13,18,48,0.05), 0 32px 72px -30px rgba(13,18,48,0.34)',
        panel: '0 44px 96px -28px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06)',
      },
    },
  },
  plugins: [],
};
