/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      keyframes: {
        simpleSlide: {
          '0%, 24%': { transform: 'translateY(0)' },
          '50%, 100%': { transform: 'translateY(-3rem)' },
        }
      },
      animation: {
        'simple-slide': 'simpleSlide 4s ease-in-out infinite'
      }
    }
  },
  plugins: [],
};
