import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    federation({
      name: 'leaflet_app',
      filename: 'remoteEntry.js',
      exposes: {
        './LeafletMap': './src/components/LeafletMap.tsx',
        './MapControls': './src/components/MapControls.tsx',
        './types': './src/types/map.types.ts'
      },
      shared: ['react', 'react-dom', 'leaflet']
    })
  ],
  build:{
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'esm'
      }
    }
  },
  server: {
    port: 5001,
    cors: true
  }
})
