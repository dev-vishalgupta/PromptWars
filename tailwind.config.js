/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0D1117',
          secondary: '#161B22',
          tertiary: '#21262D',
        },
        accent: {
          DEFAULT: '#2DD4BF',
          dim: '#042F2E',
        },
        border: {
          DEFAULT: '#30363D',
          focus: '#2DD4BF',
        },
        text: {
          primary: '#E6EDF3',
          muted: '#8B949E',
          faint: '#484F58',
        },
        stress: {
          low: '#34D399',
          mid: '#FBBF24',
          high: '#F87171',
        },
        emotion: {
          anxiety: '#F87171',
          frustration: '#FB923C',
          sadness: '#60A5FA',
          calm: '#34D399',
          hope: '#A78BFA',
          confidence: '#2DD4BF',
          exhaustion: '#8B949E',
          overwhelm: '#F472B6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-up': 'slideUp 0.35s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
      },
      keyframes: {
        slideUp: {
          from: { transform: 'translateY(16px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      maxWidth: {
        app: '672px',
      },
    },
  },
  plugins: [],
};
