import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/xuandai-portfolio/', // GitHub Pages project path
  plugins: [react()],
})
