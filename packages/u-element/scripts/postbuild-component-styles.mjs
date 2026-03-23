import { promises as fs } from 'node:fs'
import path from 'node:path'
import less from 'less'

const rootDir = process.cwd()
const srcDir = path.join(rootDir, 'src')
const distDir = path.join(rootDir, 'dist')

const isComponentDir = async (name) => {
  if (name.startsWith('__')) return false
  const indexFile = path.join(srcDir, name, 'index.ts')
  try {
    await fs.access(indexFile)
    return true
  } catch {
    return false
  }
}

const readFileSafe = async (filePath) => {
  try {
    return await fs.readFile(filePath, 'utf8')
  } catch {
    return null
  }
}

const resolveStyleEntries = async (componentName) => {
  const indexPath = path.join(srcDir, componentName, 'index.ts')
  const indexSource = await readFileSafe(indexPath)
  if (!indexSource) return []

  const styleImportMatches = [...indexSource.matchAll(/import\s+['"](\.\/style(?:\/index\.less)?)['"]/g)]
  const styleImports = styleImportMatches.map((match) => match[1])
  if (styleImports.length === 0) return []

  const lessFiles = []
  for (const importPath of styleImports) {
    if (importPath === './style/index.less') {
      lessFiles.push(path.join(srcDir, componentName, 'style', 'index.less'))
      continue
    }

    if (importPath === './style') {
      const styleIndexPath = path.join(srcDir, componentName, 'style', 'index.ts')
      const styleIndexSource = await readFileSafe(styleIndexPath)
      if (!styleIndexSource) continue
      const lessMatches = [...styleIndexSource.matchAll(/import\s+['"](\.\/[^'"]+\.less)['"]/g)]
      for (const lessMatch of lessMatches) {
        const lessPath = lessMatch[1].replace('./', '')
        lessFiles.push(path.join(srcDir, componentName, 'style', lessPath))
      }
    }
  }

  return lessFiles
}

const compileLessFile = async (lessPath) => {
  const source = await readFileSafe(lessPath)
  if (!source) return ''
  const { css } = await less.render(source, {
    filename: lessPath,
    javascriptEnabled: true,
    compress: true,
  })
  return css.trim()
}

const writeComponentStyle = async (componentName, cssContent) => {
  const outDir = path.join(distDir, componentName)
  await fs.mkdir(outDir, { recursive: true })
  const outFile = path.join(outDir, 'style.css')
  await fs.writeFile(outFile, `${cssContent}\n`, 'utf8')
}

const injectComponentStyleImport = async (componentName) => {
  const jsEntry = path.join(distDir, componentName, 'index.es.js')
  const source = await readFileSafe(jsEntry)
  if (!source) return

  const themeImport = 'import "@xiaou66/u-styles/theme.css";\n'
  const styleImport = 'import "./style.css";\n'
  const hasThemeImport = source.includes('import "@xiaou66/u-styles/theme.css";')
  const hasStyleImport = source.includes('import "./style.css";')
  if (hasThemeImport && hasStyleImport) return

  const prefix = `${hasThemeImport ? '' : themeImport}${hasStyleImport ? '' : styleImport}`
  if (source.startsWith('/* empty css')) {
    const cleaned = source.replace(/^\/\* empty css\s*\*\/\s*/m, '')
    await fs.writeFile(jsEntry, `${prefix}${cleaned}`, 'utf8')
    return
  }

  await fs.writeFile(jsEntry, `${prefix}${source}`, 'utf8')
}

const run = async () => {
  const entries = await fs.readdir(srcDir, { withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const componentName = entry.name
    if (!(await isComponentDir(componentName))) continue

    const lessEntries = await resolveStyleEntries(componentName)
    if (lessEntries.length === 0) continue

    const cssParts = []
    for (const lessFile of lessEntries) {
      const css = await compileLessFile(lessFile)
      if (css) cssParts.push(css)
    }
    if (cssParts.length === 0) continue

    await writeComponentStyle(componentName, cssParts.join('\n'))
    await injectComponentStyleImport(componentName)
  }
}

run().catch((error) => {
  console.error('[postbuild-component-styles] failed:', error)
  process.exitCode = 1
})
