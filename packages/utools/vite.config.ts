import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { TDesignResolver } from 'unplugin-vue-components/resolvers';
import {fileURLToPath, URL} from "node:url";
import autoGenerateTypesPlugin from './plugins/auto-generate-types-plugin';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: (format) => `index.${format}.js`,
    },
    sourcemap: false,
    outDir: 'dist',
    rollupOptions: {
      external: ['vue', 'vue-router', 'tdesign-vue-next', '@xiaou66/u-web-ui'],
      output: {
        globals: {
          vue: 'Vue'
        }
      }
    }
  },
  plugins: [
    autoGenerateTypesPlugin({
      enabled: true,
      watchPaths: [
        'src/components/**/index.ts',
        'src/components/**/*.vue'
      ]
    }),
    vue(),
    UnoCSS(),
    dts({
      insertTypesEntry: true,
      include: ['src/**/*', 'env.d.ts'],
      exclude: ['src/**/*.spec.ts', 'src/**/*.test.ts', 'vite.config.*', 'vitest.config.*', '*.config.*'],
      staticImport: true,
      rollupTypes: false, // 禁用 rollupTypes 以避免 nextTick 符号跟踪问题
      tsconfigPath: './tsconfig.app.json',
      copyDtsFiles: false,
      logLevel: 'info'
    }),
    AutoImport({
      resolvers: [TDesignResolver({
        library: 'vue-next'
      })],
    }),
    Components({
      resolvers: [TDesignResolver({
        library: 'vue-next'
      })],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url))
    },
  },
})
