/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0E1116',
        panel: '#141920',
        panel2: '#1A2029',
        line: '#252C37',
        ink: '#F2F4F7',
        mute: '#8A94A6',
        blue: { DEFAULT: '#3B82F6', soft: '#93C5FD', deep: '#1D4ED8' },
        live: '#4ADE80',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
