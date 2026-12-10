import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Two pages: the portfolio (/) and the project archive (/archive/). Plain static output, no server rewrites needed.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        archive: resolve(import.meta.dirname, 'archive/index.html'),
      },
    },
  },
})
