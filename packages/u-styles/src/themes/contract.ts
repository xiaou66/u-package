export interface ThemeContract {
  text: {
    primary: string
    secondary: string
    placeholder: string
    disabled: string
    link: string
    brand: string
    danger: string
    tips: string
    hover: string
  }
  surface: {
    page: string
    panel: string
    container: string
    elevated: string
    hover: string
    active: string
    inverse: string
    popup: string
  }
  fill: {
    weak: string
    default: string
    strong: string
    stronger: string
  }
  border: {
    default: string
    subtle: string
    strong: string
    focus: string
  }
  status: {
    success: string
    warning: string
    danger: string
    info: string
  }
}
