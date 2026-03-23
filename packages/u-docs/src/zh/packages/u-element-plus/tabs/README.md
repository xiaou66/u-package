# Tabs

`u-element-plus` 的 Tabs 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/tabs/`
- 事实来源：`u-package/packages/u-element-plus/src/tabs/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/tabs"`（自动带 `@xiaou66/u-styles/theme.css` + Tabs 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：导航容器增强

### 增强说明
`u-tabs` 调整了 Tabs 容器的内边距，并把激活态、悬停态统一到品牌色上，让页面级导航更轻、更克制。它的重点不是改 Tabs 行为，而是把导航区域的视觉边界收干净。

### 适用场景
- 页面详情切换
- 配置页分段
- 需要明确品牌色强调的导航区域

### 示例

<UElementTabsDemo />

### 示例代码

```vue
<el-tabs v-model="active" class="u-tabs">
  <el-tab-pane label="概览" name="overview" />
  <el-tab-pane label="配置" name="settings" />
  <el-tab-pane label="历史" name="history" />
</el-tabs>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-tabs` | Tabs 容器增强 | 调整内边距，并统一激活态和悬停态品牌色 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

