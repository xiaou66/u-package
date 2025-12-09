<script setup lang="ts">
import WebBaseLayout from './WebBaseLayout.vue'
import { LeftMenu } from '../../menu'
import type { WebLayoutSlot } from "./interface";
import { getClassPrefix } from "@utils";

// 定义插槽类型，提供智能提示
defineSlots<WebLayoutSlot>()

</script>

<template>
  <WebBaseLayout>
    <template v-if="$slots.header" #header>
      <slot name="header">
      </slot>
    </template>
    <template #left>
      <slot name="left">
        <LeftMenu />
      </slot>
    </template>
    <slot name="default">
      <div :class="[getClassPrefix('main-content-inner')]">
        <router-view />
      </div>
    </slot>
  </WebBaseLayout>
</template>
<style lang="less">
.u-web-left-menu {
  --el-menu-hover-bg-color: var(--u-color-fill-2)
}
</style>
