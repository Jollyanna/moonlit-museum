// guided by: https://stackoverflow.com/questions/79317607/my-svg-assets-is-missing-after-running-vite-build
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { assetsInlineLimit: 0 },
  base: "/moonlit-museum/"
});
