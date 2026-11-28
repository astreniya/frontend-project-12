import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5002, // опционально, можно оставить дефолтный 5173
    proxy: {
      // Проксируем HTTP-запросы к API
      '/api': {
        target: 'http://localhost:5001',
      },
      // Проксируем WebSocket-соединения
      '/socket.io': {
        target: 'ws://localhost:5001',
        ws: true,
        rewriteWsOrigin: true,
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
  },
});
