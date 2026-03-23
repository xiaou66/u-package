# Select

`u-element-plus` 的 Select 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/select/`
- 事实来源：`u-package/packages/u-element-plus/src/select/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/select"`（自动带 `@xiaou66/u-styles/theme.css` + Select 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：基础容器增强

### 增强说明
`u-select` 统一了 Select 输入区的底色、悬停态、聚焦态和选中 tag 的视觉节奏，`u-select-popper` 则统一了下拉层的 padding 与选项高度。两者一起使用时，输入区和下拉层会保持同一套表面语言。

### 适用场景
- 常规表单中的下拉选择
- 页面级筛选器
- 需要和其他 `u-element-plus` 控件保持一致视觉节奏的选择器

### 示例

<UElementSelectDemo mode="base" />

### 示例代码

```vue
<el-select
  v-model="value"
  class="u-select"
  popper-class="u-select-popper"
  placeholder="请选择"
>
  <el-option label="Select" value="select" />
  <el-option label="Input" value="input" />
  <el-option label="Tabs" value="tabs" />
</el-select>
```

## 增强点 2：Tag 选择增强

### 增强说明
`u-select__tag` 专门为多选 tag 场景补齐输入区左侧内边距，让 tag 不会贴边；它与 `u-select` 可以叠加使用，保持基础皮肤不变，只微调多选的内部节奏。

### 适用场景
- 多选筛选
- 标签型选择器
- 需要在输入区内承载多个已选项的场景

### 示例

<UElementSelectDemo mode="tag" />

### 示例代码

```vue
<el-select
  v-model="value"
  class="u-select u-select__tag"
  popper-class="u-select-popper u-select-popper__small"
  multiple
  placeholder="请选择多个组件"
>
  <el-option label="Select" value="select" />
  <el-option label="Input" value="input" />
  <el-option label="Tabs" value="tabs" />
</el-select>
```

## 增强点 3：透明筛选增强

### 增强说明
`u-select__transparent` 会把输入区底色切成透明，悬停时再给弱高亮，适合 Select 作为工具栏的一部分时使用。它保留基础交互，只收敛视觉存在感。

### 适用场景
- 表头筛选
- 紧凑工具条
- 需要与其他表单控件并排的内联筛选区

### 示例

<UElementSelectDemo mode="transparent" />

### 示例代码

```vue
<el-select
  v-model="value"
  class="u-select u-select__transparent"
  popper-class="u-select-popper u-select-popper__mini"
  placeholder="请选择"
>
  <el-option label="Select" value="select" />
  <el-option label="Input" value="input" />
  <el-option label="Tabs" value="tabs" />
</el-select>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-select` | 基础输入区增强 | 通用 Select 首选样式层 |
| `u-select-popper` | 下拉层增强 | 通过 `popper-class` 注入 |
| `u-select-popper__small` | 紧凑下拉层 | 适合更密集的列表 |
| `u-select-popper__mini` | 最紧凑下拉层 | 适合极窄筛选区 |
| `u-select__tag` | Tag 内边距修正 | 与多选场景叠加使用 |
| `u-select__transparent` | 透明输入区 | 与工具栏、表头筛选搭配 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

