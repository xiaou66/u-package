import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from "vue-router";

// 路由列表
export const routes: Readonly<RouteRecordRaw[]> = [
  {
    name: 'setting 组件',
    path: '/setting',
    component: () => import('@/views/SettingDemo.vue'),
    meta: {
      title: 'setting 组件',
      icon: 'i-u-left',
      menu: true
    }
  },
  {
    name: 'PageHeader 组件',
    path: '/page-header',
    component: () => import('@/views/PageHeaderDemo.vue'),
    meta: {
      title: 'PageHeader 组件',
      icon: 'i-u-left',
      menu: true
    }
  },
  {
    name: 'SplitPanel 组件',
    path: '/split-panel',
    component: () => import('@/views/SplitPanelDemo.vue'),
    meta: {
      title: 'SplitPanel 组件',
      icon: 'i-u-left',
      menu: true
    }
  }
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
