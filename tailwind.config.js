module.exports = {
  content: ['./app/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { display: ['var(--font-display)', 'sans-serif'], body: ['var(--font-body)', 'sans-serif'] },
    colors: { ink: '#10142B', paper: '#EDF0F3', accent: '#2B4BFF', mute: '#5A6472' }
  } },
  plugins: []
};
