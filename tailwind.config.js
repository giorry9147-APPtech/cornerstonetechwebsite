/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Cornerstone Tech brand — matches the logo
        brand: {
          DEFAULT: '#1E40AF', // CORNERSTONE blue
          deep: '#1E3A8A',    // navy
          light: '#3B82F6',   // medium blue
          soft: '#DBEAFE',    // very pale blue
        },
        accent: {
          DEFAULT: '#16A34A', // TECH green
          deep: '#15803D',
          light: '#22C55E',
          soft: '#DCFCE7',
        },
        ink: '#111111',
        canvas: '#F7F7F7',
        panel: '#F3F3F3',
        rule: '#E8E8E8',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: [
          'var(--font-jetbrains)',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(17,17,17,0.04), 0 8px 24px rgba(17,17,17,0.06)',
        card: '0 1px 2px rgba(17,17,17,0.04), 0 12px 32px rgba(17,17,17,0.08)',
        editor:
          '0 1px 2px rgba(17,17,17,0.06), 0 30px 60px -20px rgba(30,64,175,0.16), 0 18px 36px -18px rgba(22,163,74,0.10)',
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        'soft-ping': 'softPing 2.6s cubic-bezier(0, 0, 0.2, 1) infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '50.01%, 100%': { opacity: '0' },
        },
        softPing: {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '75%, 100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
