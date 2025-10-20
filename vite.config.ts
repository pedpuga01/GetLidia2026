import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/widgets/PreEnrollmentWidget.tsx'),
      name: 'LidiaWidget',
      fileName: (format) => `widget.${format}.js`
    },
    rollupOptions: {
      output: {
        assetFileNames: 'widget.[ext]'
      }
    }
  }
});