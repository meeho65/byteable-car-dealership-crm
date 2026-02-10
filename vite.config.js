import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      // This ensures the modern JSX transform is used
      jsxRuntime: 'automatic',
    }),
  ],
});
