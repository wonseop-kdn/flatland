/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ── 디자인 시스템 (색은 3계열 이내로 절제) ──
        // 1) 따뜻한 아이보리/크림 배경
        cream: {
          50: '#FDFBF6',
          100: '#FAF6EE',
          200: '#F3ECDE',
          300: '#E9DEC8',
        },
        // 2) 딥네이비(먹색) 포인트
        ink: {
          DEFAULT: '#1C2434',
          50: '#F2F3F5',
          100: '#D9DCE2',
          400: '#4A5468',
          700: '#252E40',
          900: '#141A26',
        },
        // 3) 골드 액센트 1개
        gold: {
          DEFAULT: '#B89150',
          light: '#CBAA70',
          dark: '#9A7836',
        },
      },
      fontFamily: {
        // 제목: 세리프 (국문 본명조 계열 / 영문 우아한 세리프)
        serif: ['"Nanum Myeongjo"', 'Georgia', '"Times New Roman"', 'serif'],
        // 본문: Pretendard
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          '"Helvetica Neue"',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 4px 20px -8px rgba(28, 36, 52, 0.12)',
        card: '0 8px 30px -12px rgba(28, 36, 52, 0.18)',
        book: '0 12px 36px -10px rgba(28, 36, 52, 0.28)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      maxWidth: {
        content: '1120px',
      },
    },
  },
  plugins: [],
}
