import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sirv from 'sirv'
import { fileURLToPath } from 'node:url'

// GitHub Pages serves the original portfolio assets from the repository root.
function serveResources(server) {
  const resources = fileURLToPath(new URL('../Resources/', import.meta.url))
  server.middlewares.use('/Resources', sirv(resources, { dev: true }))
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-resources',
      configureServer: serveResources,
      configurePreviewServer: serveResources,
    },
  ],
  publicDir: false,
  base: './',
})
