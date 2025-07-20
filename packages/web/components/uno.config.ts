import { defineConfig, presetWind3, presetAttributify, presetTypography } from 'unocss'
import presetIcons from '@unocss/preset-icons'
import { FileSystemIconLoader } from '@iconify/utils/lib/loader/node-loaders'

import transformerDirectives from '@unocss/transformer-directives'

export default defineConfig({
  // 扫描文件配置
  content: {
    filesystem: [
      'src/**/*.{vue,js,ts}'
    ]
  },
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
        // 自定义图标集合
        u: FileSystemIconLoader('./assets/icon', (svg) => {
          const newSvg = svg.replace(/(<svg.*?width=)"(.*?)"/, '$1"1em"')
            .replace(/(<svg.*?height=)"(.*?)"/, '$1"1em"')
            .replace(/(<svg.*?fill=)"(?!none)(.*?)"/, '$1"currentColor"')
            .replace(/(<svg.*?stroke=)"(?!none)(.*?)"/, '$1"currentColor"')
          return newSvg;
        })
      },
      // 启用常用图标集合
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      }
    })
  ],
  transformers: [
    // @apply 支持
    transformerDirectives(),
  ],
  // 预设 CSS - 定义 CSS 变量
  preflights: [
    {
      getCSS: () => `
        :root {
          --u-blue-1: 240, 248, 255;
          --u-blue-2: 224, 242, 254;
          --u-blue-3: 186, 230, 253;
          --u-blue-4: 125, 211, 252;
          --u-blue-5: 56, 189, 248;
          --u-blue-6: 14, 165, 233;
          --u-blue-7: 2, 132, 199;
          --u-blue-8: 3, 105, 161;
          --u-blue-9: 12, 74, 110;
          --u-hover-bg-color: #f5f5f5;
          --u-text-tips-color: #999;
          --u-color-neutral-2: #e5e5e5;
        }
      `
    }
  ],
  theme: {
    breakpoints: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      'ut': '800px',
      'mobile': '360px'
    },
  },
  // 快捷方式
  shortcuts: {
    'btn-primary': 'bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors',
    'card': 'bg-white rounded-lg shadow-lg p-6',
  }
})
