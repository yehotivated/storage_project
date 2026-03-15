import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,     // you can choose any fixed port
    open: true      // THIS automatically opens the browser
  },
})