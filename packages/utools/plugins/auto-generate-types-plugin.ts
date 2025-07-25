/**
 * Vite 插件：自动生成组件类型定义
 * 监听组件文件变化，自动重新生成 types.ts
 */

import path from 'path'
import fs from 'fs'
import type { Plugin, ViteDevServer, HmrContext } from 'vite'
import { scanComponentExports, generateTypesFile } from '../scripts/generate-types'

// 插件选项接口
interface AutoGenerateTypesPluginOptions {
  enabled?: boolean
  watchPaths?: string[]
  outputFile?: string
  debounceMs?: number
}

// 默认选项
const defaultOptions: Required<AutoGenerateTypesPluginOptions> = {
  enabled: true,
  watchPaths: [
    'src/components/**/index.ts',
    'src/components/**/*.vue'
  ],
  outputFile: 'src/types.ts',
  debounceMs: 500
}

export default function autoGenerateTypesPlugin(
  options: AutoGenerateTypesPluginOptions = {}
): Plugin {
  const config = { ...defaultOptions, ...options }

  let isGenerating = false
  let generateTimer: NodeJS.Timeout | null = null

  const pluginName = 'auto-generate-types'

  function debounceGenerate(): void {
    if (generateTimer) {
      clearTimeout(generateTimer)
    }

    generateTimer = setTimeout(() => {
      generateTypes()
    }, config.debounceMs)
  }

  function generateTypes(): void {
    if (isGenerating) return

    isGenerating = true

    try {
      console.log(`[${pluginName}] 🔄 重新生成组件类型...`)

      const components = scanComponentExports()

      if (components.length === 0) {
        console.log(`[${pluginName}] ⚠️  未找到组件导出`)
        return
      }

      const typesContent = generateTypesFile(components)
      const outputPath = path.resolve(process.cwd(), config.outputFile)

      fs.writeFileSync(outputPath, typesContent, 'utf8')

      console.log(`[${pluginName}] ✅ 类型文件已更新 (${components.length} 个组件)`)

    } catch (error) {
      console.error(`[${pluginName}] ❌ 生成失败:`, (error as Error).message)
    } finally {
      isGenerating = false
    }
  }

  function shouldWatch(filePath: string): boolean {
    return config.watchPaths.some(pattern => {
      // 简单的 glob 匹配
      const regex = new RegExp(
        pattern
          .replace(/\*\*/g, '.*')
          .replace(/\*/g, '[^/]*')
          .replace(/\./g, '\\.')
      )
      return regex.test(filePath)
    })
  }

  return {
    name: pluginName,

    buildStart() {
      if (!config.enabled) return

      // 初始生成
      generateTypes()
    },

    handleHotUpdate({ file }: HmrContext) {
      if (!config.enabled) return

      const relativePath = path.relative(process.cwd(), file)

      if (shouldWatch(relativePath)) {
        console.log(`[${pluginName}] 📁 检测到文件变化: ${relativePath}`)
        debounceGenerate()
      }
    },

    configureServer(server: ViteDevServer) {
      if (!config.enabled) return

      // 添加自定义命令
      server.middlewares.use('/__generate-types', (req, res) => {
        generateTypes()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ success: true, message: '类型已重新生成' }))
      })
    }
  }
}
