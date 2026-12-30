import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative addresses, so the build works under any folder of a static host
export default defineConfig({ base: './', plugins: [react()], build: { outDir: '../react-live', emptyOutDir: true }, server: { host: '127.0.0.1', port: 5280, strictPort: true } });
