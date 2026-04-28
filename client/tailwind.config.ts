/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Real Madrid Brand
        'rm-gold': {
          DEFAULT: '#FEBE10',
          50: '#FFF9E6',
          100: '#FFF3CC',
          200: '#FFE799',
          300: '#FFDB66',
          400: '#FFCF33',
          500: '#FEBE10',
          600: '#CC9800',
          700: '#997200',
          800: '#664C00',
          900: '#332600',
        },
        'rm-blue': {
          DEFAULT: '#00529B',
          50: '#E6F0FA',
          100: '#CCE0F5',
          200: '#99C2EB',
          300: '#66A3E0',
          400: '#3385D6',
          500: '#00529B',
          600: '#00437C',
          700: '#00325D',
          800: '#00213E',
          900: '#00111F',
        },
        'rm-red': {
          DEFAULT: '#C8102E',
          50: '#FCE8EB',
          100: '#F9D0D7',
          200: '#F3A2AF',
          300: '#ED7387',
          400: '#E7455F',
          500: '#C8102E',
          600: '#A00D25',
          700: '#780A1C',
          800: '#500612',
          900: '#280309',
        },
        // Dark theme surfaces
        'dark': {
          50: '#1a1f2e',
          100: '#151929',
          200: '#111624',
          300: '#0d121e',
          400: '#090e18',
          500: '#070b14',
          DEFAULT: '#0A0E1A',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'rm-gradient': 'linear-gradient(135deg, #00529B 0%, #0A0E1A 50%, #C8102E 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FEBE10 0%, #CC9800 100%)',
        'hero-gradient': 'linear-gradient(180deg, rgba(10,14,26,0) 0%, rgba(10,14,26,0.8) 60%, #0A0E1A 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 30px rgba(254,190,16,0.3)',
        'blue-glow': '0 0 30px rgba(0,82,155,0.4)',
        'red-glow': '0 0 30px rgba(200,16,46,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 20px 60px rgba(0,82,155,0.25)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.3s ease forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(254,190,16,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(254,190,16,0.5)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
