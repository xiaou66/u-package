# CSS 变量参考

<script setup lang="ts">
import { tableHeaders, tableSectionsById } from '/.vuepress/components/uStylesCssVariableTableData'
</script>

面向 `u-styles` 的中文参考页，按 `theme.css` 的实际输出整理。这里优先记录**可直接使用的 canonical 变量**，并把旧别名单独标成**仅迁移使用**。

## 快速事实

- 页面路径：`/zh/packages/u-styles/css-variables/`
- 适用范围：`u-styles` 的 CSS 变量、基础 token、兼容别名
- 事实依据：`dist/theme.css`、`src/themes/contract.ts`、`src/themes/legacy-aliases.ts`
- 阅读目标：快速找到语义变量、确认明暗值、完成旧变量迁移
- 迁移规则：`legacy alias` 只用于旧代码迁移，不作为新代码首选 API

## 何时阅读

- 你要给文本、容器、边框、状态增加主题化样式
- 你要确认某个变量在 light / dark 下的实际值
- 你要把旧的 `--u-text-color-*`、`--u-bg-color-*`、`--u-color-fill-*`、`--u-radius-*` 迁移到 canonical 变量
- 你要让 AI 根据变量名生成样式片段、迁移建议或审查意见

## 事实来源

| 文件 | 作用 | 你应当从这里读取什么 |
| --- | --- | --- |
| `u-package/packages/u-styles/dist/theme.css` | 实际输出 | light / dark 的最终 CSS 变量值 |
| `u-package/packages/u-styles/src/themes/contract.ts` | 语义边界 | canonical semantic token 的分组与命名范围 |
| `u-package/packages/u-styles/src/themes/legacy-aliases.ts` | 兼容映射 | 旧变量到 canonical 变量的结构化映射 |

## 相关文件

- `u-package/packages/u-styles/src/themes/contract.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- `u-package/packages/u-styles/dist/theme.css`

## 如何使用本页

1. 先看 `快速索引`，找到变量分组。
2. 先用 canonical 变量，再考虑 legacy alias。
3. 这组表格优先提供 canonical 变量名和可复制值；如果你要查某个变量在不同模式下的最终输出，再回到 `dist/theme.css`。
4. 迁移旧代码时，优先查 `兼容别名映射`，不要自己猜替换关系。
5. 复制 `可复制示例` 里的片段，按需替换组件类名。
6. 如果你在写 AI 提示词，优先把变量名、分组和值一起给模型。

## 快速索引

- [文本变量](#文本变量)
- [表面变量](#表面变量)
- [填充变量](#填充变量)
- [边框变量](#边框变量)
- [状态变量](#状态变量)
- [圆角变量](#圆角变量)
- [阴影变量](#阴影变量)
- [间距变量](#间距变量)
- [基础色板变量](#基础色板变量)
- [兼容别名映射](#兼容别名映射)
- [可复制示例](#可复制示例)

## 文本变量

`--u-text-*` 负责文本、链接、提示、禁用态等语义颜色。新代码优先使用这一组。

<CssVariableTable
  :rows="tableSectionsById.text.rows"
  :headers="tableHeaders.zh"
  copied-label="已复制"
  table-label="文本变量"
  locale="zh"
/>

## 表面变量

`--u-surface-*` 负责页面、面板、容器、弹层等表面层级。它们通常与文本变量组合使用。

<CssVariableTable
  :rows="tableSectionsById.surface.rows"
  :headers="tableHeaders.zh"
  copied-label="已复制"
  table-label="表面变量"
  locale="zh"
/>

## 填充变量

`--u-fill-*` 主要用于弱填充、控件底色、强调层的内部填充。

<CssVariableTable
  :rows="tableSectionsById.fill.rows"
  :headers="tableHeaders.zh"
  copied-label="已复制"
  table-label="填充变量"
  locale="zh"
/>

## 边框变量

`--u-border-*` 负责分隔、轮廓、焦点和强弱边界。

<CssVariableTable
  :rows="tableSectionsById.border.rows"
  :headers="tableHeaders.zh"
  copied-label="已复制"
  table-label="边框变量"
  locale="zh"
/>

## 状态变量

`--u-status-*` 负责信息、成功、警告、危险四类状态语义。

<CssVariableTable
  :rows="tableSectionsById.status.rows"
  :headers="tableHeaders.zh"
  copied-label="已复制"
  table-label="状态变量"
  locale="zh"
/>

## 圆角变量

圆角变量属于基础 token。`theme.css` 中同时给出了 canonical token 和旧兼容别名。

| 变量 | 值 | 常见用途 |
| --- | --- | --- |
| `--u-radius-sm` | `4px` | 小控件、紧凑卡片 |
| `--u-radius-md` | `8px` | 默认组件圆角 |
| `--u-radius-lg` | `10px` | 更柔和的容器和卡片 |
| `--u-radius-full` | `50%` | 圆形头像、圆点、胶囊的中间步骤 |

补充别名：

- `--u-radius-default` -> `var(--u-radius-md)`
- `--u-radius-medium` -> `var(--u-radius-md)`
- `--u-radius-large` -> `var(--u-radius-lg)`
- `--u-radius-small` -> `var(--u-radius-sm)`
- `--u-radius-circle` -> `var(--u-radius-full)`

## 阴影变量

阴影变量也是基础 token，当前只暴露两个常用层级。

| 变量 | 值 | 常见用途 |
| --- | --- | --- |
| `--u-shadow-sm` | `rgba(0, 0, 0, 0.1) 0px 1px 2px 0px` | 轻量卡片、浅浮层 |
| `--u-shadow-lg` | `0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)` | 更高层级弹层、重点容器 |

## 间距变量

`--u-space-*` 是基础 spacing token。它们适合用于 padding、gap、stack 间距和简单布局节奏。

| 变量 | 值 | 常见用途 |
| --- | --- | --- |
| `--u-space-xs` | `4px` | 紧凑内边距、微小间隔 |
| `--u-space-sm` | `8px` | 常见内部间距 |
| `--u-space-md` | `12px` | 卡片内容、表单分组 |
| `--u-space-lg` | `16px` | 常规模块留白 |
| `--u-space-xl` | `24px` | 页面级分段、重点留白 |

## 基础色板变量

这一组是 primitive palette。它们更适合做**索引**，而不是把每个色阶写成长篇说明。

| 色板 | 色阶 | 说明 |
| --- | --- | --- |
| `--blue-*` | `1` - `10` | 通用蓝色板 |
| `--cyan-*` | `1` - `10` | 青色板 |
| `--gold-*` | `1` - `10` | 金色板 |
| `--gray-*` | `1` - `10` | 中性色板 |
| `--green-*` | `1` - `10` | 绿色板 |
| `--lime-*` | `1` - `10` | 黄绿色板 |
| `--magenta-*` | `1` - `10` | 品红色板 |
| `--orange-*` | `1` - `10` | 橙色板 |
| `--orangered-*` | `1` - `10` | 橙红色板 |
| `--pinkpurple-*` | `1` - `10` | 粉紫色板 |
| `--purple-*` | `1` - `10` | 紫色板 |
| `--red-*` | `1` - `10` | 红色板 |
| `--u-blue-*` | `1` - `10` | 产品蓝色板 |
| `--yellow-*` | `1` - `10` | 黄色板 |

补充说明：

- 每组色板都按 `1 -> 10` 编号，浅深顺序在 light / dark 下会发生翻转或重排。
- `--u-bg-1` 和 `--u-bg-inverse-1` 是基础背景锚点，`surface` 变量会直接引用它们。
- 如果你只需要主题化样式，优先使用 semantic token，不要直接依赖色板值。

## 兼容别名映射

以下映射**仅迁移使用**。新代码请直接使用 canonical 变量，不要继续扩展 legacy 命名。

### 文本旧别名

| Legacy variable | Canonical variable | Notes |
| --- | --- | --- |
| `--u-text-color` | `var(--u-text-primary)` | 仅迁移使用 |
| `--u-text-color-primary` | `var(--u-text-primary)` | 仅迁移使用 |
| `--u-text-color-secondary` | `var(--u-text-secondary)` | 仅迁移使用 |
| `--u-text-color-placeholder` | `var(--u-text-placeholder)` | 仅迁移使用 |
| `--u-text-color-disabled` | `var(--u-text-disabled)` | 仅迁移使用 |
| `--u-text-color-tips` | `var(--u-text-tips)` | 仅迁移使用 |
| `--u-text-color-hover` | `var(--u-text-hover)` | 仅迁移使用 |
| `--u-text-color-brand` | `var(--u-text-brand)` | 仅迁移使用 |
| `--u-text-color-link` | `var(--u-text-link)` | 仅迁移使用 |
| `--u-text-color-danger` | `var(--u-text-danger)` | 仅迁移使用 |

### 背景旧别名

| Legacy variable | Canonical variable | Notes |
| --- | --- | --- |
| `--u-bg-color` | `var(--u-surface-page)` | 仅迁移使用 |
| `--u-bg-color-2` | `var(--u-surface-panel)` | 仅迁移使用 |
| `--u-bg-color-3` | `var(--u-surface-container)` | 仅迁移使用 |
| `--u-bg-color-3-hover` | `var(--u-surface-hover)` | 仅迁移使用 |
| `--u-bg-color-3-active` | `var(--u-surface-active)` | 仅迁移使用 |
| `--u-color-bg-popup` | `var(--u-surface-popup)` | 仅迁移使用 |

### 填充旧别名

| Legacy variable | Canonical variable | Notes |
| --- | --- | --- |
| `--u-color-fill-1` | `var(--u-fill-weak)` | 仅迁移使用 |
| `--u-color-fill-2` | `var(--u-fill-default)` | 仅迁移使用 |
| `--u-color-fill-3` | `var(--u-fill-strong)` | 仅迁移使用 |
| `--u-color-fill-4` | `var(--u-fill-stronger)` | 仅迁移使用 |

### 圆角旧别名

| Legacy variable | Canonical variable | Notes |
| --- | --- | --- |
| `--u-radius-small` | `var(--u-radius-sm)` | 仅迁移使用 |
| `--u-radius-default` | `var(--u-radius-md)` | 仅迁移使用 |
| `--u-radius-medium` | `var(--u-radius-md)` | 仅迁移使用 |
| `--u-radius-large` | `var(--u-radius-lg)` | 仅迁移使用 |
| `--u-radius-circle` | `var(--u-radius-full)` | 仅迁移使用 |

## 可复制示例

### 文本颜色示例

```css
.title {
  color: var(--u-text-primary);
}

.meta {
  color: var(--u-text-secondary);
}
```

### 背景 / 容器示例

```css
.card {
  background: var(--u-surface-container);
  color: var(--u-text-primary);
}

.popover {
  background: var(--u-surface-popup);
  color: var(--u-text-primary);
}
```

### 边框 / 圆角示例

```css
.panel {
  border: 1px solid var(--u-border-default);
  border-radius: var(--u-radius-md);
  box-shadow: var(--u-shadow-sm);
}
```

### 状态提示示例

```css
.alert--warning {
  color: var(--u-status-warning);
  border-color: var(--u-status-warning);
}
```
