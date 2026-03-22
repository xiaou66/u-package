import type { ThemeContract } from './contract'

export const lightTheme = {
  text: {
    primary: 'rgba(0, 0, 0, 0.9)',
    secondary: 'rgba(0, 0, 0, 0.6)',
    placeholder: 'rgba(0, 0, 0, 0.4)',
    disabled: 'rgba(0, 0, 0, 0.26)',
    link: '#003cab',
    brand: 'rgb(var(--u-blue-5))',
    danger: 'rgb(var(--red-6))',
    tips: 'rgb(var(--gray-5))',
    hover: 'rgb(var(--u-blue-5))',
  },
  surface: {
    page: '#F4F4F4',
    panel: '#FAFBFB',
    container: '#ffffff',
    elevated: '#ffffff',
    hover: 'rgb(var(--gray-3), 0.5)',
    active: 'rgb(var(--gray-3), 0.8)',
    inverse: 'rgb(var(--u-bg-inverse-1))',
    popup: '#fff',
  },
  fill: {
    weak: 'rgb(var(--gray-1))',
    default: 'rgb(var(--gray-2))',
    strong: 'rgb(var(--gray-3))',
    stronger: 'rgb(var(--gray-4))',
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
