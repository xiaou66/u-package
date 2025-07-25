/**
 * Vite 插件：自动生成组件类型定义
 * 监听组件文件变化，自动重新生成 types.ts
 */

const path = require('path')
const fs = require('fs')
const { scanComponentExports, generateTypesFile } = require('../scripts/generate-types.js')

function autoGenerateTypesPlugin(options = {}) {
  const {
    enabled = true,
    watchPaths = [
      'src/components/**/index.ts',
      'src/components/**/*.vue'
    ],
    outputFile = 'src/types.ts',
    debounceMs = 500
  } = options

  let isGenerating = false
  let generateTimer = null
  
  const pluginName = 'auto-generate-types'
  
  function debounceGenerate() {
    if (generateTimer) {
      clearTimeout(generateTimer)
    }
    
    generateTimer = setTimeout(() => {
      generateTypes()
    }, debounceMs)
  }
  
  function generateTypes() {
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
      const outputPath = path.resolve(process.cwd(), outputFile)
      
      fs.writeFileSync(outputPath, typesContent, 'utf8')
      
      console.log(`[${pluginName}] ✅ 类型文件已更新 (${components.length} 个组件)`)
      
    } catch (error) {
      console.error(`[${pluginName}] ❌ 生成失败:`, error.message)
    } finally {
      isGenerating = false
    }
  }
  
  function shouldWatch(filePath) {
    return watchPaths.some(pattern => {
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
      if (!enabled) return
      
      // 初始生成
      generateTypes()
    },
    
    handleHotUpdate({ file, server }) {
      if (!enabled) return
      
      const relativePath = path.relative(process.cwd(), file)
      
      if (shouldWatch(relativePath)) {
        console.log(`[${pluginName}] 📁 检测到文件变化: ${relativePath}`)
        debounceGenerate()
      }
    },
    
    configureServer(server) {
      if (!enabled) return
      
      // 添加自定义命令
      server.middlewares.use('/__generate-types', (req, res) => {
        generateTypes()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ success: true, message: '类型已重新生成' }))
      })
    }
  }
}

module.exports = autoGenerateTypesPlugin
