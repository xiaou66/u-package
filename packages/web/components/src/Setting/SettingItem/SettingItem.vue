<script setup lang="ts">
import { computed, useAttrs } from 'vue'

withDefaults(defineProps<{
  title?: string;
  desc?: string;
  click?: boolean;
  vip?: boolean;
  minName?: boolean;
  background?: string;
}>(), {
  background: 'var(--u-bg-color-3)'
});

const attrs = useAttrs();
// 检测是否绑定了 click 事件
const hasClick = computed(() => {
  return 'onClick' in attrs || 'onClickCapture' in attrs
});
</script>
<template>
  <div class="setting-item"
       :class="{ 'cursor-pointer': hasClick }"
       v-on="{
          ...(hasClick && { click: $attrs.onClick || $attrs.onClickCapture })
        }">
    <div class="flex justify-between items-center">
      <div>
        <div class="title u-fx u-gap5 u-fac">
          <slot name="title">
            {{ title }}
          </slot>
        </div>
        <slot name="desc">
          <div class="tips">{{ desc }}</div>
        </slot>
      </div>
      <div>
        <slot name="default"></slot>
      </div>
    </div>
    <div>
      <slot name="extra"></slot>
    </div>
  </div>
</template>

<style scoped lang="less">
.setting-item {
  background: v-bind(background);
  padding: 15px 10px;
  transition: all 280ms linear;
  user-select: none;
  &:hover {
    background: var(--u-hover-bg-color);
  }
  .title {
    --at-apply: text-4 font-bold mb-1;
  }
  .tips {
    font-size: 12px;
    color: var(--u-text-tips-color);
  }
}
</style>
