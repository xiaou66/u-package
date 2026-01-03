import { defineConfig, presetWind3, presetAttributify, presetTypography } from 'unocss'
import presetIcons from '@unocss/preset-icons'
import { FileSystemIconLoader } from '@iconify/utils/lib/loader/node-loaders'
import { fileURLToPath, URL } from 'node:url'
import { readdirSync } from 'node:fs'

import transformerDirectives from '@unocss/transformer-directives'

// 图标目录路径
const iconDir = fileURLToPath(new URL('./src/assets/icon', import.meta.url))

// 动态生成图标 safelist: 读取目录下所有 svg 文件，转换为 i-p-[文件名] 格式
function generateIconSafelist(): string[] {
  try {
    const files = readdirSync(iconDir)
    return files
      .filter((file) => file.endsWith('.svg'))
      .map((file) => {
        // 移除 .svg 后缀，将驼峰命名转换为 kebab-case
        const name = file
          .replace('.svg', '')
          .replace(/([a-z])([A-Z])/g, '$1-$2')
          .toLowerCase()
        return `i-p-${name}`
      })
  } catch (e) {
    console.warn('无法读取图标目录:', e)
    return []
  }
}

export default defineConfig({
  // 扫描文件配置
  content: {
    filesystem: ['src/**/*.{vue,js,ts}'],
  },
  // 安全列表 - 动态包含所有自定义图标
  safelist: generateIconSafelist(),
  presets: [
    // 基础预设 - 提供所有基础工具类（包含 Tailwind CSS 兼容的类名）
    presetWind3(),

    // 属性化预设 - 允许在 HTML 属性中使用工具类
    presetAttributify(),

    // 排版预设 - 提供排版相关的工具类
    presetTypography(),

    // 图标预设
    presetIcons({
      collections: {
        // 自定义图标集合 (使用 i-p-* 格式)
        p: FileSystemIconLoader(iconDir, (svg) => {
          const newSvg = svg
            .replace(/(<svg.*?fill=)"(?!none)(.*?)"/, '$1"currentColor"')
            .replace(/(<svg.*?stroke=)"(?!none)(.*?)"/, '$1"currentColor"')
          return newSvg
        }),
      },
      // 启用常用图标集合
      extraProperties: {
        display: 'inline-block',
        'vertical-align': 'middle',
      },
    }),
  ],
  transformers: [
    // @apply 支持
    transformerDirectives(),
  ],
  theme: {
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      ut: '800px',
      mobile: '360px',
    },
  },
  // 快捷方式
  shortcuts: {
    'btn-primary':
      'bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors',
    card: 'bg-white rounded-lg shadow-lg p-6',
  },
})
