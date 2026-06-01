/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        acid: '#99FF00',
        'acid-dim': '#7ACC00',
        'acid-glow': '#BBFF55',
        dark: '#0D0D0D',
        'dark-2': '#141414',
        'dark-3': '#1A1A1A',
        'dark-4': '#222222',
        'dark-5': '#2A2A2A',
        'gray-muted': '#666666',
        'gray-mid': '#999999',
        'gray-light': '#CCCCCC',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        display: ['"Syne"', 'sans-serif'],
      },
      boxShadow: {
        'acid': '0 0 20px rgba(153,255,0,0.15)',
        'acid-lg': '0 0 40px rgba(153,255,0,0.2)',
        'acid-sm': '0 0 8px rgba(153,255,0,0.12)',
      },
    },
  },
  plugins: [],
}
