import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const backend = { target: process.env.API_PROXY_TARGET || 'http://localhost:8080', changeOrigin: true };

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': backend,
      '/media': backend,
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{js,jsx}'],
    setupFiles: './src/test/setup.js',
    restoreMocks: true,
    unstubGlobals: true,
  },
});
