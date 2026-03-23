# Drawer

`u-element-plus` 的 Drawer 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/drawer/`
- 事实来源：`u-package/packages/u-element-plus/src/drawer/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/drawer"`（自动带 `@xiaou66/u-styles/theme.css` + Drawer 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：零内边距抽屉增强

### 增强说明
`u-el-drawer-p0` 会把抽屉的 header 和 body 内边距清掉，适合承载自定义布局、图表、筛选区或表单卡片，让内容直接贴合抽屉边缘。

### 适用场景
- 详情页侧滑抽屉
- 嵌入式筛选面板
- 需要自定义头部与内容布局的抽屉

### 示例

<UElementDrawerDemo />

### 示例代码

```vue
<el-drawer class="u-el-drawer-p0" title="抽屉标题" :model-value="visible">
  <div class="drawer-content">这里放置自定义内容。</div>
</el-drawer>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-el-drawer-p0` | 抽屉零内边距 | 清除 header 与 body 的默认间距 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

