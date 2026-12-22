import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { outDir: '../../embed/free-strike', emptyOutDir: true, chunkSizeWarningLimit: 1200, target: 'es2020' } });
