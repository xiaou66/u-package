#!/usr/bin/env node

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { spawn } from 'node:child_process'
import readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

type BumpType = 'patch' | 'minor' | 'major' | 'prerelease'

interface CliArgs {
  all: boolean
  selected: string[] | null
  bump: BumpType | null
  preid: string
  dryRun: boolean
  publish: boolean
  skipAuthCheck: boolean
}

interface PackageJson {
  name?: string
  version?: string
  private?: boolean
  scripts?: Record<string, string>
  dependencies?: Record<string, string>
  optionalDependencies?: Record<string, string>
}

interface PackageMeta {
  dirName: string
  packageDir: string
  packageJsonPath: string
  pkgJson: PackageJson
  internalDeps: string[]
}

interface VersionParts {
  major: number
  minor: number
  patch: number
  pre: string | null
}

const ROOT = path.resolve(process.cwd())
const PACKAGES_DIR = path.join(ROOT, 'packages')
const TARBALL_DIR = path.join(ROOT, '.release-tarballs')
const INTERNAL_SCOPE = '@xiaou66/'

/**
 * 输出结构化日志，便于发布时快速定位当前阶段。
 */
function logStage(stage: string, message: string): void {
  console.log(`[发布脚本][${stage}] ${message}`)
}

/**
 * 解析命令行参数。
 */
function parseArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    all: false,
    selected: null,
    bump: null,
    preid: 'beta',
    dryRun: false,
    publish: true,
    skipAuthCheck: false,
  }

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]

    if (token === '--all') {
      args.all = true
      continue
    }
    if (token === '--dry-run') {
      args.dryRun = true
      continue
    }
    if (token === '--no-publish') {
      args.publish = false
      continue
    }
    if (token === '--publish') {
      args.publish = true
      continue
    }
    if (token === '--skip-auth-check') {
      args.skipAuthCheck = true
      continue
    }
    if (token === '--packages') {
      const value = argv[i + 1]
      if (!value) {
        throw new Error('参数错误：--packages 缺少值')
      }
      args.selected = value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
      i += 1
      continue
    }
    if (token === '--bump') {
      const value = argv[i + 1] as BumpType | undefined
      if (!value) {
        throw new Error('参数错误：--bump 缺少值')
      }
      args.bump = value
      i += 1
      continue
    }
    if (token === '--preid') {
      const value = argv[i + 1]
      if (!value) {
        throw new Error('参数错误：--preid 缺少值')
      }
      args.preid = value
      i += 1
    }
  }

  return args
}

/**
 * 识别可发布包：非 private 且存在 name/version。
 * 注意：不要依赖 scripts.publish，因为 publish 是 npm 生命周期钩子名，
 * 误用会导致发布流程中触发二次发布。
 */
function isPublishablePackage(pkgJson: PackageJson): boolean {
  return Boolean(!pkgJson.private && pkgJson.name && pkgJson.version)
}

/**
 * 提取内部依赖，仅关心运行时依赖链路。
 */
function collectInternalDeps(pkgJson: PackageJson): string[] {
  const depFields = [pkgJson.dependencies, pkgJson.optionalDependencies]
  const names = new Set<string>()

  for (const deps of depFields) {
    if (!deps) continue
    for (const depName of Object.keys(deps)) {
      if (depName.startsWith(INTERNAL_SCOPE)) {
        names.add(depName)
      }
    }
  }

  return [...names]
}

/**
 * 解析 semver（仅支持 MAJOR.MINOR.PATCH[-PRERELEASE]）。
 */
function parseVersion(version: string): VersionParts {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/.exec(version)
  if (!match) {
    throw new Error(`不支持的版本格式：${version}`)
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    pre: match[4] ?? null,
  }
}

/**
 * 仅用于本脚本的版本升级策略。
 */
function bumpVersion(version: string, bumpType: BumpType, preid: string): string {
  const parsed = parseVersion(version)

  if (bumpType === 'major') {
    return `${parsed.major + 1}.0.0`
  }
  if (bumpType === 'minor') {
    return `${parsed.major}.${parsed.minor + 1}.0`
  }
  if (bumpType === 'patch') {
    return `${parsed.major}.${parsed.minor}.${parsed.patch + 1}`
  }

  const prefix = `${parsed.major}.${parsed.minor}.${parsed.patch}`
  const prePattern = new RegExp(`^${preid}\\.(\\d+)$`)

  if (!parsed.pre) {
    return `${prefix}-${preid}.0`
  }

  const preMatch = prePattern.exec(parsed.pre)
  if (!preMatch) {
    return `${prefix}-${preid}.0`
  }

  return `${prefix}-${preid}.${Number(preMatch[1]) + 1}`
}

/**
 * 执行子命令；dry-run 模式下只打印不执行。
 */
async function runCommand(command: {
  cmd: string
  args: string[]
  cwd: string
  dryRun: boolean
  env?: Record<string, string>
}): Promise<void> {
  const { cmd, args, cwd, dryRun, env } = command
  const cmdString = [cmd, ...args].join(' ')
  console.log(`\n$ (${cwd}) ${cmdString}`)

  if (dryRun) {
    return
  }

  await new Promise<void>((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd,
      stdio: 'inherit',
      shell: false,
      env: {
        ...process.env,
        ...(env ?? {}),
      },
    })

    child.on('error', reject)
    child.on('close', (code) => {
      if (code === 0) {
        resolve()
        return
      }
      reject(new Error(`命令执行失败（exit ${code}）：${cmdString}`))
    })
  })
}

/**
 * 运行命令并捕获输出，适用于发布前的鉴权探测。
 */
async function runCommandCapture(command: { cmd: string; args: string[]; cwd: string }): Promise<{ code: number; stdout: string; stderr: string }> {
  const { cmd, args, cwd } = command

  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      shell: false,
    })

    let stdout = ''
    let stderr = ''
    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString()
    })
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString()
    })

    child.on('error', reject)
    child.on('close', (code) => {
      resolve({
        code: code ?? 1,
        stdout,
        stderr,
      })
    })
  })
}

/**
 * 发布前鉴权检查：
 * - 若存在 NODE_AUTH_TOKEN / NPM_TOKEN，则认为使用 token 模式，跳过 whoami。
 * - 否则执行 npm whoami 提前验证登录状态，避免发布到一半才失败。
 */
async function ensureNpmAuth(skipAuthCheck: boolean): Promise<void> {
  if (skipAuthCheck) {
    logStage('AUTH', '已跳过鉴权预检（--skip-auth-check）')
    return
  }

  if (process.env.NODE_AUTH_TOKEN || process.env.NPM_TOKEN) {
    logStage('AUTH', '检测到 NODE_AUTH_TOKEN/NPM_TOKEN，使用 token 鉴权模式')
    return
  }

  logStage('AUTH', '开始执行 npm 登录状态检查（npm whoami）')
  const result = await runCommandCapture({
    cmd: 'npm',
    args: ['whoami', '--registry', 'https://registry.npmjs.org/'],
    cwd: ROOT,
  })

  if (result.code === 0) {
    const username = result.stdout.trim()
    logStage('AUTH', `鉴权通过，当前用户：${username || '(unknown)'}`)
    return
  }

  throw new Error(
    [
      'npm 鉴权检查失败，已中止发布。',
      '建议先执行以下任一方案：',
      '1) npm login --auth-type=legacy --registry=https://registry.npmjs.org/',
      '2) 设置 NODE_AUTH_TOKEN（推荐 CI）',
      '',
      'whoami stderr:',
      result.stderr.trim() || '(empty)',
    ].join('\n'),
  )
}

/**
 * 拓扑排序，确保前置依赖一定先执行。
 */
function topologicalOrder(executionSet: Set<string>, packagesMap: Map<string, PackageMeta>): string[] {
  const visiting = new Set<string>()
  const visited = new Set<string>()
  const ordered: string[] = []

  const visit = (name: string, chain: string[] = []): void => {
    if (visited.has(name)) return
    if (visiting.has(name)) {
      const cyclePath = [...chain, name].join(' -> ')
      throw new Error(`检测到循环依赖：${cyclePath}`)
    }

    visiting.add(name)
    const pkg = packagesMap.get(name)
    if (!pkg) {
      throw new Error(`依赖图中存在未知包：${name}`)
    }

    for (const depName of pkg.internalDeps) {
      if (!executionSet.has(depName)) continue
      visit(depName, [...chain, name])
    }

    visiting.delete(name)
    visited.add(name)
    ordered.push(name)
  }

  for (const name of executionSet) {
    visit(name)
  }

  return ordered
}

/**
 * 计算“选中包”所需的全部前置依赖（递归）。
 */
function collectPrerequisites(selectedNames: Set<string>, packagesMap: Map<string, PackageMeta>): Set<string> {
  const prerequisites = new Set<string>()

  const dfs = (name: string): void => {
    const pkg = packagesMap.get(name)
    if (!pkg) return

    for (const depName of pkg.internalDeps) {
      if (!packagesMap.has(depName)) continue
      if (selectedNames.has(depName)) continue
      if (prerequisites.has(depName)) continue

      prerequisites.add(depName)
      dfs(depName)
    }
  }

  for (const selected of selectedNames) {
    dfs(selected)
  }

  return prerequisites
}

/**
 * 从 packages/* 读取可发布包并建立依赖图。
 */
async function readPackages(): Promise<Map<string, PackageMeta>> {
  const dirents = await fs.readdir(PACKAGES_DIR, { withFileTypes: true })
  const packages: Array<Omit<PackageMeta, 'internalDeps'>> = []

  for (const dirent of dirents) {
    if (!dirent.isDirectory()) continue

    const packageDir = path.join(PACKAGES_DIR, dirent.name)
    const packageJsonPath = path.join(packageDir, 'package.json')

    try {
      const content = await fs.readFile(packageJsonPath, 'utf8')
      const pkgJson: PackageJson = JSON.parse(content)

      if (!isPublishablePackage(pkgJson)) {
        continue
      }

      packages.push({
        dirName: dirent.name,
        packageDir,
        packageJsonPath,
        pkgJson,
      })
    } catch {
      // 忽略非 package 目录。
    }
  }

  const packageNames = new Set(packages.map((item) => item.pkgJson.name as string))
  const packagesMap = new Map<string, PackageMeta>()

  for (const item of packages) {
    const internalDeps = collectInternalDeps(item.pkgJson).filter((depName) => packageNames.has(depName))
    packagesMap.set(item.pkgJson.name as string, {
      ...item,
      internalDeps,
    })
  }

  return packagesMap
}

function renderPackageList(packages: PackageMeta[]): string {
  return packages
    .map((pkg, idx) => {
      const deps = pkg.internalDeps.length > 0 ? `依赖: ${pkg.internalDeps.join(', ')}` : '依赖: (无)'
      return `${idx + 1}. ${pkg.pkgJson.name} (${pkg.pkgJson.version}) | ${deps}`
    })
    .join('\n')
}

/**
 * 交互选择发布目标；非交互参数优先。
 */
async function promptUserSelection(sortedPackages: PackageMeta[], cliArgs: CliArgs): Promise<{ selectedNames: Set<string>; bumpType: BumpType }> {
  if (cliArgs.all) {
    return {
      selectedNames: new Set(sortedPackages.map((pkg) => pkg.pkgJson.name as string)),
      bumpType: cliArgs.bump ?? 'patch',
    }
  }

  if (cliArgs.selected && cliArgs.selected.length > 0) {
    return {
      selectedNames: new Set(cliArgs.selected),
      bumpType: cliArgs.bump ?? 'patch',
    }
  }

  const rl = readline.createInterface({ input, output })
  try {
    console.log('\n可发布项目列表：')
    console.log(renderPackageList(sortedPackages))
    console.log('a. all（全部可发布项目）')

    const selection = (await rl.question('\n请输入项目编号（可逗号分隔）或输入 a: ')).trim()

    let selectedNames: Set<string>
    if (selection.toLowerCase() === 'a' || selection.toLowerCase() === 'all') {
      selectedNames = new Set(sortedPackages.map((pkg) => pkg.pkgJson.name as string))
    } else {
      const indices = selection
        .split(',')
        .map((item) => Number(item.trim()))
        .filter((num) => Number.isInteger(num) && num >= 1 && num <= sortedPackages.length)

      if (indices.length === 0) {
        throw new Error('未选择有效项目')
      }

      selectedNames = new Set(indices.map((idx) => sortedPackages[idx - 1].pkgJson.name as string))
    }

    const bumpAnswer = (await rl.question('版本升级类型（patch/minor/major/prerelease，默认 patch）: ')).trim() as BumpType | ''
    const bumpType = (bumpAnswer || 'patch') as BumpType

    return { selectedNames, bumpType }
  } finally {
    rl.close()
  }
}

function validateBumpType(type: string): type is BumpType {
  return ['patch', 'minor', 'major', 'prerelease'].includes(type)
}

async function writePackageJson(packageJsonPath: string, pkgJson: PackageJson, dryRun: boolean): Promise<void> {
  const nextContent = `${JSON.stringify(pkgJson, null, 2)}\n`
  if (dryRun) return
  await fs.writeFile(packageJsonPath, nextContent, 'utf8')
}

async function ensureDir(targetDir: string, dryRun: boolean): Promise<void> {
  if (dryRun) return
  await fs.mkdir(targetDir, { recursive: true })
}

async function main(): Promise<void> {
  logStage('START', '开始解析发布参数')
  const args = parseArgs(process.argv.slice(2))

  logStage('SCAN', `扫描包目录：${PACKAGES_DIR}`)
  const packagesMap = await readPackages()
  const sortedPackages = [...packagesMap.values()].sort((a, b) => (a.pkgJson.name as string).localeCompare(b.pkgJson.name as string))

  if (sortedPackages.length === 0) {
    throw new Error('未找到可发布包（packages/* 下无符合规则的 package）')
  }

  const { selectedNames, bumpType } = await promptUserSelection(sortedPackages, args)

  if (!validateBumpType(bumpType)) {
    throw new Error(`非法 bump 类型：${bumpType}`)
  }

  for (const selected of selectedNames) {
    if (!packagesMap.has(selected)) {
      throw new Error(`选择的包不存在：${selected}`)
    }
  }

  const prerequisites = collectPrerequisites(selectedNames, packagesMap)
  const executionSet = new Set([...selectedNames, ...prerequisites])
  const executionOrder = topologicalOrder(executionSet, packagesMap)

  logStage('PLAN', `选中包数量：${selectedNames.size}，前置依赖数量：${prerequisites.size}`)

  if (args.publish) {
    await ensureNpmAuth(args.skipAuthCheck)
  }

  const bumpedPackages: Array<{ name: string; prevVersion: string; nextVersion: string; packageJsonPath: string }> = []

  const publishedPackages: Array<{ name: string; version: string }> = []

  for (const name of executionOrder) {
    if (!selectedNames.has(name)) continue

    const pkg = packagesMap.get(name) as PackageMeta
    const prevVersion = pkg.pkgJson.version
    if (!prevVersion) {
      throw new Error(`包缺少 version 字段：${name}`)
    }

    const nextVersion = bumpVersion(prevVersion, bumpType, args.preid)
    pkg.pkgJson.version = nextVersion

    bumpedPackages.push({
      name,
      prevVersion,
      nextVersion,
      packageJsonPath: pkg.packageJsonPath,
    })
  }

  if (bumpedPackages.length > 0) {
    logStage('BUMP', '即将修改选中包版本：')
  }
  for (const item of bumpedPackages) {
    console.log(`- ${item.name}: ${item.prevVersion} -> ${item.nextVersion}`)
    await writePackageJson(item.packageJsonPath, (packagesMap.get(item.name) as PackageMeta).pkgJson, args.dryRun)
  }

  await ensureDir(TARBALL_DIR, args.dryRun)

  logStage('ORDER', '执行顺序如下：')
  executionOrder.forEach((name, idx) => {
    const role = selectedNames.has(name) ? '选中包（升版本 + 打包 + 可发布）' : '前置包（仅打包）'
    console.log(`${idx + 1}. ${name} - ${role}`)
  })

  for (const name of executionOrder) {
    const pkg = packagesMap.get(name) as PackageMeta
    const cwd = pkg.packageDir

    logStage('BUILD', `处理包：${name}`)

    if (pkg.pkgJson.scripts?.build) {
      await runCommand({ cmd: 'pnpm', args: ['run', 'build'], cwd, dryRun: args.dryRun })
    } else {
      logStage('BUILD', `${name} 未定义 build 脚本，跳过构建`) 
    }

    await runCommand({
      cmd: 'pnpm',
      args: ['pack', '--pack-destination', TARBALL_DIR],
      cwd,
      dryRun: args.dryRun,
      env: {
        npm_config_ignore_scripts: 'true',
      },
    })

    const shouldPublish = args.publish && selectedNames.has(name)
    if (shouldPublish) {
      await runCommand({
        cmd: 'pnpm',
        args: ['publish', '--no-git-checks', '--access', 'public', '--registry', 'https://registry.npmjs.org/'],
        cwd,
        dryRun: args.dryRun,
        env: {
          npm_config_ignore_scripts: 'true',
        },
      })

      if (!args.dryRun) {
        publishedPackages.push({
          name,
          version: pkg.pkgJson.version as string,
        })
      }
    } else {
      logStage('PUBLISH', `${name} 跳过发布`) 
    }
  }

  logStage('DONE', `流程完成，tarball 输出目录：${TARBALL_DIR}`)
  if (publishedPackages.length > 0) {
    logStage('DONE', '已发布包版本如下：')
    for (const item of publishedPackages) {
      console.log(`- ${item.name}@${item.version}`)
    }
  }
  if (args.dryRun) {
    logStage('DONE', '当前为 dry-run，未实际改文件/发布')
  }
}

main().catch((error: Error) => {
  console.error('\n[发布脚本][ERROR] 执行失败')
  console.error(error.message)
  process.exit(1)
})
