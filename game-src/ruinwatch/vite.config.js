import { defineConfig } from 'vite';
export default defineConfig({ base:'./', server:{port:5180,host:'127.0.0.1',hmr:false,fs:{strict:false}}, build:{outDir:'dist',emptyOutDir:true,assetsInlineLimit:0,chunkSizeWarningLimit:2000,target:'es2020'} });
