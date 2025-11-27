/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ELIDZ STP Brand Colors - Primary Palette (Vibrant & Clean)
        elidz: {
          orange: '#FF6B00', // Vibrant Orange
          'orange-light': '#FF9E4D', // Soft Orange
          'orange-dark': '#CC5500', // Deep Orange
          teal: '#0D9488', // Rich Teal
          'teal-light': '#2DD4BF', // Bright Teal
          'teal-dark': '#0F766E', // Deep Teal
          blue: '#0EA5E9', // Sky Blue
        },
        // Accent Colors - Dreamy & Ethereal
        accent: {
          violet: '#8B5CF6', // Primary Violet
          'violet-light': '#DDD6FE', // Pale Violet (Dreamy)
          'violet-dark': '#7C3AED', // Deep Violet
          peach: '#FFEDD5', // Soft Peach
          cream: '#FAFAF9', // Warm White
          sky: '#E0F2FE', // Soft Sky
        },
        // Neutral Palette - Clean & Minimal (Light Mode Focus)
        surface: {
          50: '#FFFFFF', // Pure White
          100: '#FAFAFA', // Off White
          200: '#F4F4F5', // Light Gray
          300: '#E4E4E7', // Border Gray
          400: '#D4D4D8', // Subtle Text
          500: '#A1A1AA', // Muted Text
          600: '#71717A', // Dim Text
          700: '#52525B', // Strong Muted
          800: '#27272A', // Dark Text
          900: '#18181B', // Darker Text
          950: '#09090B', // Black
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '800' }],
        'display-lg': ['3.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        'display-sm': ['2rem', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '600' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'dreamy': '0 20px 40px -10px rgba(139, 92, 246, 0.15)', // Soft Violet Shadow
        'dreamy-orange': '0 20px 40px -10px rgba(255, 107, 0, 0.15)', // Soft Orange Shadow
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)', // Glass Shadow
        'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.08)', // Softer Premium Shadow
        'inner-light': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.6)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'dreamy-gradient': 'linear-gradient(135deg, #FFFFFF 0%, #F3E8FF 50%, #FFF7ED 100%)', // White -> Soft Violet -> Soft Orange
        'hero-glow': 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.1), transparent 70%)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, transparent 50%, rgba(255,255,255,0.4) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'gradient-x': 'gradient-x 15s ease infinite',
        'gradient-y': 'gradient-y 15s ease infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-down': 'slide-down 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(242, 140, 40, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(242, 140, 40, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'gradient-y': {
          '0%, 100%': { backgroundPosition: '50% 0%' },
          '50%': { backgroundPosition: '50% 100%' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
