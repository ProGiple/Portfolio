import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ["@babel/plugin-proposal-decorators", { "version": "2023-11" }]
  ],
  resolve: {
    alias: {
      "@": path.resolve('./src'),
      "@assets": path.resolve('./src/assets'),
      "@utils": path.resolve('./src/utils'),
      "@data": path.resolve('./src/data'),
      "@pages": path.resolve('./src/pages'),
    }
  }
})
