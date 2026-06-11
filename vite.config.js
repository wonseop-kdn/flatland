import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // GitHub Pages 는 https://wonseop-kdn.github.io/flatland/ 처럼
  // 저장소 이름 하위 경로로 서빙되므로 프로덕션 빌드에서는 base 를 맞춘다.
  // (로컬 dev 는 그대로 '/' 로 동작)
  base: mode === 'production' ? '/flatland/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
}))
