/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette « L'Architecte » : violet profond, bleu électrique, or
        ink: {
          DEFAULT: '#0E0719', // fond
          100: '#150B26',
          200: '#1D1033',
        },
        violet: {
          DEFAULT: '#2B104D',
          light: '#3D1C69',
          line: '#3A2459',
        },
        blue: {
          DEFAULT: '#1677FF',
          light: '#5C9DFF',
        },
        gold: {
          DEFAULT: '#D4A52C',
          light: '#E8C468',
        },
        paper: {
          DEFAULT: '#EFEAF6', // texte principal
          muted: '#A99FBD',
          faint: '#6E6386',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '78rem',
      },
    },
  },
  plugins: [],
};
