# Legacy Theme Variable Mapping

本文档用于把 legacy 主题文件中的变量迁移到 `u-styles` 当前发包产物。

对比来源：

- `vendor/legacy/theme-light.less`
- `vendor/legacy/theme-dark.less`
- `dist/theme.less`

对比口径：

- 以 legacy `light + dark` 两套值同时匹配 `dist/theme.less` 的 `:root` 和 `html[theme-mode="dark"], html.dark` 为准
- 优先给出可批量替换的稳定映射
- 对同名但值已变化、或没有稳定一对一映射的变量单独标注

## 迁移结论

- legacy 无前缀调色板变量已经整体迁移到 `--u-*` 命名空间。
- legacy 的 `--blue-*` 对应的是现在的 `--u-skyblue-*`，不是 `--u-blue-*`。
- 当前 `--u-blue-*` 已经绑定到新的品牌蓝色 ramp，light 保持原值，但 dark 全量换成了新的 ramp。
- 一部分 legacy `--u-*` 变量在产物中仍然保留了兼容名，但值会被常量化，或者已经改成新的设计值。
- 还有一批业务变量没有直接进入 `dist/theme.less`，迁移时需要按语义人工改到新的标准变量。

## 对比摘要

按“同名同值 / 同名但值变了 / 名称不存在”统计：

| 来源 | 变量数 | 同名同值 | 同名但值变了 | 旧名称已不存在 |
| --- | ---: | ---: | ---: | ---: |
| legacy light | 187 | 11 | 24 | 152 |
| legacy dark | 175 | 0 | 25 | 150 |

这意味着迁移不能只靠“看名字是否还在”，必须按下面的映射规则执行。

## 一. 可直接批量替换的稳定映射

这些变量在 light/dark 两套值上都能稳定映射到 `dist/theme.less`。

### 1. 颜色板变量

| legacy 变量 | 新变量 | 说明 |
| --- | --- | --- |
| `--red-{1..10}` | `--u-red-{1..10}` | 值完全对应 |
| `--gray-{1..10}` | `--u-gray-{1..10}` | 值完全对应 |
| `--green-{1..10}` | `--u-green-{1..10}` | 值完全对应 |
| `--orange-{1..10}` | `--u-orange-{1..10}` | 值完全对应 |
| `--orangered-{1..10}` | `--u-orangered-{1..10}` | 值完全对应 |
| `--gold-{1..10}` | `--u-gold-{1..10}` | 值完全对应 |
| `--yellow-{1..10}` | `--u-yellow-{1..10}` | 值完全对应 |
| `--lime-{1..10}` | `--u-lime-{1..10}` | 值完全对应 |
| `--cyan-{1..10}` | `--u-cyan-{1..10}` | 值完全对应 |
| `--purple-{1..10}` | `--u-purple-{1..10}` | 值完全对应 |
| `--pinkpurple-{1..10}` | `--u-pinkpurple-{1..10}` | 值完全对应 |
| `--magenta-{1..10}` | `--u-magenta-{1..10}` | 值完全对应 |
| `--blue-{1..10}` | `--u-skyblue-{1..10}` | legacy `blue` 已迁到 `u-skyblue` |

### 2. 背景变量

| legacy 变量 | 新变量 | 说明 |
| --- | --- | --- |
| `--color-bg-1` | `--u-color-bg-1` | 值完全对应 |
| `--color-bg-2` | `--u-color-bg-2` | 值完全对应 |
| `--color-bg-3` | `--u-color-bg-3` | 推荐映射 |
| `--color-bg-5` | `--u-color-bg-5` | 值完全对应 |
| `--color-bg-white` | `--u-color-bg-white` | 值完全对应 |

说明：

- legacy `--color-bg-4` 在 dark 文件中不存在，当前没有稳定的双模态一对一映射。
- 如果旧代码原来写的是 `--color-bg-4`，请人工确认它实际想表达的是 `--u-color-bg-4` 还是 `--u-color-bg-5`。

## 二. 同名保留但值或语义已变化

这些变量在 `dist/theme.less` 中还能找到同名变量，但不能假设“名字还在就等价”。

### 1. `--u-blue-*`

`--u-blue-*` 仍然存在，但 dark 值已经不是 legacy 那套蓝色值，而是新的品牌蓝色 ramp。

| 变量 | legacy dark | dist dark |
| --- | --- | --- |
| `--u-blue-1` | `0, 13, 77` | `0, 26, 77` |
| `--u-blue-2` | `4, 27, 121` | `8, 53, 120` |
| `--u-blue-3` | `14, 50, 166` | `30, 88, 164` |
| `--u-blue-4` | `29, 77, 210` | `60, 129, 207` |
| `--u-blue-5` | `48, 111, 255` | `100, 175, 251` |
| `--u-blue-6` | `60, 126, 255` | `90, 170, 251` |
| `--u-blue-7` | `104, 159, 255` | `157, 212, 253` |
| `--u-blue-8` | `147, 190, 255` | `185, 226, 253` |
| `--u-blue-9` | `190, 218, 255` | `213, 240, 254` |
| `--u-blue-10` | `234, 244, 255` | `242, 251, 255` |

迁移建议：

- 如果旧项目想保留 legacy `--u-blue-*` 的视觉结果，不要直接依赖新的 `--u-blue-*`。
- 如果旧项目使用 `--blue-*`，应迁到 `--u-skyblue-*`。
- 如果旧项目使用 `--u-blue-*`，要接受新的品牌蓝色语义，或在项目内自行保留一套兼容变量。

### 2. `--u-color-neutral-*`

`--u-color-neutral-*` 仍保留，但值已经从引用表达式变成常量值：

- legacy：`rgb(var(--gray-n))`
- dist：`rgb(具体值)`

这类变量通常可以直接继续使用，但不要再依赖它引用 `--gray-*` 的实现细节。

### 3. `--u-color-fill-*`

`--u-color-fill-*` 仍保留，但也已经从变量引用变成常量值：

- legacy light：`var(--u-color-neutral-n)`
- dist light：`rgb(...)`
- legacy dark：`rgba(255, 255, 255, .xx)`
- dist dark：`rgba(...)`

迁移建议：可以继续使用同名变量，但不要再把它当作“neutral 的别名层”。

### 4. `--u-text-color*`

legacy 兼容名仍在，但推荐迁到新的规范语义变量：

| legacy 变量 | 推荐改为 |
| --- | --- |
| `--u-text-color` | `--u-color-text-1` |
| `--u-text-color-primary` | `--u-color-text-1` |
| `--u-text-color-secondary` | `--u-color-text-2` |
| `--u-text-color-placeholder` | `--u-color-text-3` |
| `--u-text-color-disabled` | `--u-color-text-4` |

### 5. `--u-radius-*`

legacy 兼容名仍在，但推荐迁到新的标准圆角变量：

| legacy 变量 | 推荐改为 | dist 当前值 |
| --- | --- | --- |
| `--u-radius-small` | `--u-border-radius-small` | `2px` |
| `--u-radius-default` | `--u-border-radius-medium` | `4px` |
| `--u-radius-medium` | `--u-border-radius-medium` | `4px` |
| `--u-radius-large` | `--u-border-radius-large` | `8px` |
| `--u-radius-circle` | `--u-border-radius-circle` | `50%` |

注意：

- legacy 的 `default / medium / large` 数值分别是 `6px / 8px / 10px`
- 当前 `dist` 是 `4px / 4px / 8px`
- 这不是纯别名替换，而是设计值发生了调整

### 6. `--u-color-bg-popup`

legacy 写法：

- light：`var(--color-bg-5)`
- dark：`var(--color-bg-5)`

当前 `dist` 中它已经被常量化，不应再依赖 `--color-bg-5` 作为中间层。

## 三. legacy 中已不存在直接映射的变量

下面这些变量没有稳定的一对一兼容输出。迁移时应按语义改写，而不是继续追同名变量。

### 1. 旧业务背景变量

- `--u-bg-inverse-1`
- `--u-bg-1`
- `--u-bg-color`
- `--u-bg-color-2`
- `--u-bg-color-3`
- `--u-bg-color-3-hover`
- `--u-bg-color-3-active`

迁移建议：

- 优先改成 `--u-color-bg-{1..5}` 体系
- hover / active 态建议在组件内基于 `--u-color-fill-*` 或 `rgba(var(--u-gray-*), alpha)` 明确表达

### 2. 旧业务文本色变量

- `--u-text-color-tips`
- `--u-text-color-hover`
- `--u-text-color-brand`
- `--u-text-color-link`
- `--u-text-color-danger`

迁移建议：

| 旧变量 | 建议方向 |
| --- | --- |
| `--u-text-color-tips` | `--u-color-text-3` |
| `--u-text-color-hover` | `rgb(var(--u-blue-5))` 或 `--u-color-link-5` |
| `--u-text-color-brand` | `rgb(var(--u-blue-5))` 或 `--u-color-primary-5` |
| `--u-text-color-link` | `--u-color-link-6` 或 `rgb(var(--u-blue-6))` |
| `--u-text-color-danger` | `--u-color-danger-6` |

说明：

- 这组变量当前没有统一兼容别名
- 迁移时建议直接改到标准语义变量，而不是再造一层 legacy 名称

### 3. 旧业务阴影与品牌变量

- `--u-shadow-sm`
- `--u-shadow-lg`
- `--u-select-hover`
- `--u-wechat-color`

迁移建议：

- `shadow` 相关请优先改到组件局部样式，或改用现有 `--u-shadow-*`
- 品牌色如 `--u-wechat-color` 当前没有统一内建映射，按业务需要在应用层保留

## 四. 推荐迁移顺序

1. 先做机械替换：
   - `--red-* -> --u-red-*`
   - `--gray-* -> --u-gray-*`
   - `--green-* -> --u-green-*`
   - `--blue-* -> --u-skyblue-*`
   - 其他无前缀调色板同理加上 `u-`

2. 再替换兼容语义名：
   - `--u-text-color-* -> --u-color-text-*`
   - `--u-radius-* -> --u-border-radius-*`

3. 最后人工处理旧业务变量：
   - `--u-bg-color*`
   - `--u-text-color-brand` / `link` / `danger`
   - `--u-shadow-sm` / `--u-shadow-lg`
   - `--u-wechat-color`

## 五. 迁移时的注意事项

- 不要把 legacy 的 `--blue-*` 误替换成新的 `--u-blue-*`，正确目标是 `--u-skyblue-*`。
- 不要假设 `--u-blue-*` 在 dark 下视觉不变，当前 dark ramp 已整体更新。
- 不要依赖旧变量之间的引用关系，`dist/theme.less` 里很多变量已经被常量化。
- 新代码优先使用 `--u-color-*`、`--u-border-radius-*` 这类规范变量，不要继续扩散 legacy 名称。
