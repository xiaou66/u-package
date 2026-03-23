# Message Box

`u-element-plus` 的 Message Box 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/message-box/`
- 事实来源：`u-package/packages/u-element-plus/src/message-box/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/message-box"`（自动带 `@xiaou66/u-styles/theme.css` + Message Box 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：顶部弹层增强

### 增强说明
`is-message-box` 和 `top-message-box` 一起使用时，会把 Message Box 上移到更靠上的位置，并让外层遮罩以顶部对齐的方式展示，适合更接近通知式的确认场景。

### 适用场景
- 需要突出提示的确认框
- 让弹层远离页面中部内容的场景
- 需要保持页面主内容可视的操作确认

### 示例

<UElementMessageBoxDemo />

### 示例代码

```ts
await ElMessageBox.confirm("是否继续执行这项操作？", "顶部确认", {
  modalClass: "is-message-box",
  customClass: "top-message-box",
  confirmButtonText: "继续",
  cancelButtonText: "取消",
})
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `is-message-box` | 遮罩层顶部对齐 | 通过 `modalClass` 注入 |
| `top-message-box` | Message Box 上移 | 通过 `customClass` 注入 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

