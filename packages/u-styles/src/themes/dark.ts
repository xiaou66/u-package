import type { ThemeContract } from './contract'

export const darkTheme = {
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.55)',
    placeholder: 'rgba(255, 255, 255, 0.35)',
    disabled: 'rgb(var(--u-blue-5))',
    link: 'rgb(var(--u-blue-5))',
    brand: 'rgb(var(--u-blue-5))',
    danger: 'rgb(var(--red-6))',
    tips: 'rgb(var(--gray-5))',
    hover: 'rgb(var(--u-blue-5))',
  },
  surface: {
    page: '#303133',
    panel: '#2E2E30',
    container: '#2a2a2b',
    elevated: '#313132',
    hover: 'rgb(var(--gray-3), 0.65)',
    active: 'rgb(var(--gray-4), 0.65)',
    inverse: 'rgb(var(--u-bg-inverse-1))',
    popup: '#373739',
  },
  fill: {
    weak: 'rgba(255, 255, 255, .04)',
    default: 'rgba(255, 255, 255, .08)',
    strong: 'rgba(255, 255, 255, .12)',
    stronger: 'rgba(255, 255, 255, .16)',
  },
  border: {
    default: 'rgb(var(--gray-3))',
    subtle: 'rgb(var(--gray-2))',
    strong: 'rgb(var(--gray-4))',
    focus: 'rgb(var(--u-blue-5))',
  },
  status: {
    success: 'rgb(var(--green-6))',
    warning: 'rgb(var(--orange-6))',
    danger: 'rgb(var(--red-6))',
    info: 'rgb(var(--u-blue-5))',
  },
} satisfies ThemeContract
