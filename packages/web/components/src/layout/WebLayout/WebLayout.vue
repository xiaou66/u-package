<script setup lang="ts">
import WebBaseLayout from './WebBaseLayout.vue'
import { LeftMenu } from '../../Menu'

// 定义插槽类型，提供智能提示
defineSlots<{
  /** Logo 插槽 - 用于显示网站 logo */
  logo?(): any
  /** 操作区插槽 - 用于显示头部操作按钮 */
  operations?(): any
  /** 左侧菜单插槽 - 用于自定义左侧菜单内容 */
  left?(): any
  /** 默认插槽 - 主要内容区域 */
  default?(): any
}>()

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
