/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        charcoal: '#0B0B0D',
        paper: '#F4EEE7',
        blush: '#D98FA3',
        wine: '#8F4256',
        muted: '#C7B8B2'
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cormorant Garamond', 'serif'],
        mono: ['Geist Mono', 'IBM Plex Mono', 'monospace'],
        script: ['Caveat', 'Reenie Beanie', 'cursive']
      },
      boxShadow: {
        bloom: '0 0 70px rgba(217,143,163,0.35)',
        paper: '0 28px 80px rgba(0,0,0,0.42)'
      }
    }
  },
  plugins: []
};
