/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FFD700',
          'yellow-dark': '#E6C200',
          black: '#0A0A0A',
          charcoal: '#111111',
          gray: '#6B7280',
        },
      },
      fontFamily: {
        heebo: ['Heebo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(255, 215, 0, 0.35)',
        'glow-sm': '0 0 12px rgba(255, 215, 0, 0.25)',
        card: '0 8px 30px rgba(0, 0, 0, 0.12)',
        float: '0 12px 40px rgba(0, 0, 0, 0.15)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(to top, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.45) 38%, rgba(10,10,10,0.12) 68%, transparent 100%)',
        'hero-glow':
          'radial-gradient(ellipse 80% 60% at 50% 55%, rgba(255, 215, 0, 0.2) 0%, transparent 65%)',
        'hero-gradient-mobile':
          'linear-gradient(to top, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.75) 32%, rgba(10,10,10,0.3) 58%, transparent 100%)',
      },
    },
  },
  plugins: [],
};
