import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/tp-react/',
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 8888,
    strictPort: true,
  },
})
