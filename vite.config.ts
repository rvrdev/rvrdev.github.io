import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

const site = 'https://rvrdev.github.io'
const archiveDescription = 'Every project by Rayan Reynaldo, searchable by name, technology and year.'

/**
 * One SPA, routed by react-router-dom. GitHub Pages has no rewrites, so after the build we
 * copy index.html to each route (with that page's title and share tags, for link previews)
 * and to 404.html, which Pages serves for any other path.
 */
function staticRoutes(): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir) },
    closeBundle() {
      const html = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      writeFileSync(resolve(outDir, '404.html'), html)
      const archive = html
        .replaceAll('Rayan Reynaldo · Full-stack developer', 'Project archive · Rayan Reynaldo')
        .replaceAll('Portfolio of Rayan Reynaldo, full-stack developer.', archiveDescription)
        .replaceAll(`href="${site}/"`, `href="${site}/archive/"`)
        .replaceAll(`content="${site}/"`, `content="${site}/archive/"`)
      mkdirSync(resolve(outDir, 'archive'), { recursive: true })
      writeFileSync(resolve(outDir, 'archive/index.html'), archive)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutes()],
  build: {
    rolldownOptions: {
      output: {
        // Vendors in their own files: they stay cached across deploys and keep the app chunk small.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/, priority: 30 },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/, priority: 20 },
            { name: 'rui', test: /node_modules[\\/]@bzync[\\/]rui[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
})
