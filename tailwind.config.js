/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060B18', // Deepest background
          900: '#0A1128', // Base background
          850: '#0E1736', // Card background dark
          800: '#141F45', // Card elevated
          700: '#1D2B5E', // Border / subtle highlight
          600: '#2A3C7E',
        },
        brand: {
          purple: '#7C3AED',
          purpleLight: '#9061F9',
          purpleGlow: '#A78BFA',
          accent: '#6366F1',
          indigo: '#4F46E5',
          cyan: '#06B6D4',
        },
        status: {
          critical: '#EF4444',
          high: '#F97316',
          medium: '#F59E0B',
          low: '#10B981',
          info: '#3B82F6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 0 25px -5px rgba(124, 58, 237, 0.25)',
        'glow-indigo': '0 0 25px -5px rgba(99, 102, 241, 0.25)',
        'glow-cyan': '0 0 20px -5px rgba(6, 182, 212, 0.25)',
      }
    },
  },
  plugins: [],
}
