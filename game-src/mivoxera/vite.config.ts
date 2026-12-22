import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { outDir: '../../embed/mivoxera', emptyOutDir: true, chunkSizeWarningLimit: 1500, target: 'es2020' } });
