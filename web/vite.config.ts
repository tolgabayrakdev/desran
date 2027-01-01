import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Geliştirmede /api istekleri Express sunucusuna iletilir.
    proxy: { '/api': 'http://localhost:5000' },
  },
})
