/**
 * 组件 Props 类型提示的 Composable
 * 提供更好的开发体验和智能提示
 */

import type { Ref, ComputedRef } from 'vue'
import type { ComponentTypeMap } from '../types'

/**
 * 创建带有完整类型提示的组件 props
 * @param componentName 组件名称
 * @param props props 对象
 * @returns 带有类型提示的 props
 * 
 * @example
 * ```ts
 * const utoolsLayoutProps = useComponentProps('UtoolsLayout', {
 *   title: 'My Title', // 这里会有智能提示
 *   avatar: 'https://example.com/avatar.png' // 这里会有智能提示
 * })
 * ```
 */
export function useComponentProps<T extends keyof ComponentTypeMap>(
  componentName: T,
  props: ComponentTypeMap[T]['props']
): ComponentTypeMap[T]['props'] {
  return props
}

/**
 * 创建响应式的组件 props
 * @param componentName 组件名称
 * @param props 响应式 props 对象
 * @returns 响应式的 props
 */
export function useReactiveComponentProps<T extends keyof ComponentTypeMap>(
  componentName: T,
  props: Ref<ComponentTypeMap[T]['props']> | ComputedRef<ComponentTypeMap[T]['props']>
): Ref<ComponentTypeMap[T]['props']> | ComputedRef<ComponentTypeMap[T]['props']> {
  return props
}

/**
 * 获取组件 props 的默认值
 * @param componentName 组件名称
 * @returns 组件 props 的默认值
 */
export function getComponentDefaultProps<T extends keyof ComponentTypeMap>(
  componentName: T
): Partial<ComponentTypeMap[T]['props']> {
  const defaults: Record<string, any> = {
    UtoolsLayout: {
      title: 'utools demo',
      avatar: 'https://www.u-tools.cn/assets/favicon.png'
    },
    UtoolsBaseLayout: {}
  }
  
  return defaults[componentName] || {}
}

/**
 * 验证组件 props
 * @param componentName 组件名称
 * @param props props 对象
 * @returns 验证结果
 */
export function validateComponentProps<T extends keyof ComponentTypeMap>(
  componentName: T,
  props: ComponentTypeMap[T]['props']
): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  // 这里可以添加具体的验证逻辑
  // 例如检查必需的 props 是否存在
  
  return {
    valid: errors.length === 0,
    errors
  }
}
