/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Placeholder palette — swap these for your own brand colors.
        lava: '#D31914',
        redberry: '#A30002',
        eeru: '#FFFFC9',
        aliengreen:'#5FCA00',
        sallegreen:'#036C17'
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
    },
  },
  plugins: [],
};
