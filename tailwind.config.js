import plugin from 'tailwindcss/plugin'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#070a0f',
        surface: '#0f1419',
        elevated: '#161b22',
        border: '#1f2632',
        fg: '#e6edf3',
        muted: '#8b949e',
        subtle: '#828b96',
        accent: '#34d399',
        'accent-bright': '#6ee7b7',
        hairline: '#cbd5e1',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: [
          '"Geist Variable"',
          'Geist',
          '"Inter Variable"',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [
    // Touch devices: used to enlarge tap targets without changing desktop.
    plugin(({ addVariant }) =>
      addVariant('pointer-coarse', '@media (pointer: coarse)'),
    ),
  ],
}
