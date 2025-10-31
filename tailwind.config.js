/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 三水玄道主题配色
        '青绿': '#4AAE9B',
        '玄青': '#1B2B2E',
        '云白': '#F5F5F0',
        '金砂': '#C6A664',
        'qinglv': '#4AAE9B',
        'xuanqing': '#1B2B2E',
        'yunbai': '#F5F5F0',
        'jinsha': '#C6A664',
      },
      fontFamily: {
        'serif-sc': ['Noto Serif SC', 'SimSun', 'serif'],
        'fangsong': ['FangSong', 'STFangsong', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'fade-in': 'fadeIn 1.5s ease-in',
        'cloud-float': 'cloudFloat 30s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        cloudFloat: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.3' },
          '50%': { transform: 'translate(50px, -30px) scale(1.1)', opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
}
