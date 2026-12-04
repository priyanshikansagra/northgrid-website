module.exports = {
  content: ['./app/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { display: ['var(--font-display)', 'sans-serif'], body: ['var(--font-body)', 'sans-serif'] },
    colors: { ink: '#14122B', paper: '#F4F1FF', accent: '#6B5BFF', mute: '#625E7A' }
  } },
  plugins: []
};