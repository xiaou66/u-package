import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        tokens: resolve(__dirname, 'src/tokens.ts'),
        runtime: resolve(__dirname, 'src/runtime.ts'),
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.es.js`,
    },
    sourcemap: false,
    outDir: 'dist',
    rollupOptions: {
      external: [],
    },
  },
  plugins: [
    dts({
      insertTypesEntry: true,
      include: ['src/**/*'],
      exclude: ['src/**/*.spec.ts', 'src/**/*.test.ts', '**/__tests__/**', '*.config.*'],
      staticImport: true,
      rollupTypes: true,
      tsconfigPath: './tsconfig.app.json',
      copyDtsFiles: false,
      logLevel: 'info',
    }),
  ],
})

