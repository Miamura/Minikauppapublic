import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: "/Minikauppapublic",
  plugins: [
    react({
      // Remove React DevTools in production
      babel: {
        plugins: process.env.NODE_ENV === 'production' ? [
          ['transform-react-remove-prop-types', { removeImport: true }]
        ] : []
      }
    })
  ],
  define: {
    // Disable React DevTools in production
    '__REACT_DEVTOOLS_GLOBAL_HOOK__': JSON.stringify({ isDisabled: true })
  },
  server: {
    // HTTPS sadece production'da aktif
    https: false, // Development için HTTP kullan
    port: 5174,
    host: true
  },
  build: {
    // Chunk boyutlarını optimize et
    chunkSizeWarningLimit: 500,
    // CSS inlining for critical CSS
    cssCodeSplit: true,
    assetsInlineLimit: 4096, // Inline assets smaller than 4kb
    // Module preload polyfill for better browser support
    modulePreload: {
      polyfill: true
    },
    rollupOptions: {
      // Tree-shaking optimizations
      treeshake: {
        moduleSideEffects: 'no-external',
        propertyReadSideEffects: false,
        tryCatchDeoptimization: false
      },
      output: {
        // Daha agresif chunk splitting
        manualChunks: (id) => {
          // node_modules içindeki kütüphaneler
          if (id.includes('node_modules')) {
            // React kütüphaneleri
            if (id.includes('react') || id.includes('react-dom')) {
              return 'react-vendor'
            }
            // React Router
            if (id.includes('react-router')) {
              return 'router'
            }
            // i18n kütüphaneleri
            if (id.includes('i18next') || id.includes('react-i18next')) {
              return 'i18n'
            }
            // Lucide icons
            if (id.includes('lucide-react')) {
              return 'icons'
            }
            // Diğer tüm vendor kütüphaneleri
            return 'vendor'
          }
        },
        // Chunk dosya isimlerini optimize et
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    },
    // Minification optimizasyonları (esbuild - Vite'ın varsayılanı)
    minify: 'esbuild',
    target: 'es2015',
    // Source maps'i production'da kaldır
    sourcemap: false
  }
})
