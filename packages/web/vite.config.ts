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
import { resolve } from 'node:path'



export default defineConfig({
  build: {
    lib: {
      entry: {
        // 主入口 - 全量导出（保持向下兼容）
        index: 'src/index.ts',
        // 全局样式文件
        'u-web-ui': 'src/styles/index.ts',
        // 按需导出 - 组件级别
        'components/BackTop': 'src/components/BackTop/index.ts',
        'components/PageHeader': 'src/components/PageHeader/index.ts',
        'components/Result': 'src/components/Result/index.ts',
        'components/Scrollbar': 'src/components/Scrollbar/index.ts',
        'components/TimeSelect': 'src/components/TimeSelect/index.ts',
        'components/layout/WebLayout': 'src/components/layout/WebLayout/index.ts',
        'components/layout/UtoolsLayout': 'src/components/layout/UtoolsLayout/index.ts',
        'components/layout/SplitPanel': 'src/components/layout/SplitPanel/index.ts',
        'components/menu/LeftMenu': 'src/components/menu/LeftMenu/index.ts',
        'components/menu/ContextMenu': 'src/components/menu/ContextMenu/index.ts',
        'components/Setting': 'src/components/Setting/index.ts',
        'components/Setting/SettingItem': 'src/components/Setting/SettingItem/index.ts',
        'components/Setting/SettingGroup': 'src/components/Setting/SettingGroup/index.ts',
        'components/Setting/SettingDivision': 'src/components/Setting/SettingDivision/index.ts',
        'components/switch/SwitchPlus': 'src/components/switch/SwitchPlus/index.ts',
        'components/container/LazyLoader': 'src/components/container/LazyLoader/index.ts',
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
    rollupOptions: {
      external: ['vue', 'vue-router', '@vueuse/core', 'element-plus', 'element-plus/es', 'element-plus/dist'],
      output: {
        // 为每个入口生成 chunk
        manualChunks: undefined,
        globals: {
          vue: 'Vue'
        }
      }
    }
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
        'src/**/*.less'
      ],
      staticImport: true,
      rollupTypes: false,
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
          importStyle: 'less'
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
