import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@features': path.resolve(__dirname, './src/features'),
      '@api': path.resolve(__dirname, './src/api'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@config': path.resolve(__dirname, './src/config'),
      '@store': path.resolve(__dirname, './src/store'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/Account': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/Dashboard': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/Opration': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/AICheck': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/Error': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/Staff': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/OPSDashboard': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
