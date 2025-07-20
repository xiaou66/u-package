<script setup lang="ts">
defineProps<{
  title?: string;
}>()
</script>

<template>
  <div class="setting-item-group">
    <div class="header">
      <div class="title">
        {{ title }}
      </div>
      <div v-if="$slots.desc">
        <slot name="desc" />
      </div>
    </div>
    <div>
      <slot />
    </div>
  </div>
</template>

<style scoped lang="less">
.setting-item-group {
  > div:last-child {
    border-radius: 6px;
    overflow: hidden;
    transition: all 260ms linear;
    &:hover {
      box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px;
    }
  }
  .header, .title {
    --at-apply: mb-2;
  }
  .title {
    --at-apply: text-xl pl-2;
    font-weight: 600;
    border-left: 2px solid rgb(var(--u-blue-7));
  }
}
</style>
