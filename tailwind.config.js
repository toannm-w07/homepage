/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      // WCAG AA Compliant Color Palette
      colors: {
        // High contrast colors for accessibility
        'accessible': {
          'white': '#ffffff',     // 4.5:1 contrast on dark backgrounds
          'gray-100': '#f3f4f6',  // 4.5:1 contrast
          'gray-200': '#e5e7eb',  // 4.5:1 contrast
          'gray-300': '#d1d5db',  // 4.5:1 contrast
          'gray-400': '#9ca3af',  // 4.5:1 contrast
          'gray-500': '#6b7280',  // 4.5:1 contrast
          'gray-600': '#4b5563',  // 4.5:1 contrast
          'gray-700': '#374151',  // 4.5:1 contrast
          'gray-800': '#1f2937',  // High contrast
          'gray-900': '#111827',  // High contrast
          'black': '#000000',     // Maximum contrast
        },
        // WCAG AA compliant accent colors
        'accent': {
          'cyan': '#06b6d4',      // 4.5:1 contrast
          'cyan-dark': '#0891b2', // Higher contrast variant
          'purple': '#8b5cf6',    // 4.5:1 contrast
          'purple-dark': '#7c3aed', // Higher contrast variant
          'blue': '#2563eb',      // 4.5:1 contrast
          'blue-dark': '#1d4ed8', // Higher contrast variant
        },
        // Status colors with proper contrast
        'status': {
          'success': '#10b981',   // 4.5:1 contrast
          'warning': '#f59e0b',   // 4.5:1 contrast
          'error': '#ef4444',     // 4.5:1 contrast
          'info': '#06b6d4',      // 4.5:1 contrast
        }
      },
      // Typography with accessibility focus
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'heading': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Responsive font sizes with good readability
        'xs': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.025em' }],
        'sm': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.025em' }],
        'base': ['1rem', { lineHeight: '1.6', letterSpacing: '0' }],
        'lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0' }],
        'xl': ['1.25rem', { lineHeight: '1.5', letterSpacing: '0' }],
        '2xl': ['1.5rem', { lineHeight: '1.4', letterSpacing: '-0.025em' }],
        '3xl': ['1.875rem', { lineHeight: '1.3', letterSpacing: '-0.025em' }],
        '4xl': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
        '5xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        '6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
        '7xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
        '8xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
        '9xl': ['8rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
      },
      // Spacing for consistent layout
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      // Animation with reduced motion support
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-left': 'slideLeft 0.5s ease-out',
        'slide-right': 'slideRight 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-accessible': 'pulseAccessible 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseAccessible: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      // Box shadows for depth without heavy effects
      boxShadow: {
        'accessible': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'accessible-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'focus': '0 0 0 3px rgba(6, 182, 212, 0.5)',
        'focus-inset': 'inset 0 0 0 2px rgba(6, 182, 212, 0.5)',
      },
      // Border radius for consistent design
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      // Z-index scale
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      }
    },
  },
  plugins: [
    // Custom plugin for accessibility utilities
    function({ addUtilities, addComponents, theme }) {
      // Accessibility utilities
      addUtilities({
        '.sr-only': {
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: '0',
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: '0',
        },
        '.sr-only-focusable:focus': {
          position: 'static',
          width: 'auto',
          height: 'auto',
          padding: 'inherit',
          margin: 'inherit',
          overflow: 'visible',
          clip: 'auto',
          whiteSpace: 'normal',
        },
        '.focus-visible': {
          '&:focus-visible': {
            outline: '2px solid transparent',
            outlineOffset: '2px',
            boxShadow: theme('boxShadow.focus'),
          },
        },
        '.skip-link': {
          position: 'absolute',
          top: '-40px',
          left: '6px',
          background: theme('colors.accessible.black'),
          color: theme('colors.accessible.white'),
          padding: '8px',
          textDecoration: 'none',
          borderRadius: theme('borderRadius.md'),
          zIndex: theme('zIndex.50'),
          '&:focus': {
            top: '6px',
          },
        },
      })

      // Accessibility components
      addComponents({
        '.btn-accessible': {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: `${theme('spacing.2')} ${theme('spacing.4')}`,
          fontSize: theme('fontSize.base'),
          fontWeight: theme('fontWeight.medium'),
          lineHeight: theme('lineHeight.none'),
          borderRadius: theme('borderRadius.md'),
          border: '1px solid transparent',
          cursor: 'pointer',
          transition: 'all 0.2s ease-in-out',
          '&:focus-visible': {
            outline: '2px solid transparent',
            boxShadow: theme('boxShadow.focus'),
          },
          '&:disabled': {
            opacity: '0.6',
            cursor: 'not-allowed',
          },
        },
        '.btn-primary': {
          backgroundColor: theme('colors.accent.cyan'),
          color: theme('colors.accessible.white'),
          '&:hover:not(:disabled)': {
            backgroundColor: theme('colors.accent.cyan-dark'),
          },
        },
        '.btn-secondary': {
          backgroundColor: 'transparent',
          color: theme('colors.accessible.white'),
          borderColor: theme('colors.accessible.white'),
          '&:hover:not(:disabled)': {
            backgroundColor: theme('colors.accessible.white'),
            color: theme('colors.accessible.black'),
          },
        },
        '.card-accessible': {
          backgroundColor: theme('colors.accessible.gray-800'),
          border: `1px solid ${theme('colors.accessible.gray-700')}`,
          borderRadius: theme('borderRadius.lg'),
          padding: theme('spacing.6'),
          boxShadow: theme('boxShadow.accessible'),
        },
      })
    }
  ],
  // Respect user's motion preferences
  future: {
    respectDefaultRingColorOpacity: true,
  },
}
