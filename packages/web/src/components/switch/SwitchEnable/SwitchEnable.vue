<script lang="tsx" setup>
import type { SwitchProps } from 'tdesign-vue-next'
import type { SwitchEnableProps, SwitchEnableEmits } from './SwitchEnable'

// 定义组件选项
defineOptions({
  name: 'SwitchEnable',
  inheritAttrs: false,
})

// 定义 props
defineProps<SwitchEnableProps>();

// 使用 defineModel 定义 v-model，明确指定类型为 boolean
const value = defineModel<boolean>('value', {
  default: false,
})

// 定义 emits，支持 change 事件
const emit = defineEmits<SwitchEnableEmits>()

// 处理 change 事件
const handleChange = (newValue: boolean, context: { e: Event }) => {
  emit('change', newValue, context)
}
const renderContent: SwitchProps['label'] = (h, data) => {
  return data.value
    ? <span class="i-u-check" style="width: 10px; height: 10px;" />
    : <span class="i-u-close" style="width: 10px; height: 10px;" />;
};
</script>

<template>
  <t-switch size="large"
            v-bind="$attrs"
            v-model:value="value"
            @change="handleChange"
            :label="renderContent">
  </t-switch>
</template>

<style scoped lang="less"></style>
