import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // 直接访问后端服务，绕过网关
      '/api/admins': {
        target: 'http://localhost:8002',
        changeOrigin: true
      },
      '/api/users': {
        target: 'http://localhost:8001',
        changeOrigin: true
      },
      '/api/books': {
        target: 'http://localhost:8003',
        changeOrigin: true
      },
      '/api/borrows': {
        target: 'http://localhost:8004',
        changeOrigin: true
      },
      // 其他API请求通过网关
      '/api': {
        target: 'http://localhost:8005',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  },
  base: './'
})

