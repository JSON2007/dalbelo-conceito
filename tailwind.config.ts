import type { Config } from 'tailwindcss'
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { linen: '#F3EFEA', sandstone: '#E6DFD5', charred: '#231D18', bark: '#6F645A', copper: '#8B5A36' },
      fontFamily: { serif: ['Cormorant Garamond', 'Georgia', 'serif'], sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'] },
      transitionTimingFunction: { editorial: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    }
  },
  plugins: []
} satisfies Config