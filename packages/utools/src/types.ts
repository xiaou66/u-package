/**
 * 使用 vue-component-type-helpers 的组件类型定义
 * 提供完整的组件 props 智能提示
 *
 * 🤖 此文件由脚本自动生成，请勿手动修改
 * 生成时间: 2025-07-25T13:30:15.182Z
 * 组件数量: 3
 */

import type { ComponentProps, ComponentSlots, ComponentEmit } from 'vue-component-type-helpers'
import type { DefineComponent } from 'vue'
import DemoCard from './components/demo/DemoCard/DemoCard.vue'
import UtoolsBaseLayout from './components/layout/UtoolsLayout/UtoolsBaseLayout.vue'
import UtoolsLayout from './components/layout/UtoolsLayout/UtoolsLayout.vue'

// 使用 vue-component-type-helpers 提取组件类型
// DemoCard 组件类型
export type DemoCardProps = ComponentProps<typeof DemoCard>
export type DemoCardEmits = ComponentEmit<typeof DemoCard>
export type DemoCardSlots = ComponentSlots<typeof DemoCard>

// UtoolsBaseLayout 组件类型
export type UtoolsBaseLayoutProps = ComponentProps<typeof UtoolsBaseLayout>
export type UtoolsBaseLayoutEmits = ComponentEmit<typeof UtoolsBaseLayout>
export type UtoolsBaseLayoutSlots = ComponentSlots<typeof UtoolsBaseLayout>

// UtoolsLayout 组件类型
export type UtoolsLayoutProps = ComponentProps<typeof UtoolsLayout>
export type UtoolsLayoutEmits = ComponentEmit<typeof UtoolsLayout>
export type UtoolsLayoutSlots = ComponentSlots<typeof UtoolsLayout>

// 组件类型映射
export interface ComponentTypeMap {
  DemoCard: {
    props: DemoCardProps
    emits: DemoCardEmits
    slots: DemoCardSlots
  }
  UtoolsBaseLayout: {
    props: UtoolsBaseLayoutProps
    emits: UtoolsBaseLayoutEmits
    slots: UtoolsBaseLayoutSlots
  }
  UtoolsLayout: {
    props: UtoolsLayoutProps
    emits: UtoolsLayoutEmits
    slots: UtoolsLayoutSlots
  }
}

// 辅助函数：创建带类型提示的组件 props
export function createComponentProps<T extends keyof ComponentTypeMap>(
  componentName: T,
  props: ComponentTypeMap[T]['props']
): ComponentTypeMap[T]['props'] {
  return props
}

// 辅助函数：获取组件 props 类型（用于类型推断）
export function getComponentPropsType<T extends keyof ComponentTypeMap>(
  componentName: T
): ComponentTypeMap[T]['props'] {
  return {} as ComponentTypeMap[T]['props']
}

// 导出组件实例类型
export type DemoCardInstance = InstanceType<typeof DemoCard>
export type UtoolsBaseLayoutInstance = InstanceType<typeof UtoolsBaseLayout>
export type UtoolsLayoutInstance = InstanceType<typeof UtoolsLayout>

// 全局组件类型声明
declare module 'vue' {
  export interface GlobalComponents {
    DemoCard: typeof DemoCard
    UtoolsBaseLayout: typeof UtoolsBaseLayout
    UtoolsLayout: typeof UtoolsLayout
  }
}
