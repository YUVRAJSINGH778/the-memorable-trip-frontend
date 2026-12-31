/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1E6154',
          dark: '#102F29',
          light: '#386B5E',
          hover: '#165347',
        },
        ivory: {
          DEFAULT: '#FAF7F0',
          card: '#FFFFFF',
          dark: '#EDE8DE',
          subtle: '#F5F0E7',
        },
        gold: {
          DEFAULT: '#E8BE7A',
          light: '#F5DCAC',
          dark: '#87602C',
          accent: '#D5A966',
          // Small text on light backgrounds: 4.8:1 contrast on ivory (WCAG AA)
          text: '#8A602A',
        },
        charcoal: {
          DEFAULT: '#233930',
          light: '#485D53',
          dark: '#172F27',
        },
        neutral: {
          grey: '#5F6C63',
          border: '#E3DDD1',
          muted: '#727E73',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(23, 63, 53, 0.08)',
        'elevated': '0 10px 30px -4px rgba(23, 63, 53, 0.12)',
        'gold-glow': '0 0 15px rgba(197, 166, 107, 0.25)',
      },
    },
  },
  plugins: [],
};
