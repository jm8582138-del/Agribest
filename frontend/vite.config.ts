
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        id: '/',
        name: 'AgriBest - Copiloto Agronómico',
        short_name: 'AgriBest',

        description:
          'Tecnología e inteligencia artificial al servicio del campo.',

        theme_color: '#14532d',
        background_color: '#f3f7f1',

        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',

        icons: [
          {
            src: '/icons/agribest-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/agribest-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/agribest-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],

  // Servidor de desarrollo
  server: {
    host: '0.0.0.0',
    port: 5173,

    allowedHosts: ['.trycloudflare.com'],

    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },

  // Servidor de vista previa y Cloudflare
  preview: {
    host: '0.0.0.0',
    port: 4173,

    allowedHosts: ['.trycloudflare.com'],

    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
