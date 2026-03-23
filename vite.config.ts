import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import { XiaouResolver } from '@xiaou66/u-web-ui/resolver'
import { resolve } from 'path'
import {fileURLToPath} from "node:url";

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 7001,
    host: '0.0.0.0',
  },
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [
        // 保留 Element Plus 解析器
        ElementPlusResolver(),
        // 新增 Xiaou 组件库解析器
        XiaouResolver({
          prefix: 'xu-',              // 使用 xu- 前缀
        })
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
