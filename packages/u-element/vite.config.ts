import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const entries = {
  index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
  'collapse/index': fileURLToPath(new URL('./src/collapse/index.ts', import.meta.url)),
  'drawer/index': fileURLToPath(new URL('./src/drawer/index.ts', import.meta.url)),
  'dropdown/index': fileURLToPath(new URL('./src/dropdown/index.ts', import.meta.url)),
  'input/index': fileURLToPath(new URL('./src/input/index.ts', import.meta.url)),
  'message/index': fileURLToPath(new URL('./src/message/index.ts', import.meta.url)),
  'message-box/index': fileURLToPath(new URL('./src/message-box/index.ts', import.meta.url)),
  'popover/index': fileURLToPath(new URL('./src/popover/index.ts', import.meta.url)),
  'radio-group/index': fileURLToPath(new URL('./src/radio-group/index.ts', import.meta.url)),
  'select/index': fileURLToPath(new URL('./src/select/index.ts', import.meta.url)),
  'tabs/index': fileURLToPath(new URL('./src/tabs/index.ts', import.meta.url)),
}

export default defineConfig({
  build: {
    lib: {
      entry: entries,
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.es.js`,
    },
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      external: ['vue', 'element-plus'],
    },
  },
  plugins: [
    dts({
      insertTypesEntry: true,
      include: ['src/**/*'],
      exclude: [
        'src/**/*.spec.ts',
        'src/**/*.test.ts',
        '**/__tests__/**',
        '*.config.*',
        'src/**/*.less',
      ],
      staticImport: true,
      rollupTypes: true,
      tsconfigPath: './tsconfig.app.json',
      copyDtsFiles: false,
      logLevel: 'info',
    }),
  ],
})
