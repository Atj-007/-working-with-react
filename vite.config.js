import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000, // You can specify the port you want the dev server to run on
        open: true, // Automatically open the app in the browser on server start
    },
    build: {
        outDir: 'dist', // Output directory for the build
    },
    resolve: {
        alias: {
            '@': '/src', // Optional: alias for easier imports
        },
    },
});