import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ESM-only Vite config (use .mjs to avoid CommonJS/require issues on some Node setups)
export default defineConfig({
  plugins: [react()]
})
