<script setup lang="ts">
export interface LeftMenuProps {
  title: string
}
withDefaults(defineProps<LeftMenuProps>(), {})
</script>

<template>
  <div>{{ title }}</div>
</template>

<style scoped></style>
