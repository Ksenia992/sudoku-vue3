import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: { '@': path.resolve(__dirname, './src') },
    },
    test: {
        environmentMatchGlobs: [
            ['src/helpers/**/*.spec.ts', 'node'],
            ['src/composables/**/*.spec.ts', 'jsdom'],
            ['src/components/**/*.spec.ts', 'jsdom'],
        ],
        globals: true
    },
})
