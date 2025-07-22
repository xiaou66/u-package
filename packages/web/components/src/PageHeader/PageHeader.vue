<script setup lang="ts">
import { computed } from 'vue'
import { getBuildCurrentClassPrefix } from '@utils'
import type { PageHeaderProps, PageHeaderSlots } from './PageHeader'

const props = withDefaults(defineProps<PageHeaderProps>(), {
  title: '',
  subtitle: '',
  size: 'default',
})

const buildClassPrefix = getBuildCurrentClassPrefix('page-header');

const pageHeaderClassList = computed(() => {
  const classList: string[] = [buildClassPrefix()];
  if (props.size !== 'default') {
    classList.push(buildClassPrefix(props.size));
  }
  return classList;
});

defineSlots<PageHeaderSlots>();
</script>

<template>
  <div :class="pageHeaderClassList">
    <div :class="buildClassPrefix('header')"
         class="flex items-center">
      <div class="i-u-left"></div>
      <div :class="buildClassPrefix('title')">
        <slot name="title">{{ title }}</slot>
      </div>
      <t-divider :class="buildClassPrefix('divider')"
                 layout="vertical"></t-divider>
      <div :class="buildClassPrefix('subtitle')">
        <slot name="subtitle">{{ subtitle }}</slot>
      </div>
    </div>
    <div v-if="$slots.extra"
         :class="buildClassPrefix('extra')">
      <slot name="extra"></slot>
    </div>
  </div>
</template>
