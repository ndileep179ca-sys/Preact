import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // String shorthand: 
      // Any request starting with "/api" will go to your local backend
      '/api': {
        target: 'http://localhost:5001',
        //target: 'http://127.0.0.1:5000', // Use this instead of 'localhost' // Change 5000 to your backend port
        changeOrigin: true,
        secure: false,
      },
    },
  },
})