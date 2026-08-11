import type { Config } from 'tailwindcss'

/**
 * Tailwind design tokens for the portfolio.
 *
 * Colors follow the matte-black / graphite / cyan accent identity.
 * Custom animations power the dashboard-like aesthetic (grid sweep,
 * orb drift, KPI counter pulse, gradient flow).
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core surface palette
        ink: {
          DEFAULT: '#05060A', // matte black background
          900: '#08090F',
          800: '#0C0E15',
          700: '#11141C',
          600: '#161A24'
        },
        graphite: {
          900: '#1A1E29',
          800: '#222735',
          700: '#2A3142',
          600: '#363D52',
          500: '#475066',
          400: '#5F6880',
          300: '#7C8499',
          200: '#A1A8BC',
          100: '#CACFDB'
        },
        // Accent (cyan/electric blue)
        accent: {
          DEFAULT: '#22D3EE',
          50: '#ECFEFF',
          100: '#CFFAFE',
          200: '#A5F3FC',
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
          700: '#0E7490',
          glow: 'rgba(34, 211, 238, 0.35)'
        },
        electric: {
          DEFAULT: '#3B82F6',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB'
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      fontSize: {
        // Editorial scale for executive headlines
        'display-xl': ['clamp(3rem, 7vw, 6rem)', { lineHeight: '1.02', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
        'display-md': ['clamp(1.75rem, 3.5vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }]
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at center, rgba(34,211,238,0.08), transparent 60%)',
        'accent-gradient':
          'linear-gradient(120deg, #22D3EE 0%, #3B82F6 50%, #8B5CF6 100%)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")"
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(34, 211, 238, 0.35)',
        'glow-lg': '0 0 80px -20px rgba(34, 211, 238, 0.45)',
        executive: '0 10px 40px -10px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
        inset: 'inset 0 1px 0 0 rgba(255,255,255,0.06)'
      },
      backdropBlur: {
        xs: '2px'
      },
      animation: {
        'gradient-x': 'gradient-x 12s ease infinite',
        'gradient-flow': 'gradient-flow 15s ease infinite',
        'orb-float': 'orb-float 18s ease-in-out infinite',
        'orb-float-slow': 'orb-float 28s ease-in-out infinite',
        'grid-sweep': 'grid-sweep 8s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
        'scan-line': 'scan-line 6s linear infinite',
        marquee: 'marquee 30s linear infinite'
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        'gradient-flow': {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '50%': { backgroundPosition: '100% 100%' }
        },
        'orb-float': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(40px,-30px,0) scale(1.08)' }
        },
        'grid-sweep': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' }
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      }
    }
  },
  plugins: []
}

export default config
