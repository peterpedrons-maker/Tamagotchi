import { defineConfig } from 'vite';
import squeeze from './tools/squeeze.mjs';
export default defineConfig({
  base: './',
  plugins: [squeeze()],
  build: { rollupOptions: { output: { entryFileNames: 'assets/main.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } } },
});
