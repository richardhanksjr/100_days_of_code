/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F1EBE0',
          raised: '#F8F3EA',
          sunken: '#E6DFD2',
          deep: '#DDD5C6',
        },
        ink: {
          DEFAULT: '#1C1814',
          2: '#4A433A',
          3: '#7A7268',
          4: '#A39A8E',
        },
        rule: '#D4CBBA',
        bronze: {
          DEFAULT: '#8C5A32',
          bright: '#B8733D',
          soft: '#E8D5C0',
        },
        pine: {
          DEFAULT: '#2C4A3E',
          soft: '#D7E2D8',
        },
        clay: {
          DEFAULT: '#8F3D2C',
          soft: '#EBD4CD',
        },
        sky: {
          DEFAULT: '#3A5366',
          soft: '#D4DEE6',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Figtree"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        lift: '0 1px 0 rgba(28,24,20,0.04), 0 12px 32px -16px rgba(28,24,20,0.18)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.55)',
      },
      letterSpacing: {
        mark: '0.22em',
      },
    },
  },
  plugins: [],
}
