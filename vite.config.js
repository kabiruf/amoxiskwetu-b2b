import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, './', '');
  return {
    define: {
      'import.meta.env': JSON.stringify(env)
    },
    plugins: [react()],
    build: {
      outDir: 'dist',
    },
    css: {
      postcss: './postcss.config.js',
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/setupTests.js',
      css: true,
      include: ['src/**/*.{test,spec}.{js,ts,jsx,tsx}'],
    },
  }
})
