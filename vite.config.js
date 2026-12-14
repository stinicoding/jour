import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API calls to the Express server so the app runs on one origin
    proxy: {
      '/api': 'http://localhost:4044',
    },
  },
})
