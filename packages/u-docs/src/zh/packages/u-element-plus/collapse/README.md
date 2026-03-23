# Collapse

`u-element-plus` 的 Collapse 文档只记录增强层，不重复 `element-plus` 原生能力。

## 快速信息
- 包名：`@xiaou66/u-element-plus`
- 页面：`/zh/packages/u-element-plus/collapse/`
- 事实来源：`u-package/packages/u-element-plus/src/collapse/`
- 样式接入（按组件）：`import "@xiaou66/u-element-plus/collapse"`（自动带 `@xiaou66/u-styles/theme.css` + Collapse 增强样式）
- 样式接入（全量）：`import "@xiaou66/u-element-plus/style.css"`（已包含所有组件增强样式；此时无需再额外导入组件样式）

## 增强点 1：卡片化边框增强

### 增强说明
`u-collapse` 会把折叠面板收束成更明确的卡片层级，面板边框、圆角和内容节奏会比原始样式更稳定，适合放在信息密集的页面里。

### 适用场景
- 设置面板
- 分组信息展示
- 需要和其他 `u-element-plus` 控件统一视觉节奏的折叠区

### 示例

<UElementCollapseDemo mode="base" />

### 示例代码

```vue
<el-collapse class="u-collapse">
  <el-collapse-item title="基础配置" name="base">
    <p>这里放置折叠内容。</p>
  </el-collapse-item>
  <el-collapse-item title="高级配置" name="advanced">
    <p>这里放置更多配置。</p>
  </el-collapse-item>
</el-collapse>
```

## 增强点 2：标题动作显隐增强

### 增强说明
`.action` 元素会在折叠项悬停时显现，适合把“编辑”“复制”“更多操作”这类轻量动作放进折叠项，避免默认态过于嘈杂。

### 适用场景
- 面板内带操作入口
- 需要在 hover 时才出现辅助动作的内容区
- 强调主信息、弱化次级操作的设置页

### 示例

<UElementCollapseDemo mode="action" />

### 示例代码

```vue
<el-collapse class="u-collapse">
  <el-collapse-item title="带动作的分组" name="group">
    <template #default>
      <div class="item-row">
        <span>这里是内容区</span>
        <span class="action">编辑</span>
      </div>
    </template>
  </el-collapse-item>
</el-collapse>
```

## API

### Class

| 类名 | 作用 | 说明 |
| --- | --- | --- |
| `u-collapse` | 折叠面板增强外壳 | 统一边框、圆角和内容节奏 |
| `action` | 悬停动作项 | 面板 hover 时显现的轻量操作元素 |

这些类只负责增强层样式，按需叠加即可，不需要替代 `element-plus` 原生能力。

