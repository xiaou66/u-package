import type { ComponentResolver } from 'unplugin-vue-components'

export interface XiaouResolverOptions {
  /**
   * 组件前缀
   * @default 'X'
   */
  prefix?: string

  /**
   * 是否自动导入样式
   * @default false
   * @deprecated 已移除按需导入样式，请手动导入全局样式 '@xiaou66/u-web-ui/dist/u-web-ui.css'
   */
  importStyle?: boolean | 'css' | 'less' | 'scss'

  /**
   * 包名称
   * @default '@xiaou66/u-web-ui'
   */
  packageName?: string

  /**
   * 组件目录
   * @default 'components'
   */
  componentsDir?: string
}

/**
 * 组件映射表
 * 组件名 -> { 路径 }
 */
const COMPONENT_MAP: Record<string, { path: string }> = {
  // 基础组件
  'BackTop': {
    path: 'components/BackTop'
  },
  'PageHeader': {
    path: 'components/PageHeader'
  },
  'Result': {
    path: 'components/Result'
  },
  'Scrollbar': {
    path: 'components/Scrollbar'
  },
  'TimeSelect': {
    path: 'components/TimeSelect'
  },

  // 布局组件
  'WebLayout': {
    path: 'components/layout/WebLayout'
  },
  'WebBaseLayout': {
    path: 'components/layout/WebLayout'
  },
  'UtoolsLayout': {
    path: 'components/layout/UtoolsLayout'
  },
  'UtoolsBaseLayout': {
    path: 'components/layout/UtoolsLayout'
  },
  'SplitPanel': {
    path: 'components/layout/SplitPanel'
  },

  // 菜单组件
  'LeftMenu': {
    path: 'components/menu/LeftMenu'
  },
  'ContextMenu': {
    path: 'components/menu/ContextMenu'
  },
  'ContextMenuItem': {
    path: 'components/menu/ContextMenu'
  },
  'ContextMenuGroup': {
    path: 'components/menu/ContextMenu'
  },
  'ContextMenuDivider': {
    path: 'components/menu/ContextMenu'
  },
  'ContextMenuSubmenu': {
    path: 'components/menu/ContextMenu'
  },

  // 设置组件
  'Setting': {
    path: 'components/Setting'
  },
  'SettingItem': {
    path: 'components/Setting/SettingItem'
  },
  'SettingGroup': {
    path: 'components/Setting/SettingGroup'
  },
  'SettingDivision': {
    path: 'components/Setting/SettingDivision'
  },

  // 开关组件
  'SwitchPlus': {
    path: 'components/switch/SwitchPlus'
  },
  'SwitchPlusEnable': {
    path: 'components/switch/SwitchPlus'
  },

  // 容器组件
  'LazyLoader': {
    path: 'components/container/LazyLoader'
  }
}

/**
 * Xiaou 组件库解析器
 */
export function XiaouResolver(options: XiaouResolverOptions = {}): ComponentResolver {
  const {
    prefix = '',
    importStyle = false,
    packageName = '@xiaou66/u-web-ui',
    componentsDir = 'components'
  } = options

  return {
    type: 'component',
    resolve: (name: string) => {
      // 移除前缀（如果有）
      const componentName = prefix && name.startsWith(prefix)
        ? name.slice(prefix.length)
        : name

      // 查找组件映射
      const componentInfo = COMPONENT_MAP[componentName]

      if (!componentInfo) {
        return
      }

      // 返回组件解析信息
      // 对于带前缀的组件，需要使用 PascalCase 格式的组件名
      const resolvedName = prefix && name.startsWith(prefix)
        ? componentName.charAt(0).toUpperCase() + componentName.slice(1)
        : componentName

      return {
        name: resolvedName,
        from: packageName,
      }
    }
  }
}
