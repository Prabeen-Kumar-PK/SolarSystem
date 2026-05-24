import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/main.js'),
      name: 'SolarBackground',
      fileName: (format) => `solar-background.${format === 'es' ? 'esm' : 'umd'}.js`,
      formats: ['es', 'umd'],
    },
    rollupOptions: {
      external: [],
    },
  },
})
