<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { type RouteRecord, useRoute, useRouter } from 'vue-router'
import type { MenuItem } from "../Menu";
import type {LeftMenuInstance} from "./LeftMenu";

withDefaults(defineProps<{
  hideOperations?: boolean;
}>(), {
  hideOperations: false
});

const collapsed = defineModel<boolean>('collapsed', {
  default: false,
})

function changeCollapsed() {
  collapsed.value = !collapsed.value
}

const router = useRouter()
const route = useRoute();
type MenuRouterItem = (RouteRecord & { meta?: MenuItem });
const menuRouterList = ref<MenuRouterItem[]>([])
onMounted(() => {
  menuRouterList.value = router.getRoutes().filter(item => item.meta)
    .filter((item) => item.meta.menu) as MenuRouterItem[];
})

function go(item: RouteRecord) {
  router.push(item.path)
}

defineExpose<LeftMenuInstance>({
  changeCollapsed
});
</script>

<template>
  <t-menu :value="route.name"
          v-model:collapsed="collapsed"
          :width="['180px', '52px']">
    <template v-if="!hideOperations"
              #operations>
      <t-button variant="text" shape="square"
                @click="changeCollapsed">
        <template #icon><t-icon name="view-list" /></template>
      </t-button>
    </template>
    <template v-if="$slots.logo" #logo>
      <slot name="logo"></slot>
    </template>
    <t-menu-item v-for="(menuItem) in menuRouterList"
                 :key="menuItem.name"
                 :value="menuItem.name" @click=go(menuItem)>
      <template #icon>
        <t-icon :class="menuItem.meta.icon"></t-icon>
      </template>
      {{menuItem.meta.title}}
    </t-menu-item>
  </t-menu>
</template>
