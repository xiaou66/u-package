<script setup lang="ts">
import { onMounted } from 'vue'
import { UtoolsLayout, WebLayout } from '@xiaou66/u-web-ui'
import { routes } from './router'
onMounted(() => {
  // document.documentElement.setAttribute('class', 'dark')
  // document.documentElement.setAttribute('theme-mode', 'dark')
})

function handleLoadRouter() {
  return routes
}
</script>

<template>
  <!--  <WebLayout :load-router="handleLoadRouter"></WebLayout>-->
  <UtoolsLayout :load-router="handleLoadRouter" size="small"></UtoolsLayout>
</template>

<style lang="less">
body {
  overflow: hidden;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

.spin {
  animation: spin 1s linear infinite;
  will-change: transform;
}

</style>
