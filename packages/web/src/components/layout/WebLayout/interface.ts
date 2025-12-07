import type { JSX } from "vue/jsx-runtime";

export interface WebLayoutSlot {
  /**
   * 头部插槽 - 用于自定义头部内容
   */
  header?(): JSX.Element;
  /** 左侧菜单插槽 - 用于自定义左侧菜单内容 */
  left?(): JSX.Element;
  /** 默认插槽 - 主要内容区域 */
  default?(): JSX.Element;
}
