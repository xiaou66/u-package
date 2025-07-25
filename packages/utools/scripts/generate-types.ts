/**
 * 自动生成 types.ts 文件的脚本
 * 根据导出的组件自动生成 vue-component-type-helpers 类型定义
 */

import fs from 'fs'
import path from 'path'

// 类型定义
interface ComponentInfo {
  name: string
  relativePath: string
  importPath: string
}

const utoolsDir = path.resolve(__dirname, '..')
const srcDir = path.join(utoolsDir, 'src')
const typesFilePath = path.join(srcDir, 'types.ts')

/**
 * 扫描组件导出文件，提取组件信息
 */
export function scanComponentExports(): ComponentInfo[] {
  const components: ComponentInfo[] = []

  // 扫描 src/components 目录下的所有 index.ts 文件
  function scanDirectory(dir: string, basePath: string = ''): void {
    const items = fs.readdirSync(dir)

    for (const item of items) {
      const fullPath = path.join(dir, item)
      const stat = fs.statSync(fullPath)

      if (stat.isDirectory()) {
        scanDirectory(fullPath, path.join(basePath, item))
      } else if (item === 'index.ts') {
        const content = fs.readFileSync(fullPath, 'utf8')
        const exports = extractExports(content, basePath)
        components.push(...exports)
      }
    }
  }

  scanDirectory(path.join(srcDir, 'components'))
  return components
}

/**
 * 从 index.ts 文件中提取组件导出
 */
function extractExports(content: string, basePath: string): ComponentInfo[] {
  const components: ComponentInfo[] = []

  // 匹配 export { default as ComponentName } from './ComponentName.vue'
  const defaultExportRegex = /export\s*{\s*default\s+as\s+(\w+)\s*}\s*from\s*['"]([^'"]+\.vue)['"]/g

  // 匹配 export { ComponentName } from './ComponentName.vue'
  const namedExportRegex = /export\s*{\s*(\w+)\s*}\s*from\s*['"]([^'"]+\.vue)['"]/g

  let match: RegExpExecArray | null

  // 处理 default as 导出
  while ((match = defaultExportRegex.exec(content)) !== null) {
    const [, componentName, relativePath] = match

    if (componentName && isValidComponentName(componentName)) {
      components.push({
        name: componentName,
        relativePath: path.join(basePath, relativePath).replace(/\\/g, '/'),
        importPath: `./${path.join('components', basePath, relativePath).replace(/\\/g, '/')}`
      })
    }
  }

  // 处理命名导出
  while ((match = namedExportRegex.exec(content)) !== null) {
    const [, componentName, relativePath] = match

    if (componentName && isValidComponentName(componentName)) {
      components.push({
        name: componentName,
        relativePath: path.join(basePath, relativePath).replace(/\\/g, '/'),
        importPath: `./${path.join('components', basePath, relativePath).replace(/\\/g, '/')}`
      })
    }
  }

  return components
}

/**
 * 验证组件名称是否有效
 */
function isValidComponentName(name: string): boolean {
  // 只处理以大写字母开头的组件名
  return /^[A-Z][a-zA-Z0-9]*$/.test(name) &&
         !name.includes('Test') &&
         !name.includes('Example')
}

/**
 * 生成 types.ts 文件内容
 */
export function generateTypesFile(components: ComponentInfo[]): string {
  const imports = components.map(comp =>
    `import ${comp.name} from '${comp.importPath}'`
  ).join('\n')

  const typeDefinitions = components.map(comp => `
// ${comp.name} 组件类型
export type ${comp.name}Props = ComponentProps<typeof ${comp.name}>
export type ${comp.name}Emits = ComponentEmit<typeof ${comp.name}>
export type ${comp.name}Slots = ComponentSlots<typeof ${comp.name}>`
  ).join('\n')

  const componentTypeMap = `
// 组件类型映射
export interface ComponentTypeMap {${components.map(comp => `
  ${comp.name}: {
    props: ${comp.name}Props
    emits: ${comp.name}Emits
    slots: ${comp.name}Slots
  }`).join('')}
}`

  const instanceTypes = components.map(comp =>
    `export type ${comp.name}Instance = InstanceType<typeof ${comp.name}>`
  ).join('\n')

  const globalComponents = `
// 全局组件类型声明
declare module 'vue' {
  export interface GlobalComponents {${components.map(comp => `
    ${comp.name}: typeof ${comp.name}`).join('')}
  }
}`

  return `/**
 * 使用 vue-component-type-helpers 的组件类型定义
 * 提供完整的组件 props 智能提示
 *
 * 🤖 此文件由脚本自动生成，请勿手动修改
 * 生成时间: ${new Date().toISOString()}
 * 组件数量: ${components.length}
 */

import type { ComponentProps, ComponentSlots, ComponentEmit } from 'vue-component-type-helpers'
import type { DefineComponent } from 'vue'
${imports}

// 使用 vue-component-type-helpers 提取组件类型${typeDefinitions}
${componentTypeMap}

// 辅助函数：创建带类型提示的组件 props
export function createComponentProps<T extends keyof ComponentTypeMap>(
  componentName: T,
  props: ComponentTypeMap[T]['props']
): ComponentTypeMap[T]['props'] {
  return props
}

// 辅助函数：获取组件 props 类型（用于类型推断）
export function getComponentPropsType<T extends keyof ComponentTypeMap>(
  componentName: T
): ComponentTypeMap[T]['props'] {
  return {} as ComponentTypeMap[T]['props']
}

// 导出组件实例类型
${instanceTypes}
${globalComponents}
`
}

/**
 * 主函数
 */
export function main(): void {
  try {
    console.log('🔍 扫描组件导出...')
    const components = scanComponentExports()

    if (components.length === 0) {
      console.log('⚠️  未找到任何组件导出')
      return
    }

    console.log(`📦 找到 ${components.length} 个组件:`)
    components.forEach(comp => {
      console.log(`   - ${comp.name} (${comp.importPath})`)
    })

    console.log('📝 生成 types.ts 文件...')
    const typesContent = generateTypesFile(components)

    // 备份现有文件
    // if (fs.existsSync(typesFilePath)) {
    //   const backupPath = `${typesFilePath}.backup.${Date.now()}`
    //   fs.copyFileSync(typesFilePath, backupPath)
    //   console.log(`💾 已备份现有文件到: ${path.basename(backupPath)}`)
    // }

    // 写入新文件
    fs.writeFileSync(typesFilePath, typesContent, 'utf8')

    console.log('✅ types.ts 文件生成成功!')
    console.log(`📍 文件位置: ${path.relative(process.cwd(), typesFilePath)}`)

  } catch (error) {
    console.error('❌ 生成失败:', (error as Error).message)
    process.exit(1)
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  main()
}
