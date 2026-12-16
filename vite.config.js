// Import React and Vite
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Configure Vite for GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/react-extensions/',
});