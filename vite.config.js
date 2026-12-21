import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the build works on GitHub Pages (/name-card/) and on any other host
  base: './',
  plugins: [react()],
})
