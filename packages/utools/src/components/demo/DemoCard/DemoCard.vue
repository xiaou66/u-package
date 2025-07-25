<template>
  <div class="demo-card" :class="{ 'demo-card--highlighted': highlighted }">
    <div class="demo-card__header">
      <h4>{{ title }}</h4>
      <span v-if="badge" class="demo-card__badge">{{ badge }}</span>
    </div>
    <div class="demo-card__content">
      <p>{{ content }}</p>
    </div>
    <div class="demo-card__footer" v-if="showFooter">
      <button @click="handleAction" class="demo-card__button">
        {{ actionText }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  /** 卡片标题 */
  title: string
  /** 卡片内容 */
  content: string
  /** 徽章文本 */
  badge?: string
  /** 是否高亮显示 */
  highlighted?: boolean
  /** 是否显示底部 */
  showFooter?: boolean
  /** 操作按钮文本 */
  actionText?: string
}

interface Emits {
  /** 操作按钮点击事件 */
  action: [cardTitle: string]
  /** 卡片点击事件 */
  cardClick: [event: MouseEvent]
}

const props = withDefaults(defineProps<Props>(), {
  highlighted: false,
  showFooter: true,
  actionText: '操作'
})

const emit = defineEmits<Emits>()

function handleAction() {
  emit('action', props.title)
}

function handleCardClick(event: MouseEvent) {
  emit('cardClick', event)
}
</script>

<style scoped>
.demo-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  background-color: #ffffff;
  transition: all 0.3s ease;
  cursor: pointer;
}

.demo-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.demo-card--highlighted {
  border-color: #007bff;
  background-color: #f8f9ff;
}

.demo-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.demo-card__header h4 {
  margin: 0;
  color: #333;
  font-size: 16px;
}

.demo-card__badge {
  background-color: #007bff;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
}

.demo-card__content {
  margin-bottom: 16px;
}

.demo-card__content p {
  margin: 0;
  color: #666;
  line-height: 1.5;
}

.demo-card__footer {
  display: flex;
  justify-content: flex-end;
}

.demo-card__button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.demo-card__button:hover {
  background-color: #0056b3;
}
</style>
