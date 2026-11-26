/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gf-bg': '#08090D',
        'gf-surface': '#12141B',
        'gf-surface-elevated': '#191C26',
        'gf-surface-highlight': '#222736',
        'gf-purple': '#9B5CFF',
        'gf-blue': '#43C6FF',
        'gf-border': 'rgba(255, 255, 255, 0.08)',
        'gf-border-hover': 'rgba(155, 92, 255, 0.4)',
        'gf-text-main': '#FFFFFF',
        'gf-text-muted': '#94A3B8',
        'gf-text-dim': '#64748B',
      },
      fontFamily: {
        display: ['Chakra Petch', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-purple': '0 0 25px rgba(155, 92, 255, 0.35)',
        'glow-blue': '0 0 25px rgba(67, 198, 255, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
