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
  router.push({ name: item.name });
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
  <el-menu
    :default-active="String(route.name)"
    :collapse="collapsed"
    :collapse-transition="false"
    :class="[
      'u-web-left-menu',
      { 'u-web-left-menu-small': size === 'small' }
    ]">

    <!-- Logo 插槽 -->
    <template v-if="$slots.logo">
      <div class="u-web-left-menu-logo">
        <slot name="logo"></slot>
      </div>
    </template>

    <!-- 操作按钮 -->
    <div v-if="!hideOperations" class="u-web-left-menu-operations">
<!--      <el-button-->
<!--        type="text"-->
<!--        :icon="collapsed ? Expand : Fold"-->
<!--        @click="changeCollapsed">-->
<!--      </el-button>-->
    </div>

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
        @click="go(menuItem)">
        <el-icon :class="menuItem.meta.icon"></el-icon>
        <span>{{ menuItem.meta.title }}</span>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<style scoped>
.u-web-left-menu {
  border-right: none;
}

.u-web-left-menu:not(.el-menu--collapse) {
  width: 180px;
}

.u-web-left-menu-small:not(.el-menu--collapse) {
  width: 200px;
}

.u-web-left-menu-logo {
  padding: 16px;
  text-align: center;
  border-bottom: 1px solid var(--el-border-color-light);
}

.u-web-left-menu-operations {
  padding: 8px 16px;
  border-bottom: 1px solid var(--el-border-color-light);
  display: flex;
  justify-content: flex-end;
}

.u-web-left-menu .el-menu-item,
.u-web-left-menu .el-sub-menu__title {
  height: 48px;
  line-height: 48px;
}

.u-web-left-menu-small .el-menu-item,
.u-web-left-menu-small .el-sub-menu__title {
  height: 40px;
  line-height: 40px;
}

.u-web-left-menu .el-icon {
  margin-right: 8px;
}

.u-web-left-menu.el-menu--collapse .el-icon {
  margin-right: 0;
}
</style>
