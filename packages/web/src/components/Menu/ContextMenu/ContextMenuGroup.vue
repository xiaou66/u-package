<script setup lang="ts">
interface Props {
  title?: string;
}

defineProps<Props>();
</script>
<template>
  <div class="u-context-menu-group">
    <div v-if="title" class="u-context-menu-group__title">{{ title }}</div>
    <slot />
  </div>
</template>
