# Radio Group

`u-element-plus` 的 Radio Group 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/radio-group/`
- 事实来源：`u-package/packages/u-element-plus/src/radio-group/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/radio-group"`（自动带 `@xiaou66/u-styles/theme.css` + Radio Group 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：分组按钮容器增强

### 增强说明
`u-radio-group` 把 Radio Button 组收拢成一个更完整的筛选块，统一背景、内边距、圆角和按钮内部的中和样式。它的目标是让分组选择从“裸露控件”变成“可直接放进工具栏或表单行”的视觉单元。

### 适用场景
- 时间粒度切换
- 页面筛选维度切换
- 工具栏中的紧凑选项组

### 示例

<UElementRadioGroupDemo />

### 示例代码

```vue
<el-radio-group v-model="value" class="u-radio-group">
  <el-radio-button label="daily" value="daily">日视图</el-radio-button>
  <el-radio-button label="weekly" value="weekly">周视图</el-radio-button>
  <el-radio-button label="monthly" value="monthly">月视图</el-radio-button>
</el-radio-group>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-radio-group` | 分组按钮容器增强 | 统一背景、圆角、内边距和按钮内部节奏 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

