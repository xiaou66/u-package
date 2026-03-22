---
title: u-styles 使用说明
description: 说明 u-styles 在 TypeScript、CSS、Less 和运行时中的推荐用法。
---

# u-styles 使用说明

## 快速事实

- 主入口：`@xiaou66/u-styles`
- Token 子路径：`@xiaou66/u-styles/tokens`
- 运行时子路径：`@xiaou66/u-styles/runtime`
- 样式入口：`@xiaou66/u-styles/theme.css`
- Less 入口：`@xiaou66/u-styles/theme.less`

## 何时阅读

- 你准备在业务代码里直接消费共享 token
- 你需要在应用启动时注入全局 CSS 变量
- 你的项目仍然依赖 Less，但想使用统一的主题输出
- 你要在运行时切换明暗主题
- 你在排查接入错误，想确认正确的导入方式

## 事实来源

- `u-package/packages/u-styles/docs/usage.md`

## 相关文件

- `u-package/packages/u-styles/package.json`
- `u-package/packages/u-styles/src/index.ts`
- `u-package/packages/u-styles/src/tokens.ts`
- `u-package/packages/u-styles/src/runtime/index.ts`
- `u-package/packages/u-styles/src/themes/index.ts`

## TS 使用

TS 场景优先使用包导出，而不是相对路径。

```ts
import { lightTheme, darkTheme, applyTheme } from '@xiaou66/u-styles'
import { semanticKeys, legacyAliasMap } from '@xiaou66/u-styles/tokens'
import type { ThemeContract } from '@xiaou66/u-styles/tokens'
```

推荐做法：

- 只需要常用对象时，优先从主入口导入
- 需要完整 token 面时，再使用 `tokens` 子路径
- 需要类型约束时，用 `ThemeContract` 描述主题结构
- 仅在迁移或排障时使用 `legacyAliasMap`

不推荐做法：

- 从 `./tokens`、`./runtime` 之类相对路径导入公共 API
- 在业务层把旧别名当成新的标准命名

## CSS 使用

在应用启动阶段引入一次全局 CSS 输出：

```ts
import '@xiaou66/u-styles/theme.css'
```

然后直接消费变量：

```css
.card {
  color: var(--u-text-primary);
  background: var(--u-surface-page);
  border-radius: var(--u-radius-md);
}
```

要点：

- `theme.css` 适合现代 CSS 变量消费方
- 浅色值通常挂在 `:root`
- 深色值通过主题模式选择器切换
- 兼容别名会一并输出，便于旧代码迁移

## Less 使用

只有在项目还需要 Less 时，才引入 Less 入口。

```less
@import "@xiaou66/u-styles/theme.less";

.card {
  color: var(--u-text-primary);
  background: var(--u-surface-page);
}
```

要点：

- `theme.less` 是生成结果，不是源头
- 不要把新的共享 token 定义写回旧的兼容 Less 文件
- 如果项目已经可以直接消费 CSS 变量，优先走 CSS 入口

## Runtime 使用

运行时切换主题时，使用 `runtime` 子路径。

```ts
import { applyTheme } from '@xiaou66/u-styles/runtime'

applyTheme('dark')
applyTheme('light')
```

如果要指定挂载目标，也可以显式传入：

```ts
import { applyTheme } from '@xiaou66/u-styles/runtime'

const root = document.querySelector('html')

if (root) {
  applyTheme('dark', { target: root })
}
```

## 常见错误

- 使用相对路径导入公共 API
- 直接引用旧的兼容 Less 文件来新增共享 token
- 把 `legacyAliasMap` 误当作新的 canonical API
- 在业务包里复制一份 token 值，而不是复用 `u-styles`
- 同时混用多套主题入口，导致变量来源不清

## 文档导航

- 想查看完整的 CSS 变量参考页，读 [CSS 变量](/zh/packages/u-styles/css-variables/)
- 想确认 token 分层和主题模型，读 [架构设计](/zh/packages/u-styles/architecture/)
- 想了解修改 token 的安全流程，读 [维护更新](/zh/packages/u-styles/maintenance/)
- 想回到包级总览，读 [u-styles 概览](/zh/packages/u-styles/)
