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
      icon: 'setting',
      menu: true
    }
  }
];

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
