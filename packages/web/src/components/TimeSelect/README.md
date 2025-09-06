# TimeSelect 时间选择器

类似 Element Plus TimeSelect 的时间选择器组件，用于选择或输入时间。

## 基础用法

```vue
<template>
  <TimeSelect v-model="value" placeholder="选择时间" />
</template>

<script setup>
import { ref } from 'vue'
import { TimeSelect } from '@/components/TimeSelect'

const value = ref('')
</script>
```

## API

### Props

| 属性名 | 说明 | 类型 | 默认值 |
|--------|------|------|--------|
| model-value / v-model | 选中项绑定值 | string | — |
| disabled | 禁用状态 | boolean | false |
| editable | 文本框可输入 | boolean | true |
| clearable | 是否显示清除按钮 | boolean | true |
| include-end-time | 是否在选项中包含end | boolean | false |
| size | 输入框尺寸 | 'small' \| 'default' \| 'large' | 'default' |
| placeholder | 非范围选择时的占位内容 | string | '选择时间' |
| name | 原生属性 | string | — |
| effect | Tooltip 主题 | 'dark' \| 'light' | 'light' |
| prefix-icon | 自定义前缀图标 | string | 'clock' |
| clear-icon | 自定义清除图标 | string | 'circle-close' |
| start | 开始时间 | string | '09:00' |
| end | 结束时间 | string | '18:00' |
| step | 间隔时间 | string | '00:30' |
| min-time | 最早时间点，早于该时间的时间段将被禁用 | string | — |
| max-time | 最晚时间点，晚于该时间的时间段将被禁用 | string | — |
| format | 设置时间格式 | string | 'HH:mm' |

### Events

| 事件名 | 说明 | 类型 |
|--------|------|------|
| change | 用户确认选定的值时触发 | (value: string) => void |
| blur | 在组件 Input 失去焦点时触发 | (event: FocusEvent) => void |
| focus | 在组件 Input 获得焦点时触发 | (event: FocusEvent) => void |
| clear | 可清空的单选模式下用户点击清空按钮时触发 | () => void |

### Exposes

| 方法名 | 说明 | 类型 |
|--------|------|------|
| focus | 使 input 获取焦点 | () => void |
| blur | 使 input 失去焦点 | () => void |

## 示例

### 禁用状态

```vue
<TimeSelect v-model="value" disabled />
```

### 不可编辑

```vue
<TimeSelect v-model="value" :editable="false" />
```

### 自定义时间范围

```vue
<TimeSelect 
  v-model="value" 
  start="08:00" 
  end="22:00" 
  step="01:00" 
/>
```

### 限制时间范围

```vue
<TimeSelect 
  v-model="value" 
  min-time="10:00" 
  max-time="16:00" 
/>
```

### 不同尺寸

```vue
<TimeSelect v-model="value" size="small" />
<TimeSelect v-model="value" size="default" />
<TimeSelect v-model="value" size="large" />
```

### 深色主题

```vue
<TimeSelect v-model="value" effect="dark" />
```

## 特性

- ✅ 支持 v-model 双向绑定
- ✅ 支持键盘输入和下拉选择
- ✅ 支持自定义时间范围和间隔
- ✅ 支持时间范围限制
- ✅ 支持清除功能
- ✅ 支持禁用状态
- ✅ 支持不同尺寸
- ✅ 支持深色主题
- ✅ 支持焦点管理
- ✅ 响应式设计

## 开发说明

### 文件结构

```
TimeSelect/
├── TimeSelect.vue          # 主组件文件
├── interface.ts            # TypeScript 接口定义
├── index.ts               # 组件导出文件
├── README.md              # 使用文档
├── demo.vue               # 示例文件
├── test-component.vue     # 测试组件
└── styles/
    ├── index.less         # 样式文件
    └── index.ts           # 样式导出
```

### 组件架构

1. **Props 系统**: 完整支持 Element Plus TimeSelect 的所有属性
2. **事件系统**: 支持 change、focus、blur、clear 等事件
3. **样式系统**: 使用 Less 编写，支持主题定制
4. **类型系统**: 完整的 TypeScript 类型定义

### 时间处理逻辑

- 使用 `parseTime` 函数解析时间字符串
- 使用 `formatTime` 函数格式化时间对象
- 使用 `isTimeInRange` 函数检查时间范围
- 支持自定义时间间隔和范围限制

### 样式特点

- 遵循 Element Plus 设计规范
- 支持深色主题
- 响应式设计
- 平滑的动画过渡效果

## 注意事项

1. 时间格式必须为 `HH:mm` 格式（如：09:30）
2. step 属性支持小时和分钟的组合（如：01:30 表示1小时30分钟间隔）
3. min-time 和 max-time 会过滤掉不在范围内的选项
4. 组件会自动处理时间的验证和格式化
