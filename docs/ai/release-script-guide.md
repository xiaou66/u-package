# u-package 发布脚本说明（给 AI）

本文档是 `scripts/publish-packages.ts` 的维护依据，用于未来新增包时保持发布流程可持续。

## 1. 脚本目标

- 允许用户选择一个或多个项目发布。
- 若选择项目存在前置依赖包，前置依赖包需要按顺序执行 `build + pack`，但不升版本。
- 若选择全部项目，按依赖拓扑顺序执行，避免下游先于上游打包/发布。
- 仅用户明确选择的项目会升版本。

## 2. 入口命令

在仓库根目录 `u-package` 执行：

```bash
pnpm run release:packages
```

无副作用预演：

```bash
pnpm run release:packages:dry
```

非交互模式（示例）：

```bash
pnpm dlx tsx ./scripts/publish-packages.ts --packages @xiaou66/u-web-ui --bump patch --dry-run
pnpm dlx tsx ./scripts/publish-packages.ts --all --bump minor
pnpm dlx tsx ./scripts/publish-packages.ts --packages @xiaou66/u-styles,@xiaou66/u-element-plus --bump prerelease --preid rc --no-publish
pnpm dlx tsx ./scripts/publish-packages.ts --packages @xiaou66/u-web-ui --bump patch --skip-auth-check
```

## 3. 包识别规则

脚本只会纳入“可发布包”：

- `package.json` 存在 `name`
- `package.json` 存在 `version`
- 非 `private`

注意：
- 不要使用 `scripts.publish` 作为识别条件，也不要定义 `publish` 脚本调用 `npm publish`。
- `publish` 是 npm 生命周期钩子名，和 `pnpm publish` 同时使用时会触发二次发布风险。

当前扫描路径固定为：`packages/*/package.json`。

## 4. 依赖图规则

- 仅从 `dependencies` 和 `optionalDependencies` 收集前置依赖。
- 仅处理内部依赖（包名以 `@xiaou66/` 开头，且在本仓库可发布包集合中存在）。
- 使用拓扑排序保证执行顺序：前置包一定先于后置包。

## 5. 执行规则

对执行集合中的每个包，顺序执行：

1. `pnpm run build`（若存在 build 脚本）
2. `pnpm pack --pack-destination .release-tarballs`（通过环境变量 `npm_config_ignore_scripts=true` 关闭 lifecycle）
3. 若是用户选中包且开启发布：`pnpm publish --no-git-checks --access public --registry https://registry.npmjs.org/`（同样通过 `npm_config_ignore_scripts=true` 关闭 lifecycle）

发布前鉴权预检：
- 默认执行 `npm whoami --registry=https://registry.npmjs.org/`
- 若环境变量存在 `NODE_AUTH_TOKEN` / `NPM_TOKEN`，自动走 token 模式并跳过 `whoami`
- 可用 `--skip-auth-check` 显式跳过（不推荐）

版本规则：

- 仅选中包升版本（`patch` / `minor` / `major` / `prerelease`）
- 前置依赖包不升版本

## 6. 新增包时 AI 必做检查清单

当新增一个可发布包时，必须同时满足：

1. `packages/<new-package>/package.json` 中包含 `name`、`version`。
2. 包不是 `private: true`。
3. 不要定义 `scripts.publish`；如需手动命令，使用 `release:npm` 之类的非生命周期名称。
4. 内部依赖写在 `dependencies`（或 `optionalDependencies`）里，确保脚本可推导前置顺序。
5. 可运行 `pnpm run build`（若定义了 build）。
6. 在根目录执行一次：
   - `pnpm run release:packages:dry`
   - 用交互或 `--packages` 验证新包可被识别且顺序正确。

## 7. 维护边界（避免过度设计）

- 不在脚本中引入复杂发布状态机或数据库。
- 不自动执行 git commit / tag / push。
- 不在本脚本中管理 changelog 生成。

如需扩展能力（例如自动生成 release notes），应新增独立脚本，而不是把当前脚本演化成巨型工具。
