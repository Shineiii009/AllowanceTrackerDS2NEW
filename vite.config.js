import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths so `npm run preview` (port 8080) or any static server
// can host the dist folder. The algorithm files stay plain JS in /js.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173, host: true },
  preview: { port: 8080, host: true },
});
