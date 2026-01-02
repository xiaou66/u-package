<script setup lang="ts">
import { ref, computed, nextTick, watch, onBeforeUnmount, type CSSProperties } from 'vue'
import type { TimeSelectProps, TimeSelectEmits, TimeSelectExpose } from '@'
import { Scrollbar, type ScrollbarInstance } from '../Scrollbar'

// 定义组件选项
defineOptions({
  name: 'TimeSelect',
  inheritAttrs: false,
})

// 定义 props
const props = withDefaults(defineProps<TimeSelectProps>(), {
  disabled: false,
  editable: true,
  clearable: true,
  includeEndTime: false,
  size: 'default',
  placeholder: '选择时间',
  effect: 'light',
  prefixIcon: 'clock',
  clearIcon: 'circle-close',
  start: '00:00',
  end: '23:30',
  step: '00:15',
  format: 'HH:mm',
  teleport: true,
})

// 定义 emits
const emit = defineEmits<TimeSelectEmits>()

// 响应式数据
const timeSelectRef = ref<HTMLDivElement>()
const inputRef = ref<HTMLInputElement>()
const inputWrapperRef = ref<HTMLDivElement>()
const dropdownVisible = ref(false)
const focused = ref(false)
const scrollbarRef = ref<ScrollbarInstance>()
const justSelected = ref(false) // 标记是否刚刚选择了选项

// 下拉菜单位置（用于 teleport 模式）
const dropdownStyle = ref<CSSProperties>({
  top: '0px',
  left: '0px',
  width: '0px',
  position: 'fixed',
})

// 计算下拉菜单位置
const updateDropdownPosition = () => {
  if (!props.teleport || !inputWrapperRef.value) return
  const rect = inputWrapperRef.value.getBoundingClientRect()
  dropdownStyle.value = {
    top: `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    position: 'fixed' as const,
  }
}

// 监听下拉框显示状态，更新位置
watch(dropdownVisible, (visible) => {
  if (visible && props.teleport) {
    nextTick(updateDropdownPosition)
  }
})

// 监听滚动和窗口大小变化，更新位置
let scrollHandler: (() => void) | null = null
let resizeHandler: (() => void) | null = null

watch(dropdownVisible, (visible) => {
  if (visible && props.teleport) {
    scrollHandler = () => {
      if (dropdownVisible.value) {
        updateDropdownPosition()
      }
    }
    resizeHandler = scrollHandler
    window.addEventListener('scroll', scrollHandler, true)
    window.addEventListener('resize', resizeHandler)
  } else {
    if (scrollHandler) {
      window.removeEventListener('scroll', scrollHandler, true)
      scrollHandler = null
    }
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler)
      resizeHandler = null
    }
  }
})

onBeforeUnmount(() => {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler, true)
  }
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
  }
})

// 时间部分选择状态
const selectedPart = ref<'hour' | 'minute' | null>(null)
const hourRef = ref<HTMLDivElement>()
const minuteRef = ref<HTMLDivElement>()

// 输入缓冲区，用于实现从左到右的正常输入顺序
let hourInputBuffer = ''
let minuteInputBuffer = ''

// 计算小时和分钟的显示值
const hourDisplay = computed(() => {
  if (!modelValue.value) return '--'
  const [hour] = modelValue.value.split(':')
  return hour || '--'
})

const minuteDisplay = computed(() => {
  if (!modelValue.value) return '--'
  const [, minute] = modelValue.value.split(':')
  return minute || '--'
})

const modelValue = defineModel<string>('modelValue', {})

const showClearButton = computed(() => {
  return (
    props.clearable &&
    !props.disabled &&
    modelValue.value &&
    (focused.value || dropdownVisible.value)
  )
})

// 生成时间选项列表
const timeOptions = computed(() => {
  const options: string[] = []
  const startTime = parseTimeNumberObj(props.start)
  const endTime = parseTimeNumberObj(props.end)
  const stepMinutes = parseTimeNumberObj(props.step)

  if (!startTime || !endTime || !stepMinutes) return options

  const current = startTime
  const endMinutes = endTime.hours * 60 + endTime.minutes

  while (current.hours * 60 + current.minutes <= endMinutes) {
    const timeStr = formatTime(current)

    // 检查是否在允许的时间范围内
    if (isTimeInRange(timeStr)) {
      options.push(timeStr)
    }

    // 增加步长
    current.minutes += stepMinutes.minutes
    current.hours += stepMinutes.hours

    if (current.minutes >= 60) {
      current.hours += Math.floor(current.minutes / 60)
      current.minutes = current.minutes % 60
    }
  }

  // 如果包含结束时间且结束时间不在列表中
  if (props.includeEndTime && !options.includes(props.end)) {
    if (isTimeInRange(props.end)) {
      options.push(props.end)
    }
  }

  return options
})

// 解析时间字符串为对象
function parseTimeNumberObj(timeStr: string) {
  const match = timeStr.match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return null
  return {
    hours: parseInt(match[1], 10),
    minutes: parseInt(match[2], 10),
  }
}
function parseTimeStrObj(timeStr: string = '') {
  const match = timeStr.match(/^(\d{1,2}):(\d{1,2})$/)
  if (!match) return null
  return {
    hours: match[1],
    minutes: match[2],
  }
}

// 格式化时间对象为字符串
function formatTime(time: { hours: number | string; minutes: number | string } | null) {
  if (!time) {
    return ''
  }
  const hours = time.hours.toString().padStart(2, '0')
  const minutes = time.minutes.toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

// 检查时间是否在允许范围内
function isTimeInRange(timeStr: string) {
  if (!props.minTime && !props.maxTime) return true

  const time = parseTimeNumberObj(timeStr)
  if (!time) return false

  const timeMinutes = time.hours * 60 + time.minutes

  if (props.minTime) {
    const minTime = parseTimeNumberObj(props.minTime)
    if (minTime && timeMinutes < minTime.hours * 60 + minTime.minutes) {
      return false
    }
  }

  if (props.maxTime) {
    const maxTime = parseTimeNumberObj(props.maxTime)
    if (maxTime && timeMinutes > maxTime.hours * 60 + maxTime.minutes) {
      return false
    }
  }

  return true
}

// 选择小时部分
const selectHourPart = () => {
  selectedPart.value = 'hour'
  hourRef.value?.focus()
}

// 选择分钟部分
const selectMinutePart = () => {
  selectedPart.value = 'minute'
  minuteRef.value?.focus()
}

// 处理容器点击
const handleContainerClick = () => {
  if (props.disabled) return

  // 显示下拉框
  dropdownVisible.value = true
  focused.value = true

  // 如果没有选中任何部分，默认选择小时
  if (!selectedPart.value) {
    selectHourPart()
  }
}

// 处理小时输入
const handleHourInput = (event: Event) => {
  event.preventDefault()
  const target = event.target as HTMLDivElement
  const inputData = (event as InputEvent).data || ''

  // 只处理数字输入
  if (!/^\d$/.test(inputData)) {
    // 恢复原来的显示值
    target.textContent = hourDisplay.value
    return
  }

  // 累积输入
  hourInputBuffer += inputData

  // 如果输入了两位数字，截取最后两位
  if (hourInputBuffer.length > 2) {
    hourInputBuffer = hourInputBuffer.slice(-2)
  }

  // 验证并限制最大值为23
  let numValue = parseInt(hourInputBuffer)
  if (numValue > 23) {
    // 如果超过23，只保留最后输入的数字
    hourInputBuffer = inputData
    numValue = parseInt(inputData)
  }

  // 更新显示和模型值
  const formattedValue = hourInputBuffer.padStart(2, '0')
  target.textContent = formattedValue
  updateTimeValue('hour', formattedValue)

  // 如果输入了两位数字，自动切换到分钟
  if (hourInputBuffer.length === 2) {
    nextTick(() => {
      selectMinutePart()
    })
  }
}

// 处理分钟输入
const handleMinuteInput = (event: Event) => {
  event.preventDefault()
  const target = event.target as HTMLDivElement
  const inputData = (event as InputEvent).data || ''

  // 只处理数字输入
  if (!/^\d$/.test(inputData)) {
    // 恢复原来的显示值
    target.textContent = minuteDisplay.value
    return
  }

  // 累积输入
  minuteInputBuffer += inputData

  // 如果输入了两位数字，截取最后两位
  if (minuteInputBuffer.length > 2) {
    minuteInputBuffer = minuteInputBuffer.slice(-2)
  }

  // 验证并限制最大值为59
  let numValue = parseInt(minuteInputBuffer)
  if (numValue > 59) {
    // 如果超过59，只保留最后输入的数字
    minuteInputBuffer = inputData
    numValue = parseInt(inputData)
  }

  // 更新显示和模型值
  const formattedValue = minuteInputBuffer.padStart(2, '0')
  target.textContent = formattedValue
  updateTimeValue('minute', formattedValue)

  // 如果输入了两位数字，完成输入并关闭下拉框
  if (minuteInputBuffer.length === 2) {
    nextTick(() => {
      dropdownVisible.value = false
      minuteRef.value?.blur()
    })
  }
}

// 更新时间值
const updateTimeValue = (part: 'hour' | 'minute', value: string) => {
  const currentValue = modelValue.value || '00:00'
  const [currentHour, currentMinute] = currentValue.split(':')

  let newValue: string
  if (part === 'hour') {
    newValue = `${value}:${currentMinute || '00'}`
  } else {
    newValue = `${currentHour || '00'}:${value}`
  }
  modelValue.value = newValue
  emit('change', newValue)

  if (timeSelectRef.value) {
    const optionDomList: HTMLDivElement[] = Array.from(
      timeSelectRef.value.querySelectorAll('.time-select__option'),
    )
    const timeStrObj = parseTimeStrObj(newValue)
    const optionDom = optionDomList.find((item) => {
      const value = item.getAttribute('data-value')
      if (value) {
        if (timeStrObj?.hours && value.split(':')[0] === timeStrObj.hours.padStart(2, '0')) {
          return true
        }
      }
      return false
    })
    if (scrollbarRef.value && optionDom) {
      scrollbarRef.value.scrollTop(optionDom.offsetTop)
    }
  }
}

// 小时焦点事件
const handleHourFocus = () => {
  selectedPart.value = 'hour'
  focused.value = true
  // 重置输入缓冲区
  hourInputBuffer = ''
  // 保持下拉框显示状态，不自动隐藏
}

const handleHourBlur = () => {
  // 延迟处理失焦，允许其他部分获得焦点或下拉框点击
  selectedPart.value = null
  focused.value = false
  autoFillTime()
}

const autoFillTime = () => {
  console.log('autoFillTime', modelValue.value)
  modelValue.value = formatTime(parseTimeStrObj(modelValue.value || ''))
  console.log(
    'autoFillTime',
    formatTime(parseTimeStrObj(modelValue.value || '')),
    parseTimeStrObj(modelValue.value || ''),
  )
}

// 分钟焦点事件
const handleMinuteFocus = () => {
  selectedPart.value = 'minute'
  focused.value = true
  // 重置输入缓冲区
  minuteInputBuffer = ''
  // 保持下拉框显示状态，不自动隐藏
}

const handleMinuteBlur = () => {
  // 延迟处理失焦，允许其他部分获得焦点或下拉框点击
  selectedPart.value = null
  focused.value = false
  autoFillTime()
}

// 小时键盘事件
const handleHourKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Tab') {
    event.preventDefault()
    selectMinutePart()
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    selectMinutePart()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    dropdownVisible.value = !dropdownVisible.value
  }
  // 数字输入交由 handleHourInput 处理
}

// 分钟键盘事件
const handleMinuteKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Tab') {
    event.preventDefault()
    selectHourPart()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    selectHourPart()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    dropdownVisible.value = !dropdownVisible.value
  }
  // 数字输入交由 handleMinuteInput 处理
}

const handleClear = () => {
  modelValue.value = '00:00'
  emit('change', '')
  emit('clear')

  // 清除时隐藏下拉框
  dropdownVisible.value = false

  // 延迟聚焦，确保清除操作完成后再聚焦
  nextTick(() => {
    inputRef.value?.focus()
    // 聚焦后显示下拉框
    setTimeout(() => {
      if (focused.value) {
        dropdownVisible.value = true
      }
    }, 50)
  })
}

const handleOptionClick = (option: string) => {
  modelValue.value = option
  emit('change', option)
  dropdownVisible.value = false

  // 设置标志，表示刚刚选择了选项
  justSelected.value = true

  // 重置选择状态
  selectedPart.value = null

  nextTick(() => {
    inputRef.value?.focus()
  })
}

// 暴露的方法
const focus = () => {
  // 默认聚焦到小时部分
  selectHourPart()
}

const blur = () => {
  hourRef.value?.blur()
  minuteRef.value?.blur()
  selectedPart.value = null
}

let focusinTime = 0
let focusinTimer: null | number | any = null
const handleFocusin = () => {
  focusinTime++
  dropdownVisible.value = true
}
const handleFocusout = () => {
  if (focusinTimer) {
    clearTimeout(focusinTimer)
  }
  const now = focusinTime + 1
  focusinTime = now
  focusinTimer = setTimeout(() => {
    if (now === focusinTime) {
      dropdownVisible.value = false
    }
  }, 100)
}
defineExpose<TimeSelectExpose>({
  focus,
  blur,
})
</script>

<template>
  <div
    class="time-select"
    :class="{ 'time-select--disabled': props.disabled, 'time-select--border': props.border }"
  >
    <div
      ref="inputWrapperRef"
      class="time-select__input-wrapper"
      @focusin="handleFocusin"
      @focusout="handleFocusout"
    >
      <!-- 前缀图标 -->
      <div v-if="props.prefixIcon" class="time-select__prefix">
        <svg class="time-select__icon" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"
          />
        </svg>
      </div>

      <!-- 可编辑时间显示 -->
      <div
        class="time-select__input time-select__editable-container"
        :class="{
          'time-select__input--small': props.size === 'small',
          'time-select__input--large': props.size === 'large',
          'time-select__input--disabled': props.disabled,
          'time-select__input--readonly': !props.editable,
        }"
        @click="handleContainerClick"
      >
        <div
          ref="hourRef"
          class="time-select__time-part time-select__hour"
          :class="{ 'time-select__time-part--selected': selectedPart === 'hour' }"
          :contenteditable="props.editable && !props.disabled"
          @input="handleHourInput"
          @focus="handleHourFocus"
          @blur="handleHourBlur"
          @keydown="handleHourKeyDown"
          @click.stop="selectHourPart"
        >
          {{ hourDisplay }}
        </div>
        <span class="time-select__separator">:</span>
        <div
          ref="minuteRef"
          class="time-select__time-part time-select__minute"
          :class="{ 'time-select__time-part--selected': selectedPart === 'minute' }"
          :contenteditable="props.editable && !props.disabled"
          @input="handleMinuteInput"
          @focus="handleMinuteFocus"
          @blur="handleMinuteBlur"
          @keydown="handleMinuteKeyDown"
          @click.stop="selectMinutePart"
        >
          {{ minuteDisplay }}
        </div>
      </div>

      <!-- 清除按钮 -->
      <div
        v-if="showClearButton"
        class="time-select__clear"
        @mousedown.prevent="handleClear"
        @click.prevent="handleClear"
      >
        <svg class="time-select__icon" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z"
          />
        </svg>
      </div>
    </div>

    <!-- 下拉选项 -->
    <Teleport to="body" :disabled="!props.teleport">
      <transition name="time-select-dropdown">
        <div
          v-if="dropdownVisible && !props.disabled"
          class="time-select__dropdown"
          :class="{ 'time-select__dropdown--teleport': props.teleport }"
          :style="props.teleport ? dropdownStyle : undefined"
          ref="timeSelectRef"
        >
          <Scrollbar
            ref="scrollbarRef"
            :size="props.size === 'small' ? 'small' : 'default'"
            class="time-select__options"
          >
            <div
              v-for="option in timeOptions"
              :key="option"
              class="time-select__option"
              :class="{
                'time-select__option--selected': option === formatTime(parseTimeStrObj(modelValue)),
              }"
              :data-value="option"
              @click="handleOptionClick(option)"
            >
              {{ option }}
            </div>
          </Scrollbar>
        </div>
      </transition>
    </Teleport>
  </div>
</template>
