/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Koyu antrasit zemin
        ink: {
          DEFAULT: '#1a1a1a',
          900: '#121212',
          800: '#1a1a1a',
          700: '#242422',
          600: '#2f2e2b',
          500: '#3a3835',
        },
        // Krem
        cream: {
          DEFAULT: '#f5f1e8',
          50: '#faf8f2',
          100: '#f5f1e8',
          200: '#ece5d6',
          300: '#ddd3bd',
        },
        // Bakır / altın aksan
        copper: {
          DEFAULT: '#b08d57',
          light: '#c9a876',
          dark: '#8f6f3f',
          50: '#f3ecdf',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        title: '0.18em',
      },
      fontSize: {
        '10xl': '10rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'lux': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'slow-zoom': {
          '0%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'slow-zoom': 'slow-zoom 12s ease-out forwards',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
