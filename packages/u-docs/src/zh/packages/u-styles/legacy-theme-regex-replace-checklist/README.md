---
title: 正则替换清单
description: 提供 legacy 主题变量跨项目批量迁移时可直接执行的正则替换规则、禁止机械替换边界和替换后校验清单。
---

# 正则替换清单

## 快速事实

- 页面路径：`/zh/packages/u-styles/legacy-theme-regex-replace-checklist/`
- 适用范围：legacy 主题变量的跨项目批量迁移
- 事实依据：`u-package/packages/u-styles/docs/legacy-theme-regex-replace-checklist.md`
- 阅读目标：先做可机械替换，再人工审查高风险变量

## 使用前提

- 建议只在样式文件中执行：`*.css`、`*.less`、`*.scss`、`*.vue`、`*.ts`、`*.tsx`
- 所有替换都先在分支执行，再人工 review diff
- 替换顺序很重要，按下文顺序执行
- 变量映射总表可配合 [Legacy 变量映射](/zh/packages/u-styles/legacy-theme-variable-mapping/) 一起看

## 一、正则替换规则（按顺序）

以下格式：

- `Find`：查找正则
- `Replace`：替换表达式
- `说明`：迁移意图

### Rule 1: legacy 调色板统一加 `u-` 前缀（非 blue）

- `Find`: `--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\b`
- `Replace`: `--u-$1-$2`
- `说明`: 处理 legacy 无前缀调色板变量

### Rule 2: legacy `--blue-*` -> `--u-skyblue-*`

- `Find`: `--blue-([1-9]|10)\b`
- `Replace`: `--u-skyblue-$1`
- `说明`: 旧 `blue` 对应新 `u-skyblue`，不要替成 `u-blue`

### Rule 3: 背景变量迁移到规范 `u-color-bg-*`

- `Find`: `--color-bg-(1|2|3|5|white)\b`
- `Replace`: `--u-color-bg-$1`
- `说明`: 可稳定映射的背景变量

### Rule 4: 文本语义变量迁移到规范 `u-color-text-*`

- `Find`: `--u-text-color-primary\b`
- `Replace`: `--u-color-text-1`
- `说明`: 主要文本

- `Find`: `--u-text-color-secondary\b`
- `Replace`: `--u-color-text-2`
- `说明`: 次要文本

- `Find`: `--u-text-color-placeholder\b`
- `Replace`: `--u-color-text-3`
- `说明`: 占位/说明文本

- `Find`: `--u-text-color-disabled\b`
- `Replace`: `--u-color-text-4`
- `说明`: 禁用文本

- `Find`: `--u-text-color\b`
- `Replace`: `--u-color-text-1`
- `说明`: legacy 通用文本色

### Rule 5: 圆角语义变量迁移到规范 `u-border-radius-*`

- `Find`: `--u-radius-small\b`
- `Replace`: `--u-border-radius-small`
- `说明`: 小圆角

- `Find`: `--u-radius-default\b`
- `Replace`: `--u-border-radius-medium`
- `说明`: default 对齐 medium

- `Find`: `--u-radius-medium\b`
- `Replace`: `--u-border-radius-medium`
- `说明`: 中圆角

- `Find`: `--u-radius-large\b`
- `Replace`: `--u-border-radius-large`
- `说明`: 大圆角

- `Find`: `--u-radius-circle\b`
- `Replace`: `--u-border-radius-circle`
- `说明`: 圆形圆角

## 二、禁止机械替换

下列变量不建议直接正则替换，必须结合业务语义人工审查：

- `--u-blue-*`
- `--u-bg-inverse-1`
- `--u-bg-1`
- `--u-bg-color*`
- `--u-text-color-tips`
- `--u-text-color-hover`
- `--u-text-color-brand`
- `--u-text-color-link`
- `--u-text-color-danger`
- `--u-shadow-sm`
- `--u-shadow-lg`
- `--u-select-hover`
- `--u-wechat-color`

原因：

- 这些变量在新体系中语义有调整、值有变化，或无统一兼容别名
- 机械替换容易引入视觉回归

## 三、批量执行模板（Perl 版本）

以下命令可在目标项目根目录执行，按顺序跑。

```bash
# 仅示例：先看匹配，不改文件
rg -n --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\\b' .

# Rule 1
rg -l --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\\b' . \
  | xargs perl -pi -e 's/--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\\b/--u-$1-$2/g'

# Rule 2
rg -l --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--blue-([1-9]|10)\\b' . \
  | xargs perl -pi -e 's/--blue-([1-9]|10)\\b/--u-skyblue-$1/g'

# Rule 3
rg -l --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--color-bg-(1|2|3|5|white)\\b' . \
  | xargs perl -pi -e 's/--color-bg-(1|2|3|5|white)\\b/--u-color-bg-$1/g'

# Rule 4
rg -l --glob '*.{css,less,scss,vue,ts,tsx}' -- '--u-text-color-primary\\b|--u-text-color-secondary\\b|--u-text-color-placeholder\\b|--u-text-color-disabled\\b|--u-text-color\\b' . \
  | xargs perl -pi -e 's/--u-text-color-primary\\b/--u-color-text-1/g; s/--u-text-color-secondary\\b/--u-color-text-2/g; s/--u-text-color-placeholder\\b/--u-color-text-3/g; s/--u-text-color-disabled\\b/--u-color-text-4/g; s/--u-text-color\\b/--u-color-text-1/g'

# Rule 5
rg -l --glob '*.{css,less,scss,vue,ts,tsx}' -- '--u-radius-small\\b|--u-radius-default\\b|--u-radius-medium\\b|--u-radius-large\\b|--u-radius-circle\\b' . \
  | xargs perl -pi -e 's/--u-radius-small\\b/--u-border-radius-small/g; s/--u-radius-default\\b/--u-border-radius-medium/g; s/--u-radius-medium\\b/--u-border-radius-medium/g; s/--u-radius-large\\b/--u-border-radius-large/g; s/--u-radius-circle\\b/--u-border-radius-circle/g'
```

## 四、替换后校验清单

### 1) 检查是否还有可迁移旧变量残留

```bash
rg -n --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\\b|--blue-([1-9]|10)\\b|--color-bg-(1|2|3|5|white)\\b|--u-text-color\\b|--u-text-color-(primary|secondary|placeholder|disabled)\\b|--u-radius-(small|default|medium|large|circle)\\b' .
```

### 2) 检查禁止机械替换变量，确认已人工审查

```bash
rg -n --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--u-blue-([1-9]|10)\\b|--u-bg-(inverse-1|1|color(?:-[0-9]+)?(?:-hover|-active)?)\\b|--u-text-color-(tips|hover|brand|link|danger)\\b|--u-shadow-(sm|lg)\\b|--u-select-hover\\b|--u-wechat-color\\b' .
```

### 3) 运行项目视觉回归或截图对比

- 至少覆盖 light / dark 两个主题
- 优先检查：链接色、按钮 hover、背景层级、阴影和品牌色

