/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    'node_modules/flowbite-react/lib/esm/**/*.js',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Dark mode - Aurora & Night Sky
        space: {
          dark: '#0a0a0f',
          darker: '#050508',
          navy: '#1e1e24',
          slate: '#2a2a35',
          gray: '#4a4a5e',
          light: '#6b6b7a',
          lighter: '#8c8cc0',
        },
        aurora: {
          green: '#00ff88',
          cyan: '#00ffff',
          blue: '#0088ff',
          violet: '#8c8cc0',
          purple: '#b3b3ff',
          magenta: '#ff00ff',
        },
        // Light mode - Nature & Daytime (Harmonious palette)
        nature: {
          sky: '#0EA5E9', // Sky blue - primary
          skyLight: '#E0F2FE', // Light sky
          skyDark: '#0284C7', // Darker sky
          leaf: '#10B981', // Emerald green - secondary
          leafLight: '#D1FAE5', // Light green
          leafDark: '#059669', // Darker green
          sun: '#F59E0B', // Amber - accent
          sunLight: '#FEF3C7', // Light amber
          earth: '#78716C', // Stone - neutral
          earthLight: '#F5F5F4', // Light stone
          cloud: '#FAFAF9', // Off-white background
          cloudDark: '#F4F4F5', // Slightly darker
          text: '#1C1917', // Rich dark text
          textLight: '#57534E', // Lighter text
        },
        primary: {
          50: '#e6f2ff',
          100: '#b3d9ff',
          200: '#80bfff',
          300: '#4da6ff',
          400: '#1a8cff',
          500: '#0073e6',
          600: '#005bb3',
          700: '#004280',
          800: '#002a4d',
          900: '#00111a',
        },
      },
      backgroundImage: {
        // Dark mode - Aurora
        'aurora-gradient': 'linear-gradient(135deg, #0a0a0f 0%, #1e1e24 30%, #2a2a35 100%)',
        'aurora-light': 'linear-gradient(180deg, rgba(0, 255, 136, 0.1) 0%, rgba(0, 255, 255, 0.15) 50%, rgba(140, 140, 192, 0.1) 100%)',
        'nebula-gradient': 'radial-gradient(ellipse at top, #1e1e24 0%, #0a0a0f 100%)',
        'neon-gradient': 'linear-gradient(135deg, #00ffff 0%, #8c8cc0 50%, #b3b3ff 100%)',
        // Light mode - Nature
        'sky-gradient': 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 50%, #90CAF9 100%)',
        'sunrise-gradient': 'linear-gradient(135deg, #FFF9C4 0%, #FFE082 50%, #FFD700 100%)',
        'nature-gradient': 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 50%, #A5D6A7 100%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 255, 255, 0.3), 0 0 40px rgba(140, 140, 192, 0.2)',
        'neon-sm': '0 0 10px rgba(0, 255, 255, 0.2)',
        'aurora': '0 0 30px rgba(0, 255, 136, 0.2), 0 0 60px rgba(0, 255, 255, 0.15)',
        'space': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'nature': '0 4px 20px rgba(41, 182, 246, 0.15)',
        'sun': '0 4px 20px rgba(255, 215, 0, 0.2)',
      },
    },
  },
  plugins: [require('flowbite/plugin'), require('tailwind-scrollbar')],
};
