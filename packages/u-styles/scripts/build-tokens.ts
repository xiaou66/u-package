import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { buildThemeCss } from '../src/generators/css-vars'
import { buildThemeLess } from '../src/generators/less-vars'

async function main() {
  const distDir = resolve(process.cwd(), 'dist')
  await mkdir(distDir, { recursive: true })

  await writeFile(resolve(distDir, 'theme.css'), `${buildThemeCss()}\n`, 'utf8')
  await writeFile(resolve(distDir, 'theme.less'), `${buildThemeLess()}\n`, 'utf8')
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err)
  process.exitCode = 1
})

