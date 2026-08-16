import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@/ui', replacement: fileURLToPath(new URL('./src/components/ui', import.meta.url)) },
      { find: '@/shell', replacement: fileURLToPath(new URL('./src/components/shell', import.meta.url)) },
      { find: '@/pages', replacement: fileURLToPath(new URL('./src/components/pages', import.meta.url)) },
      { find: '@/lib', replacement: fileURLToPath(new URL('./src/lib', import.meta.url)) },
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
    ],
  },
  server: {
    host: true,
  },
});
