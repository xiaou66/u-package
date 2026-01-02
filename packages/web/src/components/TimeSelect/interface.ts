export interface TimeSelectProps {
  /** 禁用状态 */
  disabled?: boolean
  /** 文本框可输入 */
  editable?: boolean
  /** 是否显示清除按钮 */
  clearable?: boolean
  /** 是否在选项中包含end */
  includeEndTime?: boolean
  /** 输入框尺寸 */
  size?: 'small' | 'default' | 'large'
  /** 非范围选择时的占位内容 */
  placeholder?: string
  /** 原生属性 */
  name?: string
  /** 自定义前缀图标 */
  prefixIcon?: string
  /** 自定义清除图标 */
  clearIcon?: string
  /** 开始时间 */
  start?: string
  /** 结束时间 */
  end?: string
  /** 间隔时间 */
  step?: string
  /** 最早时间点，早于该时间的时间段将被禁用 */
  minTime?: string
  /** 最晚时间点，晚于该时间的时间段将被禁用 */
  maxTime?: string
  /** 设置时间格式 */
  format?: string
  /** 组件的空值配置 */
  emptyValues?: any[]
  /** 清空选项的值 */
  valueOnClear?: string | number | boolean | Function
  /**
   * 是否有边框
   */
  border?: boolean
  /**
   * 下拉菜单是否 teleport 到 body，解决在弹窗中下拉被截断的问题
   * @default true
   */
  teleport?: boolean
}

export interface TimeSelectEmits {
  /** v-model 更新事件 */
  'update:modelValue': [value: string]
  /** 用户确认选定的值时触发 */
  change: [value: string]
  /** 在组件 Input 失去焦点时触发 */
  blur: [event: FocusEvent]
  /** 在组件 Input 获得焦点时触发 */
  focus: [event: FocusEvent]
  /** 可清空的单选模式下用户点击清空按钮时触发 */
  clear: []
}

export interface TimeSelectExpose {
  /** 使 input 获取焦点 */
  focus: () => void
  /** 使 input 失去焦点 */
  blur: () => void
}
