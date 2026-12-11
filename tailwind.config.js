/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#0b0f14',
        panel: '#11161d',
        line: '#1f2731',
        accent: '#34d399',
        accent2: '#22d3ee',
      },
    },
  },
  plugins: [],
}
