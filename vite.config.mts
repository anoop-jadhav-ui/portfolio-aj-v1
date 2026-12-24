/// <reference types="vite/client" />

import react from '@vitejs/plugin-react'
import checker from 'vite-plugin-checker'
import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
    plugins: [
        react(),
        checker({
            typescript: true,
        }),
    ],
    server: {
        port: 3000,
    },
    test: {
        exclude: [...configDefaults.exclude, 'dist/**'],
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./test/setupTests.ts'],
        css: true,
    },
})
