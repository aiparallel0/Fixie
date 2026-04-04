import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// The app is deployed at https://www.portearchive.com/fixie
// `base` tells Vite to prefix all asset URLs and the router base path accordingly.
const BASE_PATH = process.env.VITE_BASE_PATH ?? '/fixie';

export default defineConfig({
  plugins: [react()],
  base: BASE_PATH,
  resolve: {
    alias: {
      '@fixie/shared/types': path.resolve(__dirname, '../../packages/shared/src/types'),
      '@fixie/shared': path.resolve(__dirname, '../../packages/shared/src'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
