import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    base: '/math-expression-analyzer/',
    plugins: [react()],
    build: { outDir: 'build' },
    test: { environment: 'jsdom' },
});
