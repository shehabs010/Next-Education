import { defineConfig } from 'vite'

export default defineConfig({
    build: {
        ssr: true,
        outDir: 'dist_node',
        rollupOptions: {
            input: 'src/index.node.tsx',
            output: {
                entryFileNames: 'index.js'
            }
        }
    }
})
