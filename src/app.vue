<script setup lang="ts">
import {onMounted} from 'vue'
import { UtoolsLayout } from '@xiaou66/u-web-ui'
import { settingRouters, routes } from './router'
onMounted(() => {
  // document.documentElement.setAttribute("theme-mode", "dark");
})

function handleLoadRouter() {
  console.log('handleLoadRouter', settingRouters)
  return routes;
}
</script>

<template>
  <UtoolsLayout :load-router="handleLoadRouter"></UtoolsLayout>
</template>

<style>
</style>
