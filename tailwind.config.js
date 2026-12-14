/** Design tokens from the Phase 3 design (ink, orange accent, greys). */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16181D',
        brand: '#F26A1B',
        'brand-text': '#C2510C',
        mist: '#F2F3F5',
        line: '#E2E4E8',
        grey: '#6B7280',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
