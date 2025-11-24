<script setup lang="ts">
import { getClassPrefix } from '@utils'
</script>

<template>
  <el-container class="h-screen min-h-0">
    <el-aside width="auto">
      <slot name="left"></slot>
    </el-aside>
    <el-main class="h-full overflow-hidden"
             :class="[getClassPrefix('utools', 'main-content-area')]">
      <slot name="default"></slot>
    </el-main>
  </el-container>
</template>

<style scoped lang="less">

</style>
