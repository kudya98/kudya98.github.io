import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Конфигурация сборки под GitHub Pages (сайт в корне домена kudya98.github.io).
// Исходники лежат в src/, статика (аватар, резюме, favicon) — в src/public,
// результат сборки — в dist/ (его содержимое публикуется в корень сайта).
export default defineConfig({
  root: 'src',
  base: '/',
  publicDir: 'public',
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    assetsInlineLimit: 4096,
  },
  server: {
    port: 5173,
    open: false,
  },
});
