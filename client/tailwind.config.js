/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#172554',
          dark: '#0F172A',
          light: '#243B70',
          soft: '#EEF2FF',
        },
        coral: {
          DEFAULT: '#F4775B',
          hover: '#E76549',
          soft: '#FFF0EB',
        },
        ivory: '#FFF8F0',
        cream: '#F8F3EA',
        sand: '#F1E9DF',
        warmborder: '#E7E2DA',
        ink: {
          DEFAULT: '#1E293B',
          secondary: '#64748B',
          muted: '#94A3B8',
        },
        amberbrand: {
          DEFAULT: '#E9B44C',
          soft: '#FFF6DD',
        },
        success: {
          DEFAULT: '#16866A',
          bg: '#E8F5EF',
        },
        warning: {
          DEFAULT: '#C88725',
          bg: '#FFF5DF',
        },
        danger: {
          DEFAULT: '#D94F4F',
          bg: '#FFF0F0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
