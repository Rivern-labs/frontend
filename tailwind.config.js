/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light mode
        canvas: '#FDFDFD',
        sidebar: '#FAF9F6',
        card: '#F7F6F3',
        ink: '#1A1A1A',
        muted: '#6B6B6B',
        faint: '#9A9A9A',
        hair: '#EBEBEB',
        // Dark mode surfaces
        'canvas-d': '#121212',
        'sidebar-d': '#171717',
        'card-d': '#222222',
        'ink-d': '#E5E5E5',
        'muted-d': '#9A9A9A',
        'hair-d': '#2D2D2D',
        // Marketing site — warm editorial / legal palette
        bone: '#FAF8F3',        // light page canvas
        paper: '#F2EEE5',       // warm cream section
        paper2: '#E8E2D5',      // deeper cream
        obsidian: '#14120F',    // warm near-black (dark sections)
        obsidian2: '#1D1A15',   // raised dark surface
        parchment: '#EFE9DC',   // text on dark
        // Accent — teal (Perplexity-style highlight). Theme-adaptive via CSS
        // vars (see index.css): deep teal on light surfaces, bright teal on
        // dark. One `claret*` token set updates the whole app + marketing.
        claret: 'rgb(var(--accent) / <alpha-value>)',
        'claret-hi': 'rgb(var(--accent-hi) / <alpha-value>)',
        'claret-soft': '#7FD4DE', // fixed light teal for always-dark surfaces
        sand: '#8A8272',        // muted warm gray
        'sand-d': '#7C7566',
      },
      fontFamily: {
        sans: [
          '"Inter"', 'system-ui', '-apple-system', '"Segoe UI"',
          'Roboto', 'Helvetica', 'Arial', 'sans-serif',
        ],
        serif: [
          '"Newsreader"', '"Georgia"', '"Times New Roman"', 'Cambria', 'serif',
        ],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        pop: '0 12px 40px -8px rgba(0,0,0,0.18), 0 2px 8px -2px rgba(0,0,0,0.08)',
        'pop-d': '0 12px 40px -8px rgba(0,0,0,0.6), 0 2px 8px -2px rgba(0,0,0,0.4)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(6px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'reveal': {
          '0%': { opacity: '0', transform: 'translateY(24px)', filter: 'blur(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ticker-up': {
          '0%,18%': { transform: 'translateY(0)' },
          '25%,43%': { transform: 'translateY(-100%)' },
          '50%,68%': { transform: 'translateY(-200%)' },
          '75%,93%': { transform: 'translateY(-300%)' },
          '100%': { transform: 'translateY(-400%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out both',
        'pop-in': 'pop-in 0.18s ease-out both',
        'spin-slow': 'spin 1.4s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'reveal': 'reveal 0.8s cubic-bezier(0.16,1,0.3,1) both',
        marquee: 'marquee 38s linear infinite',
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
      maxWidth: {
        prose2: '68ch',
      },
    },
  },
  plugins: [],
}
