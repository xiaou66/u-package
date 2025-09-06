<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import type { TimeSelectProps, TimeSelectEmits, TimeSelectExpose } from './interface'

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
  start: '09:00',
  end: '18:00',
  step: '00:30',
  format: 'HH:mm',
})

// 定义 emits
const emit = defineEmits<TimeSelectEmits>()

// 响应式数据
const inputRef = ref<HTMLInputElement>()
const dropdownVisible = ref(false)
const inputValue = ref('')
const focused = ref(false)
const justSelected = ref(false) // 标记是否刚刚选择了选项

// 计算属性
const displayValue = computed({
  get() {
    return props.modelValue ?? inputValue.value
  },
  set(value: string) {
    inputValue.value = value
    emit('update:modelValue', value)
  }
})

const showClearButton = computed(() => {
  return props.clearable && !props.disabled && displayValue.value && (focused.value || dropdownVisible.value)
})

// 生成时间选项列表
const timeOptions = computed(() => {
  const options: string[] = []
  const startTime = parseTime(props.start)
  const endTime = parseTime(props.end)
  const stepMinutes = parseTime(props.step)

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

// 筛选后的时间选项（根据输入值筛选）
const filteredTimeOptions = computed(() => {
  // 使用 displayValue 来获取当前的输入值
  const currentInput = displayValue.value || ''
  console.log('filteredTimeOptions computed, currentInput:', currentInput)

  // 如果没有输入值，返回所有选项
  if (!currentInput.trim()) {
    console.log('No input, returning all options:', timeOptions.value.length)
    return timeOptions.value
  }

  // 根据输入值筛选选项
  const filtered = timeOptions.value.filter(option =>
    option.toLowerCase().includes(currentInput.toLowerCase())
  )
  console.log('Filtered options:', filtered)
  return filtered
})

// 解析时间字符串为对象
function parseTime(timeStr: string) {
  const match = timeStr.match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return null

  return {
    hours: parseInt(match[1], 10),
    minutes: parseInt(match[2], 10)
  }
}

// 格式化时间对象为字符串
function formatTime(time: { hours: number; minutes: number }) {
  const hours = time.hours.toString().padStart(2, '0')
  const minutes = time.minutes.toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

// 检查时间是否在允许范围内
function isTimeInRange(timeStr: string) {
  if (!props.minTime && !props.maxTime) return true

  const time = parseTime(timeStr)
  if (!time) return false

  const timeMinutes = time.hours * 60 + time.minutes

  if (props.minTime) {
    const minTime = parseTime(props.minTime)
    if (minTime && timeMinutes < minTime.hours * 60 + minTime.minutes) {
      return false
    }
  }

  if (props.maxTime) {
    const maxTime = parseTime(props.maxTime)
    if (maxTime && timeMinutes > maxTime.hours * 60 + maxTime.minutes) {
      return false
    }
  }

  return true
}

// 事件处理
const handleFocus = (event: FocusEvent) => {
  if (props.disabled) return

  focused.value = true

  // 如果刚刚选择了选项，不要立即显示下拉框
  if (!justSelected.value) {
    dropdownVisible.value = true
  } else {
    // 重置标志
    justSelected.value = false
  }

  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  focused.value = false

  // 延迟隐藏下拉框，以便处理选项点击
  setTimeout(() => {
    // 只有在没有重新获得焦点的情况下才隐藏下拉框
    if (!focused.value) {
      dropdownVisible.value = false
    }
  }, 150)

  emit('blur', event)
}

// 格式化时间输入（自动添加冒号）
const formatTimeInput = (value: string): string => {
  // 移除所有非数字字符
  const numbers = value.replace(/\D/g, '')

  if (numbers.length === 0) return ''
  if (numbers.length <= 2) return numbers
  if (numbers.length <= 4) {
    // 自动添加冒号：12 -> 12:, 1234 -> 12:34
    return numbers.slice(0, 2) + ':' + numbers.slice(2)
  }

  // 限制最多4位数字
  return numbers.slice(0, 2) + ':' + numbers.slice(2, 4)
}

const handleInput = (event: Event) => {
  if (!props.editable) return

  const target = event.target as HTMLInputElement
  const rawValue = target.value

  // 格式化输入值
  const formattedValue = formatTimeInput(rawValue)

  console.log('handleInput called with raw value:', rawValue, 'formatted:', formattedValue)

  // 更新内部状态
  inputValue.value = formattedValue
  // 触发 modelValue 更新
  emit('update:modelValue', formattedValue)

  // 如果格式化后的值与原值不同，需要在下一个 tick 更新输入框
  if (formattedValue !== rawValue) {
    nextTick(() => {
      if (target.value !== formattedValue) {
        target.value = formattedValue
        // 设置光标位置到末尾
        target.setSelectionRange(formattedValue.length, formattedValue.length)
      }
    })
  }

  console.log('Current inputValue after update:', inputValue.value)
}

const handleClear = () => {
  displayValue.value = ''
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
  displayValue.value = option
  emit('change', option)
  dropdownVisible.value = false

  // 设置标志，表示刚刚选择了选项
  justSelected.value = true

  nextTick(() => {
    inputRef.value?.focus()
  })
}

// 监听 modelValue 变化
watch(() => props.modelValue, (newValue) => {
  if (newValue !== inputValue.value) {
    inputValue.value = newValue || ''
  }
}, { immediate: true })

// 暴露的方法
const focus = () => {
  inputRef.value?.focus()
}

const blur = () => {
  inputRef.value?.blur()
}

defineExpose<TimeSelectExpose>({
  focus,
  blur,
})
</script>

<template>
  <div class="time-select" :class="{ 'time-select--disabled': disabled }">
    <div class="time-select__input-wrapper">
      <!-- 前缀图标 -->
      <div v-if="prefixIcon" class="time-select__prefix">
        <svg class="time-select__icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
        </svg>
      </div>

      <!-- 输入框 -->
      <input
        ref="inputRef"
        v-model="displayValue"
        type="text"
        class="time-select__input"
        :class="{
          'time-select__input--small': size === 'small',
          'time-select__input--large': size === 'large',
          'time-select__input--disabled': disabled,
          'time-select__input--readonly': !editable,
        }"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="!editable"
        :name="name"
        @focus="handleFocus"
        @blur="handleBlur"
        @input="handleInput"
      />

      <!-- 清除按钮 -->
      <div
        v-if="showClearButton"
        class="time-select__clear"
        @mousedown.prevent="handleClear"
        @click.prevent="handleClear"
      >
        <svg class="time-select__icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z"/>
        </svg>
      </div>
    </div>

    <!-- 下拉选项 -->
    <transition name="time-select-dropdown">
      <div
        v-if="dropdownVisible && !disabled"
        class="time-select__dropdown"
        :class="{
          'time-select__dropdown--dark': effect === 'dark',
        }"
      >
        <div class="time-select__options">
          <div
            v-for="option in filteredTimeOptions"
            :key="option"
            class="time-select__option"
            :class="{
              'time-select__option--selected': option === displayValue,
            }"
            @click="handleOptionClick(option)"
          >
            {{ option }}
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
