---
title: u-styles 架构设计
description: 解释 u-styles 的 token 分层、主题模型、ThemeContract 和兼容别名边界。
---

# u-styles 架构设计

## 快速事实

- 源头目录：`u-package/packages/u-styles/src/`
- 主题契约：`ThemeContract`
- 兼容桥梁：`legacyAliasMap`
- 生成结果：CSS 变量和 Less 变量来自同一套主题映射
- 设计目标：让 canonical 命名稳定，旧命名只承担迁移

## 何时阅读

- 你要判断某个值应该放在 primitive、semantic 还是 theme 层
- 你在修改 token 结构、主题映射或兼容别名
- 你想确认生成资产为什么能同时服务 CSS、Less 和运行时
- 你需要解释 `u-styles` 的 source-of-truth 边界

## 事实来源

- `u-package/packages/u-styles/README.md`
- `u-package/packages/u-styles/docs/index.md`
- `u-package/packages/u-styles/docs/ai-collaboration.md`
- `u-package/packages/u-styles/docs/update-flow.md`

## 相关文件

- `u-package/packages/u-styles/src/themes/contract.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- `u-package/packages/u-styles/src/tokens.ts`
- `u-package/packages/u-styles/src/runtime/index.ts`

## Token 分层

`u-styles` 的共享样式不是单层扁平表，而是分层组织。

- Primitive 层负责基础颜色、尺寸、半径等原子值
- Semantic 层负责文本、背景、边框、状态等语义值
- Theme 层负责把语义值映射到亮色或暗色模式
- Generated 层负责把同一套映射输出成 CSS 和 Less 变量
- Runtime 层负责在页面上切换当前主题模式

这种分层的好处是：

- 源头更清晰
- 语义更稳定
- 生成物更统一
- 迁移成本更低

## 主题模型

主题模型的目标不是“复制一份浅色和深色对象”，而是保持两套模式具有相同的键集合，并且共享同一套语义结构。

实际使用时应关注两件事：

- 主题值是否仍然通过语义层暴露
- 浅色和深色是否保持同构

如果一个值需要同时影响 CSS、Less 和运行时切换，说明它应该进入主题模型，而不是散落在下游包里各自定义。

## ThemeContract

`ThemeContract` 描述了主题对象应该具备的结构边界。

你可以把它理解为：

- 主题对象的结构约束
- 生成物和消费方之间的共同语言
- 防止浅色、深色和各类输出出现结构漂移的保护层

当你修改 `ThemeContract` 时，意味着你在改共享契约，而不是只在调一个实现细节。因此这类变更应该被当成需要谨慎处理的架构调整。

## legacyAliasMap

`legacyAliasMap` 的职责很窄：只负责兼容迁移，不负责定义新的 canonical 命名。

使用原则：

- 可以保留旧名字，帮助下游平滑过渡
- 不要把旧名字继续扩展成新的长期 API
- 新的共享变量名应使用结构化的 `--u-*` 命名
- 旧别名只应出现在兼容层，而不是成为新设计的起点

换句话说，`legacyAliasMap` 是桥，不是目的地。

## source-of-truth 边界

`src/` 是唯一的事实源。其余文件主要承担导出、生成或兼容责任。

边界判断可以直接记成三条：

- 新的共享定义写在 `src/`
- 生成资产来自构建流程，不是手工编辑入口
- 旧兼容文件只做过渡，不承载新的 canonical 定义

如果你在别的包里看到“顺手补一个变量”的冲动，通常意味着边界已经被破坏，应该回到 `u-styles` 这里统一处理。

## 文档导航

- 想查看 canonical 和 legacy 变量对照，读 [CSS 变量](/zh/packages/u-styles/css-variables/)
- 想看安全修改流程，读 [维护更新](/zh/packages/u-styles/maintenance/)
- 想看实际接入方式，读 [使用说明](/zh/packages/u-styles/usage/)
- 想回到总览页，读 [u-styles 概览](/zh/packages/u-styles/)
