import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import { XiaouResolver } from './src/resolver';
import {fileURLToPath, URL} from "node:url";



export default defineConfig({
  build: {
    lib: {
      entry: {
        // 主入口 - 全量导出（保持向下兼容）
        index: 'src/index.ts',
        resolver: 'src/resolver.ts',
      },
      formats: ['es'],
      fileName: (format, entryName) => {
        // 全局样式文件使用 .css 扩展名
        if (entryName === 'u-web-ui') {
          return `${entryName}.css`
        }
        return `${entryName}.${format}.js`
      },
    },
    sourcemap: false,
    outDir: 'dist',
    rolldownOptions: {
      external: ['vue', 'vue-router', '@vueuse/core', 'element-plus', 'element-plus/es', 'element-plus/dist'],
      output: {
        // 移除注释
        globals: {
          vue: 'Vue'
        }
      }
    },
  },
  plugins: [
    vue(),
    vueJsx(),
    UnoCSS(),
    dts({
      insertTypesEntry: true,
      include: ['src/**/*', 'env.d.ts'],
      exclude: [
        'src/**/*.spec.ts',
        'src/**/*.test.ts',
        '*.config.*',
        'src/**/styles/index.ts',
        'src/**/*.less',
        'src/**/*.vue' // 排除 Vue 单文件的详细类型生成
      ],
      staticImport: true,
      rollupTypes: true, // 启用类型文件合并
      tsconfigPath: './tsconfig.app.json',
      copyDtsFiles: false,
      logLevel: 'info'
    }),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [
        ElementPlusResolver(),
        XiaouResolver({
          prefix: 'xu-',        // 使用 xu- 前缀
        })
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url))
    },
  },
})
