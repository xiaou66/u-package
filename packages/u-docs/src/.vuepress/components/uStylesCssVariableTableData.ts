export type CssVariableTableLocaleText = {
  en: string
  zh: string
}

export type CssVariableTableHeaders = {
  en: {
    name: string
    value: string
    cssVar: string
    description: string
  }
  zh: {
    name: string
    value: string
    cssVar: string
    description: string
  }
}

export type CssVariableTableRow = {
  tokenName: string
  value: string
  cssVar: string
  description: CssVariableTableLocaleText
  swatch?: string
}

const canonicalSectionIds = ['text', 'surface', 'fill', 'border', 'status'] as const

export type CssVariableTableSectionId = (typeof canonicalSectionIds)[number]

export type CssVariableTableSection = {
  id: CssVariableTableSectionId
  title: CssVariableTableLocaleText
  rows: CssVariableTableRow[]
}

export const sectionOrder = canonicalSectionIds

export const tableHeaders: CssVariableTableHeaders = {
  en: {
    name: 'Variable Name',
    value: 'Value',
    cssVar: 'CSS Variable',
    description: 'Description',
  },
  zh: {
    name: '变量名',
    value: '变量值',
    cssVar: 'CSS变量',
    description: '描述',
  },
}

export const tableSectionsById: Record<CssVariableTableSectionId, CssVariableTableSection> = {
  text: {
    id: 'text',
    title: {
      en: 'Text Variables',
      zh: '文本变量',
    },
    rows: [
      {
        tokenName: 'text-primary',
        value: 'rgba(0, 0, 0, 0.9)',
        cssVar: '--u-text-primary',
        description: {
          en: 'Default body text and primary labels',
          zh: '正文、标题、主要标签',
        },
      },
      {
        tokenName: 'text-secondary',
        value: 'rgba(0, 0, 0, 0.6)',
        cssVar: '--u-text-secondary',
        description: {
          en: 'Supporting copy, meta text, and secondary labels',
          zh: '辅助说明、元信息',
        },
      },
      {
        tokenName: 'text-placeholder',
        value: 'rgba(0, 0, 0, 0.4)',
        cssVar: '--u-text-placeholder',
        description: {
          en: 'Placeholder text in inputs and empty states',
          zh: '输入框 placeholder',
        },
      },
      {
        tokenName: 'text-disabled',
        value: 'rgba(0, 0, 0, 0.26)',
        cssVar: '--u-text-disabled',
        description: {
          en: 'Disabled text and inactive controls',
          zh: '不可交互控件文案',
        },
      },
      {
        tokenName: 'text-link',
        value: '#003cab',
        cssVar: '--u-text-link',
        description: {
          en: 'Link text that must read as a link, not generic brand text',
          zh: '可点击链接、跳转动作',
        },
      },
      {
        tokenName: 'text-brand',
        value: 'rgb(var(--u-blue-5))',
        cssVar: '--u-text-brand',
        description: {
          en: 'Brand-emphasis text, badges, and highlight labels',
          zh: '品牌强调、主动作',
        },
      },
      {
        tokenName: 'text-danger',
        value: 'rgb(var(--red-6))',
        cssVar: '--u-text-danger',
        description: {
          en: 'Error text and destructive-state labels',
          zh: '错误、删除、负向提示',
        },
      },
      {
        tokenName: 'text-tips',
        value: 'rgb(var(--gray-5))',
        cssVar: '--u-text-tips',
        description: {
          en: 'Tips, helper hints, and low-emphasis guidance',
          zh: '说明、tips、轻提示',
        },
      },
      {
        tokenName: 'text-hover',
        value: 'rgb(var(--u-blue-5))',
        cssVar: '--u-text-hover',
        description: {
          en: 'Hover-state text emphasis',
          zh: '悬浮态链接、可交互文本',
        },
      },
    ],
  },
  surface: {
    id: 'surface',
    title: {
      en: 'Surface Variables',
      zh: '表面变量',
    },
    rows: [
      {
        tokenName: 'surface-page',
        value: '#F4F4F4',
        cssVar: '--u-surface-page',
        description: {
          en: 'App page background',
          zh: '整页背景',
        },
      },
      {
        tokenName: 'surface-panel',
        value: '#FAFBFB',
        cssVar: '--u-surface-panel',
        description: {
          en: 'Section panels and content bands',
          zh: '侧栏、分区面板',
        },
      },
      {
        tokenName: 'surface-container',
        value: '#ffffff',
        cssVar: '--u-surface-container',
        description: {
          en: 'Card and container backgrounds',
          zh: '卡片、内容容器',
        },
      },
      {
        tokenName: 'surface-elevated',
        value: '#ffffff',
        cssVar: '--u-surface-elevated',
        description: {
          en: 'Raised surfaces such as dropdown-like content',
          zh: '更高层级的卡片',
        },
      },
      {
        tokenName: 'surface-popup',
        value: '#fff',
        cssVar: '--u-surface-popup',
        description: {
          en: 'Popovers, menus, and transient overlays',
          zh: '下拉、浮层、pop-up',
        },
      },
      {
        tokenName: 'surface-hover',
        value: 'rgb(var(--gray-3), 0.5)',
        cssVar: '--u-surface-hover',
        description: {
          en: 'Hover overlays and subtle interactive feedback',
          zh: 'hover 状态背景',
        },
        swatch: 'rgba(var(--gray-3), 0.5)',
      },
      {
        tokenName: 'surface-active',
        value: 'rgb(var(--gray-3), 0.8)',
        cssVar: '--u-surface-active',
        description: {
          en: 'Active-state overlays and pressed feedback',
          zh: '选中、按下、激活态',
        },
        swatch: 'rgba(var(--gray-3), 0.8)',
      },
      {
        tokenName: 'surface-inverse',
        value: 'rgb(var(--u-bg-inverse-1))',
        cssVar: '--u-surface-inverse',
        description: {
          en: 'Inverse surfaces that must contrast with the main theme plane',
          zh: '反色文本、反色容器',
        },
      },
    ],
  },
  fill: {
    id: 'fill',
    title: {
      en: 'Fill Variables',
      zh: '填充变量',
    },
    rows: [
      {
        tokenName: 'fill-weak',
        value: 'rgb(var(--gray-1))',
        cssVar: '--u-fill-weak',
        description: {
          en: 'Lightest neutral fill for quiet backgrounds',
          zh: '最浅的块状底色',
        },
      },
      {
        tokenName: 'fill-default',
        value: 'rgb(var(--gray-2))',
        cssVar: '--u-fill-default',
        description: {
          en: 'Standard neutral fill',
          zh: '通用填充、输入背景',
        },
      },
      {
        tokenName: 'fill-strong',
        value: 'rgb(var(--gray-3))',
        cssVar: '--u-fill-strong',
        description: {
          en: 'Stronger neutral fill for emphasis',
          zh: '强一点的分隔块、选中块',
        },
      },
      {
        tokenName: 'fill-stronger',
        value: 'rgb(var(--gray-4))',
        cssVar: '--u-fill-stronger',
        description: {
          en: 'Highest neutral fill for dense emphasis',
          zh: '更明显的强调区域',
        },
      },
    ],
  },
  border: {
    id: 'border',
    title: {
      en: 'Border Variables',
      zh: '边框变量',
    },
    rows: [
      {
        tokenName: 'border-subtle',
        value: 'rgb(var(--gray-2))',
        cssVar: '--u-border-subtle',
        description: {
          en: 'Delicate separators and low-emphasis outlines',
          zh: '细分隔线、轻容器边线',
        },
      },
      {
        tokenName: 'border-default',
        value: 'rgb(var(--gray-3))',
        cssVar: '--u-border-default',
        description: {
          en: 'Standard component borders',
          zh: '通用边线、组件轮廓',
        },
      },
      {
        tokenName: 'border-strong',
        value: 'rgb(var(--gray-4))',
        cssVar: '--u-border-strong',
        description: {
          en: 'Stronger borders and structural separation',
          zh: '更明确的分割与强调',
        },
      },
      {
        tokenName: 'border-focus',
        value: 'rgb(var(--u-blue-5))',
        cssVar: '--u-border-focus',
        description: {
          en: 'Focus rings and keyboard emphasis',
          zh: '输入框、可访问焦点态',
        },
      },
    ],
  },
  status: {
    id: 'status',
    title: {
      en: 'Status Variables',
      zh: '状态变量',
    },
    rows: [
      {
        tokenName: 'status-info',
        value: 'rgb(var(--u-blue-5))',
        cssVar: '--u-status-info',
        description: {
          en: 'Informational states and neutral callouts',
          zh: '提示、通知、信息态',
        },
      },
      {
        tokenName: 'status-success',
        value: 'rgb(var(--green-6))',
        cssVar: '--u-status-success',
        description: {
          en: 'Success states, confirmations, and positive indicators',
          zh: '成功提示、正向反馈',
        },
      },
      {
        tokenName: 'status-warning',
        value: 'rgb(var(--orange-6))',
        cssVar: '--u-status-warning',
        description: {
          en: 'Warning states and caution messaging',
          zh: '风险提醒、注意事项',
        },
      },
      {
        tokenName: 'status-danger',
        value: 'rgb(var(--red-6))',
        cssVar: '--u-status-danger',
        description: {
          en: 'Destructive states, errors, and critical alerts',
          zh: '错误、破坏性操作',
        },
      },
    ],
  },
}
