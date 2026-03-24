#!/usr/bin/env node

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { spawn } from 'node:child_process'
import readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

const ROOT = path.resolve(process.cwd())
const PACKAGES_DIR = path.join(ROOT, 'packages')
const TARBALL_DIR = path.join(ROOT, '.release-tarballs')
const INTERNAL_SCOPE = '@xiaou66/'

function parseArgs(argv) {
  const args = {
    all: false,
    selected: null,
    bump: null,
    preid: 'beta',
    dryRun: false,
    publish: true,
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
    if (token === '--packages') {
      const value = argv[i + 1]
      if (!value) {
        throw new Error('Missing value for --packages')
      }
      args.selected = value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
      i += 1
      continue
    }
    if (token === '--bump') {
      const value = argv[i + 1]
      if (!value) {
        throw new Error('Missing value for --bump')
      }
      args.bump = value
      i += 1
      continue
    }
    if (token === '--preid') {
      const value = argv[i + 1]
      if (!value) {
        throw new Error('Missing value for --preid')
      }
      args.preid = value
      i += 1
      continue
    }
  }

  return args
}

function isPublishablePackage(pkgJson) {
  return Boolean(!pkgJson.private && pkgJson.name && pkgJson.scripts && pkgJson.scripts.publish)
}

function collectInternalDeps(pkgJson) {
  const depFields = [pkgJson.dependencies, pkgJson.optionalDependencies]
  const names = new Set()

  for (const deps of depFields) {
    if (!deps) continue
    for (const [depName] of Object.entries(deps)) {
      if (depName.startsWith(INTERNAL_SCOPE)) {
        names.add(depName)
      }
    }
  }

  return [...names]
}

function parseVersion(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/.exec(version)
  if (!match) {
    throw new Error(`Unsupported version format: ${version}`)
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    pre: match[4] ?? null,
  }
}

function bumpVersion(version, bumpType, preid) {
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
  if (bumpType === 'prerelease') {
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

  throw new Error(`Unsupported bump type: ${bumpType}`)
}

async function runCommand({ cmd, args, cwd, dryRun }) {
  const cmdString = [cmd, ...args].join(' ')
  console.log(`\n$ (${cwd}) ${cmdString}`)

  if (dryRun) {
    return
  }

  await new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd,
      stdio: 'inherit',
      shell: false,
    })

    child.on('error', reject)
    child.on('close', (code) => {
      if (code === 0) {
        resolve()
        return
      }
      reject(new Error(`Command failed with exit code ${code}: ${cmdString}`))
    })
  })
}

function uniqueTopologicalOrder(executionSet, packagesMap) {
  const visiting = new Set()
  const visited = new Set()
  const ordered = []

  const visit = (name, chain = []) => {
    if (visited.has(name)) return
    if (visiting.has(name)) {
      const cyclePath = [...chain, name].join(' -> ')
      throw new Error(`Dependency cycle detected: ${cyclePath}`)
    }

    visiting.add(name)
    const pkg = packagesMap.get(name)
    if (!pkg) {
      throw new Error(`Unknown package in graph: ${name}`)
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

function collectPrerequisites(selectedNames, packagesMap) {
  const prerequisites = new Set()

  const dfs = (name) => {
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

async function readPackages() {
  const dirents = await fs.readdir(PACKAGES_DIR, { withFileTypes: true })
  const packages = []

  for (const dirent of dirents) {
    if (!dirent.isDirectory()) continue

    const packageDir = path.join(PACKAGES_DIR, dirent.name)
    const packageJsonPath = path.join(packageDir, 'package.json')

    try {
      const content = await fs.readFile(packageJsonPath, 'utf8')
      const pkgJson = JSON.parse(content)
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
      // Ignore non-package directories.
    }
  }

  const packagesMap = new Map()
  for (const item of packages) {
    const internalDeps = collectInternalDeps(item.pkgJson).filter((depName) =>
      packages.some((pkg) => pkg.pkgJson.name === depName),
    )
    packagesMap.set(item.pkgJson.name, {
      ...item,
      internalDeps,
    })
  }

  return packagesMap
}

function renderPackageList(packages) {
  return packages
    .map((pkg, idx) => {
      const deps = pkg.internalDeps.length > 0 ? ` deps: ${pkg.internalDeps.join(', ')}` : ' deps: (none)'
      return `${idx + 1}. ${pkg.pkgJson.name} (${pkg.pkgJson.version})${deps}`
    })
    .join('\n')
}

async function promptUserSelection(sortedPackages, cliArgs) {
  if (cliArgs.all) {
    return {
      selectedNames: new Set(sortedPackages.map((pkg) => pkg.pkgJson.name)),
      bumpType: cliArgs.bump ?? 'patch',
    }
  }

  if (cliArgs.selected && cliArgs.selected.length > 0) {
    const selectedSet = new Set(cliArgs.selected)
    return {
      selectedNames: selectedSet,
      bumpType: cliArgs.bump ?? 'patch',
    }
  }

  const rl = readline.createInterface({ input, output })
  try {
    console.log('\n可发布项目：')
    console.log(renderPackageList(sortedPackages))
    console.log('a. all (全部发布项目)')

    const selection = (await rl.question('\n请输入要发布的项目编号（可逗号分隔）或输入 a: ')).trim()

    let selectedNames
    if (selection.toLowerCase() === 'a' || selection.toLowerCase() === 'all') {
      selectedNames = new Set(sortedPackages.map((pkg) => pkg.pkgJson.name))
    } else {
      const indices = selection
        .split(',')
        .map((item) => Number(item.trim()))
        .filter((num) => Number.isInteger(num) && num >= 1 && num <= sortedPackages.length)

      if (indices.length === 0) {
        throw new Error('未选择有效项目。')
      }

      selectedNames = new Set(indices.map((idx) => sortedPackages[idx - 1].pkgJson.name))
    }

    const bumpAnswer = (await rl.question('版本升级类型（patch/minor/major/prerelease，默认 patch）: ')).trim()
    const bumpType = bumpAnswer || 'patch'

    return {
      selectedNames,
      bumpType,
    }
  } finally {
    rl.close()
  }
}

function validateBumpType(type) {
  return ['patch', 'minor', 'major', 'prerelease'].includes(type)
}

async function writePackageJson(packageJsonPath, pkgJson, dryRun) {
  const nextContent = `${JSON.stringify(pkgJson, null, 2)}\n`
  if (dryRun) {
    return
  }
  await fs.writeFile(packageJsonPath, nextContent, 'utf8')
}

async function ensureDir(targetDir, dryRun) {
  if (dryRun) {
    return
  }
  await fs.mkdir(targetDir, { recursive: true })
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const packagesMap = await readPackages()
  const sortedPackages = [...packagesMap.values()].sort((a, b) => a.pkgJson.name.localeCompare(b.pkgJson.name))

  if (sortedPackages.length === 0) {
    throw new Error('No publishable packages found under packages/*')
  }

  const { selectedNames, bumpType } = await promptUserSelection(sortedPackages, args)

  if (!validateBumpType(bumpType)) {
    throw new Error(`Invalid bump type: ${bumpType}`)
  }

  for (const selected of selectedNames) {
    if (!packagesMap.has(selected)) {
      throw new Error(`Selected package not found: ${selected}`)
    }
  }

  const prerequisites = collectPrerequisites(selectedNames, packagesMap)
  const executionSet = new Set([...selectedNames, ...prerequisites])
  const executionOrder = uniqueTopologicalOrder(executionSet, packagesMap)

  const bumpedPackages = []
  for (const name of executionOrder) {
    if (!selectedNames.has(name)) continue
    const pkg = packagesMap.get(name)
    const prevVersion = pkg.pkgJson.version
    const nextVersion = bumpVersion(prevVersion, bumpType, args.preid)
    pkg.pkgJson.version = nextVersion
    bumpedPackages.push({ name, prevVersion, nextVersion, packageJsonPath: pkg.packageJsonPath })
  }

  for (const item of bumpedPackages) {
    console.log(`version bump: ${item.name} ${item.prevVersion} -> ${item.nextVersion}`)
    await writePackageJson(item.packageJsonPath, packagesMap.get(item.name).pkgJson, args.dryRun)
  }

  await ensureDir(TARBALL_DIR, args.dryRun)

  console.log('\nExecution order:')
  executionOrder.forEach((name, idx) => {
    const role = selectedNames.has(name) ? 'selected (bump + pack + publish?)' : 'prerequisite (pack only)'
    console.log(`${idx + 1}. ${name} - ${role}`)
  })

  for (const name of executionOrder) {
    const pkg = packagesMap.get(name)
    const cwd = pkg.packageDir

    if (pkg.pkgJson.scripts && pkg.pkgJson.scripts.build) {
      await runCommand({ cmd: 'pnpm', args: ['run', 'build'], cwd, dryRun: args.dryRun })
    }

    await runCommand({
      cmd: 'pnpm',
      args: ['pack', '--pack-destination', TARBALL_DIR],
      cwd,
      dryRun: args.dryRun,
    })

    const shouldPublish = args.publish && selectedNames.has(name)
    if (shouldPublish) {
      await runCommand({
        cmd: 'pnpm',
        args: ['publish', '--no-git-checks'],
        cwd,
        dryRun: args.dryRun,
      })
    }
  }

  console.log('\nDone.')
  console.log(`Tarballs directory: ${TARBALL_DIR}`)
  if (args.dryRun) {
    console.log('Dry-run mode enabled, no file or network changes were made.')
  }
}

main().catch((error) => {
  console.error('\nRelease script failed:')
  console.error(error.message)
  process.exit(1)
})
