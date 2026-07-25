import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: './' makes asset paths relative so it works inside Hostinger public_html
export default defineConfig({
  base: './',
  plugins: [react()],
})
