# Popover

`u-element-plus` 的 Popover 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/popover/`
- 事实来源：`u-package/packages/u-element-plus/src/popover/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/popover"`（自动带 `@xiaou66/u-styles/theme.css` + Popover 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：零间距气泡增强

### 增强说明
`u-el-popover-p0` 会把 Popover 内容区的默认内边距清掉，适合放卡片式内容、预览块或自定义布局。

### 适用场景
- 卡片预览
- 小型信息面板
- 需要内容贴边展示的气泡

### 示例

<UElementPopoverDemo />

### 示例代码

```vue
<el-popover
  trigger="click"
  placement="bottom-start"
  popper-class="u-el-popover-p0"
>
  <template #reference>
    <el-button type="primary">打开 Popover</el-button>
  </template>
  <div>这里放你的自定义内容。</div>
</el-popover>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-el-popover-p0` | 清除 Popover 内边距 | 通过 `popper-class` 注入 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

