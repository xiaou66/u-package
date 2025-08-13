import { defineConfig } from 'vite'
import { fileURLToPath, URL } from "node:url";
import { resolve } from 'node:path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: (format) => `index.${format}.js`,
    },
    sourcemap: false,
    outDir: 'dist',
    rollupOptions: {
      external: ['vue', 'vue-router', '@vueuse/core'],
    }
  },
  plugins: [
    dts({
      insertTypesEntry: true,
      include: ['src/**/*'],
      exclude: [
        'src/**/*.spec.ts',
        'src/**/*.test.ts',
        '*.config.*',
        'src/**/styles/index.ts',
        'src/**/*.less'
      ],
      staticImport: true,
      rollupTypes: true,
      tsconfigPath: './tsconfig.app.json',
      copyDtsFiles: false,
      logLevel: 'info'
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
