
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],

  build: {
    sourcemap: false,
    minify: true,
  },

  server: {
    proxy: {
      '/api/planes': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/api/reservas': {
        target: 'http://localhost:8083',
        changeOrigin: true,
      },
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
      },
    },
  },
})
