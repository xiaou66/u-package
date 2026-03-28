import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { buildThemeCss } from '../src/generators/css-vars'
import { buildThemeLess } from '../src/generators/less-vars'
import { verifyOutput } from '../src/pipeline/verify/verify-output'

async function main() {
  const distDir = resolve(process.cwd(), 'dist')
  await mkdir(distDir, { recursive: true })

  const themeCss = await buildThemeCss()
  const themeLess = await buildThemeLess()

  verifyOutput({ themeCss, themeLess })

  await writeFile(resolve(distDir, 'theme.css'), `${themeCss}\n`, 'utf8')
  await writeFile(resolve(distDir, 'theme.less'), `${themeLess}\n`, 'utf8')
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err)
  process.exitCode = 1
})
