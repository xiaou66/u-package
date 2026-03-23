# Message

`u-element-plus` 的 Message 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/message/`
- 事实来源：`u-package/packages/u-element-plus/src/message/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/message"`（自动带 `@xiaou66/u-styles/theme.css` + Message 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：基础消息增强

### 增强说明
`el-message` 统一了消息浮层的背景、边框、圆角和阴影，让提示态和其他 `u-element-plus` 组件保持同一套表面语言。

### 适用场景
- 轻量成功提示
- 表单提交反馈
- 页面级操作结果提示

### 示例

<UElementMessageDemo mode="base" />

### 示例代码

```ts
ElMessage({
  message: "基础消息示例",
  showClose: true,
})
```

## 增强点 2：操作区域增强

### 增强说明
`el-message__action` 适合放在消息内容里的轻量动作按钮，例如“查看详情”“重试”或“关闭”。它会获得统一的 hover 阴影反馈。

### 适用场景
- 带补救动作的提示
- 带详情入口的消息
- 需要在消息内放一个次要操作的场景

### 示例

<UElementMessageDemo mode="action" />

### 示例代码

```ts
ElMessage({
  duration: 0,
  showClose: true,
  message: h("div", { class: "u-element-message-demo__message" }, [
    h("span", null, "导出已完成。"),
    h(
      "button",
      {
        class: "el-message__action",
        onClick: () => ElMessage.closeAll(),
      },
      "关闭",
    ),
  ]),
})
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `el-message` | 基础消息容器增强 | 统一浮层的背景、边框、圆角和阴影 |
| `el-message__action` | 消息内操作按钮增强 | 适合放在消息内容里的次要动作 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

