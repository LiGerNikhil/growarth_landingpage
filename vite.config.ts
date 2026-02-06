import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // 👈 Ye line add karein, isse paths relative ho jayenge
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});