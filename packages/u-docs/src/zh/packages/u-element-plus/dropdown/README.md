# Dropdown

`u-element-plus` 的 Dropdown 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/dropdown/`
- 事实来源：`u-package/packages/u-element-plus/src/dropdown/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/dropdown"`（自动带 `@xiaou66/u-styles/theme.css` + Dropdown 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：菜单表面增强

### 增强说明
`u-dropdown-popper` 会统一下拉菜单的内边距、条目圆角和 hover 态，让菜单更接近 `u-element-plus` 的表面语言，而不是直接暴露 `element-plus` 默认风格。

### 适用场景
- 页面右上角操作菜单
- 表格行内操作
- 需要和其他 `u-element-plus` 控件风格统一的下拉菜单

### 示例

<UElementDropdownDemo mode="base" />

### 示例代码

```vue
<el-dropdown trigger="click" popper-class="u-dropdown-popper">
  <el-button>操作</el-button>
  <template #dropdown>
    <el-dropdown-menu>
      <el-dropdown-item>编辑</el-dropdown-item>
      <el-dropdown-item>复制</el-dropdown-item>
    </el-dropdown-menu>
  </template>
</el-dropdown>
```

## 增强点 2：紧凑菜单增强

### 增强说明
`u-dropdown-popper__small` 和 `u-dropdown-popper__mini` 只缩紧条目高度，不改掉菜单结构，适合放在密度更高的工具栏或表格场景里。

### 适用场景
- 表格工具区
- 紧凑型操作入口
- 需要更低视觉占用的下拉菜单

### 示例

<UElementDropdownDemo mode="small" />

### 示例代码

```vue
<el-dropdown trigger="click" popper-class="u-dropdown-popper u-dropdown-popper__small">
  <el-button>紧凑操作</el-button>
  <template #dropdown>
    <el-dropdown-menu>
      <el-dropdown-item>编辑</el-dropdown-item>
      <el-dropdown-item>删除</el-dropdown-item>
    </el-dropdown-menu>
  </template>
</el-dropdown>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-dropdown-popper` | 下拉菜单增强外壳 | 统一菜单 padding 与条目圆角 |
| `u-dropdown-popper__small` | 紧凑菜单 | 适合更密集的菜单场景 |
| `u-dropdown-popper__mini` | 最紧凑菜单 | 适合极窄工具区 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

