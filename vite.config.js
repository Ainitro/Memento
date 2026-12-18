import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tailwind v4 is installed as a Vite plugin — no tailwind.config.js or PostCSS file needed.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
