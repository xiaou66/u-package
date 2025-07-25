# 自动生成组件类型系统

## 🎉 功能概述

现在您的 `types.ts` 文件可以根据导出的组件自动生成！无需手动维护组件类型定义。

## 🚀 工作原理

### 1. 自动扫描组件
脚本会自动扫描 `src/components` 目录下的所有 `index.ts` 文件，提取组件导出信息：

```typescript
// src/components/layout/UtoolsLayout/index.ts
export { default as UtoolsBaseLayout } from './UtoolsBaseLayout.vue'
export { default as UtoolsLayout } from './UtoolsLayout.vue'
```

### 2. 自动生成类型
基于扫描到的组件，自动生成完整的类型定义：

```typescript
// 自动生成的 types.ts
import type { ComponentProps, ComponentSlots, ComponentEmit } from 'vue-component-type-helpers'
import UtoolsLayout from './components/layout/UtoolsLayout/UtoolsLayout.vue'
import UtoolsBaseLayout from './components/layout/UtoolsLayout/UtoolsBaseLayout.vue'

// 自动提取类型
export type UtoolsLayoutProps = ComponentProps<typeof UtoolsLayout>
export type UtoolsLayoutEmits = ComponentEmit<typeof UtoolsLayout>
export type UtoolsLayoutSlots = ComponentSlots<typeof UtoolsLayout>

// 自动生成 ComponentTypeMap
export interface ComponentTypeMap {
  UtoolsLayout: {
    props: UtoolsLayoutProps
    emits: UtoolsLayoutEmits
    slots: UtoolsLayoutSlots
  }
  // ... 其他组件
}
```

## 🛠️ 使用方法

### 手动生成
```bash
# 手动运行生成脚本
pnpm run generate-types
```

### 自动生成
- ✅ **构建时自动生成** - `pnpm run build` 会自动运行 `prebuild` 脚本
- ✅ **开发时自动监听** - Vite 插件会监听文件变化并自动重新生成
- ✅ **文件变化监听** - 监听 `src/components/**/index.ts` 和 `*.vue` 文件

### 监听的文件类型
- `src/components/**/index.ts` - 组件导出文件
- `src/components/**/*.vue` - Vue 组件文件

## 📁 文件结构要求

为了让自动生成正常工作，请遵循以下文件结构：

```
src/components/
├── layout/
│   ├── UtoolsLayout/
│   │   ├── UtoolsLayout.vue
│   │   ├── UtoolsBaseLayout.vue
│   │   └── index.ts              # 导出文件
│   └── index.ts                  # 可选的分组导出
├── form/
│   ├── FormItem/
│   │   ├── FormItem.vue
│   │   └── index.ts
│   └── index.ts
└── index.ts                      # 主导出文件
```

### 导出格式要求

在组件的 `index.ts` 文件中，使用以下格式导出：

```typescript
// ✅ 支持的导出格式
export { default as ComponentName } from './ComponentName.vue'
export { ComponentName } from './ComponentName.vue'

// ❌ 不支持的格式
export * from './ComponentName.vue'
export ComponentName from './ComponentName.vue'
```

## 🎯 组件命名规则

脚本会自动过滤组件，只处理符合以下条件的组件：

- ✅ 以大写字母开头的组件名
- ✅ 只包含字母和数字
- ❌ 跳过包含 `Test` 的组件
- ❌ 跳过包含 `Example` 的组件

## 🔧 配置选项

### Vite 插件配置

在 `vite.config.ts` 中配置：

```typescript
import autoGenerateTypesPlugin from './plugins/auto-generate-types-plugin.js'

export default defineConfig({
  plugins: [
    autoGenerateTypesPlugin({
      enabled: true,                    // 是否启用插件
      watchPaths: [                     // 监听的文件路径
        'src/components/**/index.ts',
        'src/components/**/*.vue'
      ],
      outputFile: 'src/types.ts',       // 输出文件路径
      debounceMs: 500                   // 防抖延迟（毫秒）
    }),
    // ... 其他插件
  ]
})
```

### 脚本配置

脚本支持以下功能：

- 🔍 **智能扫描** - 递归扫描组件目录
- 📝 **自动生成** - 基于模板生成类型文件
- 💾 **自动备份** - 生成前自动备份现有文件
- 🎯 **组件过滤** - 只处理有效的组件名称

## 📊 生成的内容

每次运行脚本会生成包含以下内容的 `types.ts` 文件：

1. **导入声明** - 自动导入所有组件
2. **类型提取** - 使用 `vue-component-type-helpers` 提取类型
3. **类型映射** - 生成 `ComponentTypeMap` 接口
4. **辅助函数** - 提供类型辅助工具
5. **实例类型** - 导出组件实例类型
6. **全局声明** - Vue 全局组件类型声明

## 🎉 优势

### 自动化
- ✅ 无需手动维护类型定义
- ✅ 组件变更时自动同步类型
- ✅ 减少人为错误

### 类型安全
- ✅ 使用 `vue-component-type-helpers` 确保类型准确性
- ✅ 自动提取 Props、Emits、Slots 类型
- ✅ 完整的 TypeScript 支持

### 开发体验
- ✅ 完整的智能提示
- ✅ 实时类型检查
- ✅ 自动补全功能

## 🔄 工作流程

1. **开发组件** - 创建新的 Vue 组件
2. **导出组件** - 在 `index.ts` 中导出组件
3. **自动生成** - 脚本自动检测并生成类型
4. **享受提示** - 在使用组件时获得完整类型提示

## 📝 注意事项

- 🤖 **自动生成文件** - `types.ts` 文件头部会标注为自动生成，请勿手动修改
- 💾 **自动备份** - 每次生成前会自动备份现有文件
- 🔄 **增量更新** - 只有在组件变更时才会重新生成
- 📁 **文件结构** - 请遵循推荐的文件结构以确保正常工作

## 🚀 开始使用

1. 确保您的组件按照推荐的文件结构组织
2. 在组件的 `index.ts` 文件中正确导出组件
3. 运行 `pnpm run generate-types` 或启动开发服务器
4. 享受自动生成的类型提示！

现在您可以专注于组件开发，类型定义会自动为您处理！🎉
