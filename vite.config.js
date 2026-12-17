import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Permite acceder al dev server a través de túneles públicos temporales
    allowedHosts: ['localhost', '127.0.0.1', '.trycloudflare.com', '.loca.lt', '.lhr.life', '.localhost.run', '.serveousercontent.com', '.serveo.net', '.pinggy-free.link', '.pinggy.net', '.pinggy.io', '.bore.pub'],
  },
})
