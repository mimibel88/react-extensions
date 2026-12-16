// Import React and Vite
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Configure Vite for Netlify and GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: process.env.NETLIFY ? '/' : '/react-extensions/',
});