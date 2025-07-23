<script setup lang="ts">
import UtoolsBaseLayout from './UtoolsBaseLayout.vue'
import { getClassPrefix, LeftMenu } from '@xiaou66/u-web-ui'
withDefaults(
  defineProps<{
    title?: string
    avatar?: string
  }>(),
  {
    title: 'utools demo',
    avatar: 'https://www.u-tools.cn/assets/favicon.png',
  },
)
</script>

<template>
  <UtoolsBaseLayout>
    <template #left>
      <LeftMenu hideOperations>
        <template #logo>
          <t-avatar :image="avatar"></t-avatar>
        </template>
      </LeftMenu>
    </template>
    <template #default>
      <div :class="getClassPrefix('content-wrapper')">
        <div>
          <div></div>
        </div>
        <div id="content">
          <router-view />
        </div>
        <div>© {{ new Date().getFullYear() }} [xiaou]。保留所有权利</div>
      </div>
    </template>
  </UtoolsBaseLayout>
</template>

<style lang="less">
/* 覆盖 TDesign 菜单折叠状态下的 logo 左边距 */
.t-is-collapsed {
  .t-menu__logo > * {
    margin-left: 0 !important;
  }
  .t-menu__logo:not(:empty) {
    --at-apply: justify-center;
    border-bottom: none;
  }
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
.u-utools-content-wrapper {
  width: 100%;
  min-height: 100vh;
  overflow-y: auto;
  padding: 10px 4px;
  display: grid;
  grid-template-rows: 15px 1fr 8px;
}
</style>
`
