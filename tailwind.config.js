/** @type {import('tailwindcss').Config} */
// Colours read the channels in src/index.css, so a dark panel (.on-dark) can flip them for everything inside it.
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './scripts/**/*.mjs'],
  theme: {
    // Six sizes on the whole site: 14, 16, 20, 28, 40, 56 (see DESIGN.md). The names only map onto them.
    fontSize: {
      xs: ['14px', '1.45'],
      sm: ['14px', '1.45'],
      base: ['16px', '1.6'],
      lg: ['20px', '1.45'],
      xl: ['20px', '1.45'],
      '2xl': ['28px', '1.2'],
      '3xl': ['28px', '1.2'],
      '4xl': ['40px', '1.1'],
      '5xl': ['56px', '1'],
    },
    extend: {
      fontFamily: {
        sans: ['General Sans', 'system-ui', 'sans-serif'],
        display: ['Bricolage Grotesque', 'General Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'Consolas', 'monospace'],
      },
      colors: {
        bg: c('bg'),
        surface: c('surface'),
        edge: c('edge'),
        ink: { DEFAULT: c('ink'), muted: c('muted') },
        accent: c('accent'), // links, buttons, focus
        night: '#14110F', // card borders and the dark panels
        sage: '#3DDC97', // pass
        clay: '#FF6B3D', // fail
      },
    },
  },
  plugins: [],
};
