import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ignisis: {
          blue: '#2E5DE6',
          royal: '#1A3BB0',
          navy: '#0F2270',
          cyan: '#17A2C7',
          'cyan-light': '#66D4EB',
          ice: '#EEF3FF',
          line: '#DCE3F2',
          muted: '#52617F',
        },
      },

      fontFamily: {
        sans: ['var(--font-poppins)', 'sans-serif'],
        display: ['var(--font-montserrat)', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '24px',
        button: '14px',
      },

    },
  },
  plugins: [],
}

export default config
