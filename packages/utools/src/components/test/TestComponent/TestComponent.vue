<template>
  <div class="test-component">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <button v-if="showButton" @click="handleClick">
      {{ buttonText }}
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  /** 标题 */
  title: string
  /** 描述文本 */
  description?: string
  /** 是否显示按钮 */
  showButton?: boolean
  /** 按钮文本 */
  buttonText?: string
}

interface Emits {
  /** 点击事件 */
  click: [value: string]
  /** 更新事件 */
  update: [data: { id: number; name: string }]
}

const props = withDefaults(defineProps<Props>(), {
  description: '这是一个测试组件',
  showButton: true,
  buttonText: '点击我'
})

const emit = defineEmits<Emits>()

function handleClick() {
  emit('click', props.title)
  emit('update', { id: 1, name: props.title })
}
</script>

<style scoped>
.test-component {
  padding: 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #f9f9f9;
}

h3 {
  margin: 0 0 8px 0;
  color: #333;
}

p {
  margin: 0 0 12px 0;
  color: #666;
}

button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}
</style>
