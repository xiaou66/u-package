import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'setting 组件',
      path: '/setting',
      component: () => import('@/views/SettingDemo.vue'),
      meta: {
        title: 'setting 组件',
        icon: 'i-u-left',
        menu: true
      },
      children: [
        {
          name: 'setting-group',
          path: 'setting-group',
          component: () => import('@/views/SettingDemo.vue'),
          meta: {
            title: 'setting-group',
            icon: 'i-u-left',
            menu: true
          }
        }
      ]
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
    },
    {
      path: '/context-menu',
      name: 'context-menu',
      component: () => import('../views/ContextMenuDemo.vue'),
      meta: {
        title: '右键菜单',
        icon: 'i-u-left',
        menu: true
      }
    }
  ]
})

export default router
