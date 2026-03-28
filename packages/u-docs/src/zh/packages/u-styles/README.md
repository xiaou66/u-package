---
title: u-styles 概览
description: 了解 u-styles 的定位、输出产物、事实来源和文档入口。
---

# u-styles 概览

## 快速事实

- 包名：`@xiaou66/u-styles`
- 定位：工作区共享样式与设计令牌核心
- 事实源：`u-package/packages/u-styles/src/`
- 生成产物：`dist/index.es.js`、`dist/tokens.es.js`、`dist/runtime.es.js`、`dist/theme.css`、`dist/theme.less`
- 兼容文件：`theme-light.less`、`theme-dark.less` 仍保留为迁移兼容层，但不是新的定义入口

## 何时阅读

- 第一次接触 `u-styles`，需要先确认它负责什么、不负责什么
- 你想把样式、主题或 token 作为共享能力接入其他包
- 你需要判断某个值应该来自 `src/`、生成资产，还是兼容别名
- 你在整理文档导航，想快速跳到使用、架构或维护页面

## 事实来源

- `u-package/packages/u-styles/README.md`
- `u-package/packages/u-styles/docs/index.md`

## 相关文件

- `u-package/packages/u-styles/package.json`
- `u-package/packages/u-styles/src/index.ts`
- `u-package/packages/u-styles/src/tokens.ts`
- `u-package/packages/u-styles/src/runtime/index.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`

## 包定位

`u-styles` 是 `u-package` 工作区的共享样式基座。它提供统一的 token 定义、主题映射、CSS 变量输出和运行时主题切换能力，供其他包复用，而不是让每个包各自维护一套颜色、间距或主题规则。

从使用者视角看，它有三个明确角色：

- 作为设计系统的共享语义层，给应用代码提供稳定的 token 入口
- 作为样式输出层，向 CSS 和 Less 消费者提供一致的变量结果
- 作为迁移层，保留少量旧别名，确保历史消费方能够平滑过渡

## 输出产物

站点文档中的“输出产物”指的是包构建后的公开结果，而不是源码目录里的临时文件。

### 公开构建物

- `dist/index.es.js`：主入口，适合大多数 TS/JS 场景
- `dist/tokens.es.js`：token 子路径入口，适合需要完整 token 面的场景
- `dist/runtime.es.js`：运行时主题切换入口
- `dist/theme.css`：全局 CSS 变量输出
- `dist/theme.less`：Less 兼容输出

### 迁移兼容物

- `theme-light.less`
- `theme-dark.less`

这两个文件只应该被视为旧消费方的兼容桥梁。新的共享定义应继续收敛到 `src/`，不要把它们当成新的源头。

## 文档导航

- 需要查看支持的接入方式时，读 [使用说明](/zh/packages/u-styles/usage/)
- 需要理解 token 分层和主题模型时，读 [架构设计](/zh/packages/u-styles/architecture/)
- 需要改 token、主题或兼容别名时，读 [维护更新](/zh/packages/u-styles/maintenance/)
- 需要查看 legacy 变量如何映射到当前产物时，读 [Legacy 变量映射](/zh/packages/u-styles/legacy-theme-variable-mapping/)
- 需要查看跨项目批量替换规则和校验清单时，读 [正则替换清单](/zh/packages/u-styles/legacy-theme-regex-replace-checklist/)
