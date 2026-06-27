import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        // Rolldown (Vite 8) requires manualChunks as a function.
        // This splits Recharts into its own lazy chunk so it only loads
        // when the Insights tab is opened.
        manualChunks(id) {
          if (id.includes('recharts') || id.includes('d3-')) {
            return 'recharts';
          }
        },
      },
    },
  },
});

