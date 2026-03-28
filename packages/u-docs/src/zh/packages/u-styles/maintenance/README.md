---
title: u-styles 维护更新
description: 说明如何安全修改 u-styles，并验证生成结果和兼容别名策略。
---

# u-styles 维护更新

## 快速事实

- 安全边界：优先改 `src/`，不要把新定义塞进旧兼容文件
- 常用校验：`pnpm run build:tokens`、`pnpm run test:unit`、`pnpm run build`
- 兼容策略：`legacyAliasMap` 只承担迁移，不承担新命名
- 受影响对象：token、主题映射、生成资产、运行时入口
- 迁移参考：先看 [Legacy 变量映射](/zh/packages/u-styles/legacy-theme-variable-mapping/)，再看 [正则替换清单](/zh/packages/u-styles/legacy-theme-regex-replace-checklist/)

## 何时阅读

- 你要新增、调整或删除 token
- 你要修改主题映射或运行时主题切换行为
- 你要更新兼容别名，或者判断是否需要保留旧名字
- 你想确认一项改动的最小安全流程

## 事实来源

- `u-package/packages/u-styles/docs/update-flow.md`
- `u-package/packages/u-styles/docs/ai-collaboration.md`

## 相关文件

- `u-package/packages/u-styles/package.json`
- `u-package/packages/u-styles/scripts/build-tokens.ts`
- `u-package/packages/u-styles/src/themes/contract.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- `u-package/packages/u-styles/src/generators/css-vars.ts`
- `u-package/packages/u-styles/src/generators/less-vars.ts`

## 安全修改边界

维护 `u-styles` 时，最重要的是守住职责边界。

可以直接做的事情：

- 更新文档
- 修正注释或说明文字
- 在既有结构内补充测试

需要谨慎处理的事情：

- 改变 `ThemeContract`
- 改变主题选择器行为
- 调整公开导出面
- 增加或删除兼容别名

高风险但必要时可做的事情：

- 删除旧兼容文件
- 重命名公共导出
- 在下游还没迁移前移除旧别名

## 更新流程

建议按这个顺序处理变更：

1. 判断变更属于 primitive、semantic、theme、generator 还是 runtime
2. 只改最小的一组源文件
3. 如果结构或映射变化，先同步测试预期
4. 重新生成资产
5. 再做验证

如果只是文档更新，一般不需要碰 token 源码或生成脚本。

## 验证方式

每次涉及 token、主题或生成结果的修改，都应完成这些检查：

```bash
cd "u-package/packages/u-styles" && pnpm run build:tokens
cd "u-package/packages/u-styles" && pnpm run test:unit
cd "u-package/packages/u-styles" && pnpm run build
```

还应确认生成结果存在：

- `dist/index.es.js`
- `dist/tokens.es.js`
- `dist/runtime.es.js`
- `dist/theme.css`
- `dist/theme.less`

如果你改的是契约、主题键集合或别名策略，测试失败比“看起来能跑”更有价值，应该优先相信测试。

## 兼容别名策略

`legacyAliasMap` 的使用原则很简单：

- 只在确实存在历史消费方时补充别名
- 新的 canonical 命名不要回流到别名表里
- 旧名字可以保留，但只能作为过渡桥梁
- 删除旧别名前，要先确认下游已迁移

这意味着兼容策略不是“越多越好”，而是“只保留仍然有价值的迁移桥”。

## 文档导航

- 想看接入方式，读 [使用说明](/zh/packages/u-styles/usage/)
- 想看分层和契约，读 [架构设计](/zh/packages/u-styles/architecture/)
- 想回到包级总览，读 [u-styles 概览](/zh/packages/u-styles/)
- 想查 legacy 变量映射，读 [Legacy 变量映射](/zh/packages/u-styles/legacy-theme-variable-mapping/)
- 想查正则替换和校验清单，读 [正则替换清单](/zh/packages/u-styles/legacy-theme-regex-replace-checklist/)
