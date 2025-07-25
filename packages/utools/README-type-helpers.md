# Vue Component Type Helpers 使用指南

本项目使用 `vue-component-type-helpers` 来提供完整的组件类型提示和智能补全。

## 安装

```bash
pnpm add vue-component-type-helpers
```

## 功能特性

- ✅ 完整的组件 Props 类型提示
- ✅ 组件 Emits 类型提取
- ✅ 组件 Slots 类型提取
- ✅ 响应式 Props 支持
- ✅ 类型验证和默认值
- ✅ 开发时智能补全

## 使用方法

### 1. 基础用法 - useComponentProps (推荐)

```vue
<script setup lang="ts">
import { useComponentProps, UtoolsLayout } from '@xiaou66/u-utools-ui'

// 在输入时会有完整的智能提示
const props = useComponentProps('UtoolsLayout', {
  title: 'My Title', // 智能提示：string | undefined
  avatar: 'https://example.com/avatar.png' // 智能提示：string | undefined
})
</script>

<template>
  <UtoolsLayout v-bind="props">
    <div>内容</div>
  </UtoolsLayout>
</template>
```

### 2. 创建组件 Props - createComponentProps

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

### 5. 获取默认值

```ts
import { getComponentDefaultProps } from '@xiaou66/u-utools-ui'

const defaults = getComponentDefaultProps('UtoolsLayout')
console.log(defaults) // { title: 'utools demo', avatar: 'https://www.u-tools.cn/assets/favicon.png' }
```

### 6. Props 验证

```ts
import { validateComponentProps } from '@xiaou66/u-utools-ui'

const props = {
  title: 'My Title',
  avatar: 'https://example.com/avatar.png'
}

const validation = validateComponentProps('UtoolsLayout', props)
if (!validation.valid) {
  console.error('Props 验证失败:', validation.errors)
}
```

## 可用的组件类型

### UtoolsLayout

```ts
interface UtoolsLayoutProps {
  /** 标题 */
  title?: string
  /** 头像 URL */
  avatar?: string
}
```

### UtoolsBaseLayout

```ts
interface UtoolsBaseLayoutProps {
  // 基础布局组件的 props
}
```

## 类型导出

所有类型都是通过 `vue-component-type-helpers` 自动提取的：

```ts
import type { ComponentProps, ComponentEmit, ComponentSlots } from 'vue-component-type-helpers'

// 自动提取的类型
export type UtoolsLayoutProps = ComponentProps<typeof UtoolsLayout>
export type UtoolsLayoutEmits = ComponentEmit<typeof UtoolsLayout>
export type UtoolsLayoutSlots = ComponentSlots<typeof UtoolsLayout>

// Props 类型
export type {
  UtoolsLayoutProps,
  UtoolsBaseLayoutProps
}

// Emits 类型 (使用 ComponentEmit 自动提取)
export type {
  UtoolsLayoutEmits,
  UtoolsBaseLayoutEmits
}

// Slots 类型 (使用 ComponentSlots 自动提取)
export type {
  UtoolsLayoutSlots,
  UtoolsBaseLayoutSlots
}

// 实例类型
export type {
  UtoolsLayoutInstance,
  UtoolsBaseLayoutInstance
}
```

## IDE 配置

确保您的 IDE (VS Code) 安装了以下插件：

- Vue Language Features (Volar)
- TypeScript Vue Plugin (Volar)

## 故障排除

### 1. 没有智能提示

确保：
- 安装了正确的 IDE 插件
- TypeScript 配置正确
- 组件类型已正确导出

### 2. 类型错误

检查：
- 组件 props 定义是否正确
- 导入路径是否正确
- TypeScript 版本兼容性

### 3. 构建错误

确保：
- `vue-component-type-helpers` 版本兼容
- TypeScript 配置正确
- 所有依赖已安装

## 示例项目

查看 `src/examples/component-usage-examples.vue` 文件获取完整的使用示例。

## 更多信息

- [vue-component-type-helpers 文档](https://github.com/johnsoncodehk/vue-component-type-helpers)
- [Vue 3 TypeScript 指南](https://vuejs.org/guide/typescript/overview.html)
