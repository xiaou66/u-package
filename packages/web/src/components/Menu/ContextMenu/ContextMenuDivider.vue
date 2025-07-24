<script setup lang="ts">
import { getClassPrefix } from '@utils'
// 这是一个纯展示组件，不需要任何逻辑
</script>
<template>
  <div :class="getClassPrefix('context-menu-divider')"></div>
</template>
