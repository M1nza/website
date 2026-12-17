import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: process.env.PORTFOLIO_BASE || '/',
  build: { target: 'es2022' },
});
