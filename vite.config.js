// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // o '@vitejs/plugin-react-swc' si tu plantilla lo usa

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',  // Fuerza a escuchar en IPv4 local
    port: 5174,         // Elige un puerto fijo
    strictPort: true    // Si está ocupado, Vite NO cambiará de puerto
  }
})
