# @xiaou66/u-utools-ui 使用指南

## 🎉 Vue Component Type Helpers 集成完成！

现在您可以在使用组件时获得完整的类型提示和智能补全。

## 🚀 快速开始

### 1. 基础用法（推荐）

```vue
<script setup lang="ts">
import { useComponentProps, UtoolsLayout } from '@xiaou66/u-utools-ui'

// ✨ 在这里输入时会有完整的智能提示
const props = useComponentProps('UtoolsLayout', {
  title: 'My App Title', // 智能提示: string | undefined
  avatar: 'https://example.com/avatar.png' // 智能提示: string | undefined
})
</script>

<template>
  <UtoolsLayout v-bind="props">
    <div>您的应用内容</div>
  </UtoolsLayout>
</template>
```

### 2. 创建组件 Props

```vue
<script setup lang="ts">
import { createComponentProps, UtoolsLayout } from '@xiaou66/u-utools-ui'

const props = createComponentProps('UtoolsLayout', {
  title: 'My Title', // 有智能提示
  avatar: 'https://example.com/avatar.png' // 有智能提示
})
</script>

<template>
  <UtoolsLayout v-bind="props">
    <div>内容</div>
  </UtoolsLayout>
</template>
```

### 3. 直接使用类型注解

```vue
<script setup lang="ts">
import { UtoolsLayout, type UtoolsLayoutProps } from '@xiaou66/u-utools-ui'

const props: UtoolsLayoutProps = {
  title: 'My Title', // 有智能提示
  avatar: 'https://example.com/avatar.png' // 有智能提示
}
</script>

<template>
  <UtoolsLayout v-bind="props">
    <div>内容</div>
  </UtoolsLayout>
</template>
```

### 4. 响应式 Props

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { 
  useReactiveComponentProps, 
  UtoolsLayout, 
  type UtoolsLayoutProps 
} from '@xiaou66/u-utools-ui'

const propsRef = ref<UtoolsLayoutProps>({
  title: 'Initial Title',
  avatar: 'https://example.com/avatar.png'
})

const reactiveProps = useReactiveComponentProps('UtoolsLayout', propsRef)

function updateProps() {
  propsRef.value = {
    title: 'Updated Title',
    avatar: 'https://example.com/new-avatar.png'
  }
}
</script>

<template>
  <UtoolsLayout v-bind="reactiveProps">
    <div>内容</div>
  </UtoolsLayout>
  <button @click="updateProps">更新 Props</button>
</template>
```

## 🛠️ 可用的工具函数

### useComponentProps
创建带有完整类型提示的组件 props（推荐使用）

### createComponentProps
创建组件 props 的工厂函数

### useReactiveComponentProps
创建响应式的组件 props

### getComponentDefaultProps
获取组件的默认 props 值

### validateComponentProps
验证组件 props 是否正确

## 📝 可用的组件类型

### UtoolsLayout
主要的布局组件，包含侧边栏和主内容区域

**Props (通过 ComponentProps 自动提取):**
- `title?: string` - 应用标题
- `avatar?: string` - 头像 URL

**Emits (通过 ComponentEmit 自动提取):**
- 自动从组件定义中提取 emit 事件类型

**Slots (通过 ComponentSlots 自动提取):**
- 自动从组件定义中提取 slot 类型

### UtoolsBaseLayout
基础布局组件

**所有类型都通过 vue-component-type-helpers 自动提取，无需手动维护！**

## 🎯 智能提示特性

- ✅ **属性名智能补全**: 输入时自动提示可用的 props
- ✅ **类型检查**: 错误的类型会被标记
- ✅ **文档提示**: 鼠标悬停显示属性说明
- ✅ **默认值提示**: 显示属性的默认值
- ✅ **必需属性检查**: 标记缺失的必需属性

## 🔧 IDE 配置

确保您的 VS Code 安装了以下插件：

1. **Vue Language Features (Volar)** - Vue 3 支持
2. **TypeScript Vue Plugin (Volar)** - TypeScript 支持

## 📁 示例文件

查看以下文件获取完整示例：

- `src/test-type-hints.vue` - 完整的测试示例
- `src/examples/component-usage-examples.vue` - 详细的使用示例
- `README-type-helpers.md` - 详细的技术文档

## 🐛 故障排除

### 没有智能提示？

1. 确保安装了正确的 VS Code 插件
2. 重启 TypeScript 服务：`Ctrl+Shift+P` → "TypeScript: Restart TS Server"
3. 检查 `tsconfig.json` 配置是否正确

### 类型错误？

1. 确保导入路径正确
2. 检查组件 props 定义
3. 更新到最新版本的依赖

## 🎉 开始使用

现在您可以享受完整的类型提示体验了！在编写代码时，IDE 会自动提示可用的属性、类型和文档。

Happy coding! 🚀
