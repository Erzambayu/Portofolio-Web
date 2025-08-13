import { defineConfig } from 'vite'

export default defineConfig({
  // Base URL for GitHub Pages deployment
  base: '/Portofolio-Web/', // Repository name for GitHub Pages
  
  // Build configuration
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      external: ['fsevents'],
      output: {
        manualChunks: {
          vendor: ['vite']
        }
      }
    }
  },
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    host: true
  },
  
  // Preview server configuration
  preview: {
    port: 4173,
    open: true,
    host: true
  },
  
  // CSS configuration
  css: {
    devSourcemap: true
  },
  
  // Asset handling
  assetsInclude: ['**/*.pdf'],
  
  // Public directory
  publicDir: 'public'
})