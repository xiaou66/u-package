# ContextMenu 右键菜单组件

基于原生实现的右键菜单组件，提供了丰富的自定义选项和良好的用户体验，支持多级子菜单。

## 组件特性

- 🎯 原生实现，无外部依赖
- 🔧 支持受控和非受控模式
- 📝 支持菜单项分组
- 🎨 支持危险项样式
- ⌨️ 支持禁用项
- 🔀 支持分隔线
- 🌳 支持多级子菜单
- 📱 响应式设计
- 🌙 支持暗色主题

## 基础用法

```vue
<template>
  <ContextMenu @select="handleSelect">
    <div class="target">右键点击这里</div>
    <template #content>
      <ContextMenuItem label="复制" value="copy" />
      <ContextMenuItem label="粘贴" value="paste" />
      <ContextMenuDivider />
      <ContextMenuItem label="删除" value="delete" danger />
    </template>
  </ContextMenu>
</template>

<script setup>
import { ContextMenu, ContextMenuItem, ContextMenuDivider } from '@xiaou66/u-web-ui'

const handleSelect = (value, event) => {
  console.log('选择了:', value)
}
</script>
```

## 分组菜单

```vue
<template>
  <ContextMenu @select="handleSelect">
    <div class="target">右键查看分组菜单</div>
    <template #content>
      <ContextMenuGroup title="编辑">
        <ContextMenuItem label="撤销" value="undo" />
        <ContextMenuItem label="重做" value="redo" />
      </ContextMenuGroup>
      <ContextMenuDivider />
      <ContextMenuGroup title="文件操作">
        <ContextMenuItem label="新建" value="new" />
        <ContextMenuItem label="保存" value="save" />
      </ContextMenuGroup>
    </template>
  </ContextMenu>
</template>
```

## 多级菜单

```vue
<template>
  <ContextMenu @select="handleSelect">
    <div class="target">右键查看多级菜单</div>
    <template #content>
      <ContextMenuItem label="刷新" value="refresh" />
      <ContextMenuDivider />
      
      <ContextMenuSubmenu label="新建" icon="➕">
        <ContextMenuItem label="文件夹" value="new-folder" />
        <ContextMenuItem label="文本文件" value="new-text" />
        <ContextMenuSubmenu label="代码文件" icon="💻">
          <ContextMenuItem label="JavaScript" value="new-js" />
          <ContextMenuItem label="TypeScript" value="new-ts" />
          <ContextMenuItem label="Vue 组件" value="new-vue" />
        </ContextMenuSubmenu>
      </ContextMenuSubmenu>
      
      <ContextMenuSubmenu label="编辑" icon="✏️">
        <ContextMenuItem label="剪切" value="cut" />
        <ContextMenuItem label="复制" value="copy" />
        <ContextMenuItem label="粘贴" value="paste" />
      </ContextMenuSubmenu>
    </template>
  </ContextMenu>
</template>
```

## 组件 API

### ContextMenu Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `hideOnSelect` | `boolean` | `true` | 选择后是否隐藏菜单 |

### ContextMenu Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `select` | `(value: any, event: Event)` | 选择菜单项时触发 |

### ContextMenuItem Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | `string` | - | 菜单项文本 |
| `value` | `string \| number` | - | 菜单项值 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `danger` | `boolean` | `false` | 是否为危险操作 |
| `icon` | `string` | - | 图标（支持emoji或字符） |

### ContextMenuGroup Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | - | 分组标题 |

### ContextMenuSubmenu Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | `string` | - | 子菜单标题 |
| `disabled` | `boolean` | `false` | 是否禁用子菜单 |
| `icon` | `string` | - | 图标（支持emoji或字符） |

## 类型定义

```typescript
export interface ContextMenuOption {
  label: string
  value: string | number
  disabled?: boolean
  danger?: boolean
  icon?: string
}

export interface ContextMenuGroup {
  title: string
  children: ContextMenuOption[]
}
```

## 样式定制

组件提供了完整的CSS类名，支持自定义样式：

- `.u-context-menu-trigger` - 触发器容器
- `.u-context-menu-menu` - 菜单容器
- `.u-context-menu-item` - 菜单项
- `.u-context-menu-item--disabled` - 禁用项
- `.u-context-menu-item--danger` - 危险项
- `.u-context-menu-submenu` - 子菜单项
- `.u-context-menu-submenu__arrow` - 子菜单箭头
- `.u-context-menu-group` - 菜单分组
- `.u-context-menu-divider` - 分隔线

## 特性说明

### 多级菜单

- 支持无限层级嵌套
- 智能位置计算，自动避免超出屏幕边界
- 鼠标悬浮150ms后显示子菜单，离开150ms后隐藏
- 子菜单默认显示在右侧，空间不足时自动调整到左侧

### 交互体验

- 支持键盘Esc键关闭菜单
- 点击菜单外区域自动关闭
- 选择菜单项后自动关闭（可配置）
- 平滑的动画过渡效果

### 响应式设计

- 自动检测屏幕边界并调整位置
- 支持移动端触摸操作
- 暗色主题自动适配

## 注意事项

1. 子菜单的显示有150ms的延迟，避免误触发
2. 菜单项的 `value` 属性在同一菜单中应该唯一
3. 图标支持emoji字符或任意文本
4. 禁用的子菜单无法展开
5. 建议子菜单层级不超过3层，以保持良好的用户体验 