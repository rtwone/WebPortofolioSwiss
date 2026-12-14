/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ui: {
          paper: 'var(--paper)',
          sheet: 'var(--sheet)',
          ink: 'var(--ink)',
          soft: 'var(--soft)',
          rule: 'var(--rule)',
          spot: 'var(--spot)',
          'red-ink': 'var(--red-ink)',
          'green-ink': 'var(--green-ink)',
          'amber-ink': 'var(--amber-ink)',
          'blue-ink': 'var(--blue-ink)',
        },
        canvas: '#f7f5f0',
        surface: '#fcfbf9',
        ink: '#181818',
        slateWarm: '#3a3835',
        earthMuted: '#5c5852',
        bronze: '#8c7355',
        statusGreen: '#16a34a',
        hairline: '#d8d2c7',
        // Swiss Graphic Accent Palette
        swissRed: '#dc2626',
        swissCobalt: '#2563eb',
        swissAmber: '#d97706',
        swissEmerald: '#059669',
        swissViolet: '#7c3aed',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        calligraphic: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['var(--body)'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        editorial: '4px 4px 0px 0px #181818',
        editorialSubtle: '3px 3px 0px 0px #d8d2c7',
      },
    },
  },
  plugins: [],
};
