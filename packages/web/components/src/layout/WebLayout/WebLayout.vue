<script setup lang="ts">
import WebBaseLayout from './WebBaseLayout.vue'
import { LeftMenu } from '../../Menu/src'
import type { WebLayoutSlot } from "./WebLayout";

// 定义插槽类型，提供智能提示
defineSlots<WebLayoutSlot>()

</script>

<template>
  <WebBaseLayout>
    <template #header>
      <t-head-menu value="item1" height="60px">
        <template v-if="$slots.logo" #logo>
          <slot name="logo"></slot>
        </template>
        <template v-if="$slots.operations" #operations>
          <slot name="operations"></slot>
        </template>
      </t-head-menu>
    </template>
    <template #left>
      <slot name="left">
        <LeftMenu />
      </slot>
    </template>
    <slot name="default">
      <div class="u-main-content-inner">
        <router-view />
      </div>
    </slot>
  </WebBaseLayout>
</template>

<style scoped lang="less">
.u-main-content-inner {
  --at-apply: h-full rounded-lg;
  background-color: var(--u-bg-color);
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px;
}
</style>
