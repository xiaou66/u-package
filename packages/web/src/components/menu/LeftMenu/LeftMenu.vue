<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  LeftMenuEvents,
  type LeftMenuInstance,
  type LeftMenuProps,
  type MenuRouterItem
} from './interface'
import {useEventListener} from "@vueuse/core";

const props = withDefaults(defineProps<LeftMenuProps>(), {
  hideOperations: false,
  refreshEventListener: false,
  size: 'default'
});

const collapsed = defineModel<boolean>('collapsed', {
  default: false,
})

function changeCollapsed() {
  collapsed.value = !collapsed.value
}

const router = useRouter()
const route = useRoute();
const menuRouterList = ref<MenuRouterItem[]>([])

// 方法
function autoLoadRouter() {
  menuRouterList.value = router.getRoutes().filter(item => item.meta)
    .filter((item) => item.path.split("/").length <= 2)
    .filter((item) => item.meta.menu) as MenuRouterItem[];
}

function loadRouter() {
  if (props.loadRouter) {
    menuRouterList.value = props.loadRouter();
  } else {
    autoLoadRouter();
  }
}

onMounted(() => {
  loadRouter();
})

function go(item: MenuRouterItem) {
  if (item.meta.onClick) {
    item.meta.onClick(item);
  } else {
    router.push({ name: item.name });
  }
}

// 获取有效的子菜单项（过滤出带有 meta.menu 的子路由）
function getValidChildren(menuItem: MenuRouterItem): MenuRouterItem[] {
  if (!menuItem.children) return [];
  return menuItem.children.filter(child => child.meta?.menu) as MenuRouterItem[];
}

if (props.refreshEventListener) {
  useEventListener(document, LeftMenuEvents.Refresh, loadRouter);
}


defineExpose<LeftMenuInstance>({
  changeCollapsed,
  refreshRouter: loadRouter
});
</script>

<template>
  <div class="left-menu horizontal-collapse-transition"
       :class="{
        'collapsed-width': collapsed,
        'collapsed-width-small': collapsed && size === 'small'
       }"
       style="transition: width 300ms linear">
    <!-- Logo 插槽 -->
    <template v-if="$slots.logo">
      <div class="u-web-left-menu-logo"
           :class="{'u-web-left-menu-logo-small': size === 'small'}">
        <slot name="logo"></slot>
      </div>
    </template>
    <el-menu
      :default-active="String(route.name)"
      :collapse="collapsed"
      :popper-class="size === 'small' ? 'u-web-left-menu u-web-left-menu-small' : 'u-web-left-menu'"
      :class="[
      'u-web-left-menu',
      { 'u-web-left-menu-small': size === 'small' }
    ]">
      <!-- 渲染菜单项 -->
      <template v-for="(menuItem) in menuRouterList" :key="String(menuItem.name)">
        <!-- 有子菜单的情况 -->
        <el-sub-menu
          v-if="getValidChildren(menuItem).length > 0"
          :index="String(menuItem.name)">
          <template #title>
            <el-icon :class="menuItem.meta.icon"></el-icon>
            <span>{{ menuItem.meta.title }}</span>
          </template>

          <!-- 渲染子菜单项 -->
          <el-menu-item
            v-for="childItem in getValidChildren(menuItem)"
            :key="String(childItem.name)"
            :index="String(childItem.name)"
            @click="go(childItem)">
            <el-icon :class="childItem.meta.icon"></el-icon>
            <span>{{ childItem.meta.title }}</span>
          </el-menu-item>
        </el-sub-menu>

        <!-- 没有子菜单的普通菜单项 -->
        <el-menu-item
          v-else
          :index="String(menuItem.name)"
          :id="menuItem.meta?.id || ''"
          @click="go(menuItem)">
          <el-icon class="icon" :class="menuItem.meta.icon"></el-icon>
          <span class="title">{{ menuItem.meta.title }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>
