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
    <template #header>
      <el-menu
        mode="horizontal"
        :default-active="'item1'"
        :ellipsis="false"
        class="w-full"
      >
        <template v-if="$slots.logo">
          <el-menu-item index="0" class="w-auto">
            <slot name="logo"></slot>
          </el-menu-item>
        </template>
        <div class="flex-grow"></div>
        <template v-if="$slots.operations">
          <slot name="operations"></slot>
        </template>
      </el-menu>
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

<style scoped lang="less">

</style>
