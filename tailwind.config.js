/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 50: '#eef1f7', 100: '#d7deec', 200: '#aebcd8', 400: '#4f6799', 600: '#22345f', 700: '#1a2a4f', 800: '#14213d', 900: '#0d172c' },
        accent: { 50: '#ecfaf2', 100: '#d1f2e0', 500: '#22a565', 600: '#1a8a53', 700: '#156e43' }
      }
    }
  },
  plugins: []
};
