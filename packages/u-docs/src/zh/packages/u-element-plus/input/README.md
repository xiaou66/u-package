# Input

`u-element-plus` 的 Input 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/input/`
- 事实来源：`u-package/packages/u-element-plus/src/input/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/input"`（自动带 `@xiaou66/u-styles/theme.css` + Input 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：基础容器增强

### 增强说明
`u-input` 统一了输入框的底色、悬停态和聚焦态，让表单输入保持和 `u-element-plus` 其他组件一致的视觉节奏。

### 适用场景
- 常规表单输入
- 页面级筛选条件
- 需要和 Select、Dropdown 保持一致皮肤的输入项

### 示例

<UElementInputDemo mode="base" />

### 示例代码

```vue
<el-input
  v-model="value"
  class="u-input"
  placeholder="请输入内容"
/>
```

## 增强点 2：透明输入增强

### 增强说明
`u-input__transparent` 会把输入区底色切成透明，悬停时只给弱高亮，适合放在工具栏或表头筛选区。

### 适用场景
- 表头筛选
- 紧凑工具条
- 需要弱化存在感的内联输入框

### 示例

<UElementInputDemo mode="transparent" />

### 示例代码

```vue
<el-input
  v-model="value"
  class="u-input u-input__transparent"
  placeholder="透明输入框"
/>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-input` | 基础输入区增强 | 通用 Input 首选样式层 |
| `u-input__transparent` | 透明输入区 | 与工具栏、表头筛选搭配 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

