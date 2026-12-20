import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { checkApiAddress } from './src/services/apiAddress.js';

const backend = { target: process.env.API_PROXY_TARGET || 'http://localhost:8080', changeOrigin: true };

export default defineConfig(({ command, mode }) => {
  if (command === 'build') checkApiAddress(loadEnv(mode, process.cwd(), ['VITE_', 'CF_PAGES']));
  return {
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
  };
});
