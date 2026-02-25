import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' // You might need to install: npm install -D @types/node

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // This maps "@" to the "src" directory
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
