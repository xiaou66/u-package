<script setup lang="ts">
import { getClassPrefix } from '@xiaou66/u-web-ui'
</script>

<template>
  <t-layout class="h-screen min-h-0">
    <t-aside width="auto">
      <slot name="left"></slot>
    </t-aside>
    <t-layout class="min-h-0"
              :class="[getClassPrefix('main-content')]">
      <t-content class="xl:p-4 ut:p-2 p-1 h-full overflow-hidden">
        <slot name="default"></slot>
      </t-content>
    </t-layout>
  </t-layout>
</template>

<style scoped lang="less">

</style>
