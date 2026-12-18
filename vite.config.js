import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from /Rick-and-Morty-API/, so the build needs
// that base path. `npm run dev` keeps serving from /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Rick-and-Morty-API/' : '/',
  plugins: [react(), tailwindcss()],
}))
