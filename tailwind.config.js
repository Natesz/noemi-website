/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // zöldes-türkiz téma (a NYN logó és a Facebook-posztok színei)
        primary:        '#357A74',   // gombok – fehér szöveggel 5:1 kontraszt
        'primary-dark': '#2E5B53',
        'primary-soft': '#DDEFEC',
        'primary-light':'#62BAB3',   // a logó türkize – csak díszítésre
        accent:         '#DDEFEC',
        heading:        '#23403B',
        'text-main':    '#3F4F4C',
        secondary:      '#8FA29E',
        muted:          '#5F716D',
        line:           '#DCE8E5',
        'bg-soft':      '#F3F8F7',
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
