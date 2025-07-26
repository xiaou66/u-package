<script setup lang="ts">
import UtoolsBaseLayout from './UtoolsBaseLayout.vue'
import { LeftMenu, type LoadRouterType } from '@xiaou66/u-web-ui'
import type { LeftMenuInstance } from '@xiaou66/u-web-ui'
import { getUtoolsClassPrefix } from '@utils'
import { ref, useTemplateRef } from 'vue'
withDefaults(
  defineProps<{
    title?: string
    avatar?: string,
    loadRouter?: LoadRouterType,
    refreshEventListener?: boolean;
  }>(),
  {
    title: 'utools demo',
    avatar: 'https://www.u-tools.cn/assets/favicon.png',
  },
)
const leftMenuRef = useTemplateRef<LeftMenuInstance>('leftMenuRef');
const collapsed = ref(true);
</script>

<template>
  <UtoolsBaseLayout>
    <template #left>
      <div :class="getUtoolsClassPrefix('left-menu')">
        <div class="flex items-center justify-center"
             :class="getUtoolsClassPrefix('left-menu', 'collapse')"
             @click="leftMenuRef?.changeCollapsed()">
          <div class="text-lg font-bold"
               :class="collapsed ? 'i-u-expand-left' : 'i-u-expand-right'" />
        </div>
        <LeftMenu ref="leftMenuRef"
                  v-bind="{ loadRouter, refreshEventListener }"
                  v-model:collapsed="collapsed"
                  hideOperations>
          <template #logo>
            <t-avatar :image="avatar"></t-avatar>
            <div class="title">{{ title }}</div>
          </template>
        </LeftMenu>
      </div>
    </template>
    <template #default>
      <div :class="getUtoolsClassPrefix('content-wrapper')">
        <div class="flex justify-end align-center pr-2">
          <div class="flex justify-end align-center"
               style="font-size: 12px; line-height: 24px">进入操作引导</div>
        </div>
        <div class="content">
          <div class="content-inner">
            <router-view />
          </div>
        </div>
        <slot name="footer">
          <div class="flex items-center justify-center"
               style="font-size: 10px">© {{ new Date().getFullYear() }} [xiaou]。保留所有权利</div>
        </slot>
      </div>
    </template>
  </UtoolsBaseLayout>
</template>

<style lang="less">
/* 覆盖 TDesign 菜单折叠状态下的 logo 左边距 */
.t-is-collapsed {
  .t-menu__logo .title {
    display: none;
  }
  .t-menu__logo > * {
    margin-left: 0 !important;
  }
  .t-menu__logo:not(:empty) {
    --at-apply: justify-center;
    border-bottom: none;
  }
}
.t-menu__logo {
  padding: 0px 8px;
}

.t-default-menu__inner .t-menu {
  padding: 12px 6px;
}
.t-default-menu {
  background: var(--u-bg-color);
  .t-menu__item.t-is-active:not(.t-is-opened) {
    background: var(--u-bg-color-2);
  }
  .t-menu__item:hover:not(.t-is-active):not(.t-is-disabled) {
    background: var(--u-bg-color-2);
  }
}
.u-utools-left-menu {
  position: relative;
  width: 100%;
  height: 100%;
  .u-utools-left-menu-collapse {
    z-index: 888;
    width: 32px;
    height: 32px;
    border-radius: var(--u-radius-circle);
    background-color: var(--u-bg-color-2);
    position: absolute;
    right: -32px;
    padding: 4px;
    top: 8px;
    cursor: pointer;
    color: var(--u-text-color-3);
    transition: all 280ms linear;
    &:hover {
      box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px;
      color: var(--u-text-color-hover);
    }
  }
}
.u-utools-content-wrapper {
  --at-apply: w-full min-h-screen h-full overflow-hidden grid;
  box-sizing: border-box;
  grid-template-rows: 24px calc(100vh - 24px - 15px) 15px;
  .content {
    padding: 4px;
    .content-inner {
      --at-apply: h-full overflow-y-auto;
      border-radius: var(--u-radius-medium);
      background-color: var(--u-bg-color-2);
      box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px;
    }
  }
}
</style>
`
