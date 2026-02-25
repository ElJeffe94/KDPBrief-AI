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
        bg: '#F2F0EB',
        surface: '#FFFFFF',
        primary: '#0D1117',
        accent: '#1B8F6E',
        'accent-light': '#E8F5F0',
        border: '#E5E2DB',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      letterSpacing: {
        tight: '-0.025em',
      },
    },
  },
  plugins: [],
}
export default config
