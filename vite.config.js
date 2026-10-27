import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/xuandai-portfolio/', // GitHub Pages project path
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          // keep the heavy 3D stack in its own chunk (loaded on demand)
          if (
            id.includes('three') ||
            id.includes('@react-three') ||
            id.includes('maath')
          )
            return 'three-vendor'
          return 'vendor'
        },
      },
    },
  },
})
