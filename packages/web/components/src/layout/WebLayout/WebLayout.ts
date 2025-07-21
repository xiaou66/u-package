import type { JSX } from "vue/jsx-runtime";

export interface WebLayoutSlot {
  /** Logo 插槽 - 用于显示网站 logo */
  logo?(): JSX.Element;
  /** 操作区插槽 - 用于显示头部操作按钮 */
  operations?(): JSX.Element;
  /** 左侧菜单插槽 - 用于自定义左侧菜单内容 */
  left?(): JSX.Element;
  /** 默认插槽 - 主要内容区域 */
  default?(): JSX.Element;
}
