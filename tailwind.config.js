/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        panel: '#121212',
        panel2: '#1A1A1A',
        line: '#2A2A2A',
        ink: '#F5F5F5',
        mute: '#8F8F8F',
        blue: { DEFAULT: '#FFFFFF', soft: '#A8A8A8', deep: '#D4D4D4' },
        live: '#FFFFFF',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
