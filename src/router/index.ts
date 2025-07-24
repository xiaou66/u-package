import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/split-panel'
    },
    {
      path: '/split-panel',
      name: 'split-panel',
      component: () => import('../views/SplitPanelDemo.vue')
    },
    {
      path: '/page-header',
      name: 'page-header',
      component: () => import('../views/PageHeaderDemo.vue')
    },
    {
      path: '/setting',
      name: 'setting',
      component: () => import('../views/SettingDemo.vue')
    },
    {
      path: '/context-menu',
      name: 'context-menu',
      component: () => import('../views/ContextMenuDemo.vue')
    }
  ]
})

export default router
