import { defineConfig } from 'vite'

export default defineConfig({
    build: {
        ssr: true,
        outDir: 'dist_ssg',
        rollupOptions: {
            input: 'src/ssg.tsx',
        }
    }
})
