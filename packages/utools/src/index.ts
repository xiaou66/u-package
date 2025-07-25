import '@xiaou66/u-web-ui/dist/u-web-ui.css'
import './assets/less/index.less'
import 'virtual:uno.css'

// 导出所有组件
export * from '@xiaou66/u-web-ui';
export * from './components';

// 导出类型定义和辅助函数
export * from './types';

// 导出 Composables
export * from './composables/useComponentProps';

// 导出类型辅助工具
export { createComponentProps, getComponentPropsType } from './types';
export {
  useComponentProps,
  useReactiveComponentProps,
  getComponentDefaultProps,
  validateComponentProps
} from './composables/useComponentProps';

export type {
  DemoCardProps,
  DemoCardEmits,
  DemoCardSlots,
  DemoCardInstance,
  UtoolsLayoutProps,
  UtoolsLayoutEmits,
  UtoolsLayoutSlots,
  UtoolsBaseLayoutProps,
  UtoolsBaseLayoutEmits,
  UtoolsBaseLayoutSlots,
  ComponentTypeMap,
  UtoolsLayoutInstance,
  UtoolsBaseLayoutInstance
} from './types';
