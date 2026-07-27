import Vue from 'vue'
import Router from 'vue-router'

import Layout from '@/Layout'
import planReview from '@/views/planReview/index.vue'

Vue.use(Router)

export const baseRoutes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/login'),
    hidden: true,
    meta: {
      title: '登录'
    }
  },
  {
    path: '/planReview',
    name: 'planReview',
    component: planReview,
    meta: {
      title: '方案审核',
      requireAuth: false,
      noRequirewx: true,
    },
  },
  {
    path: '/404',
    component: () => import('@/views/error-page/404'),
    hidden: true
  }
]

export const asyncRoutes = [
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: '首页',
        component: () => import('@/views/dashboard/index'),
        meta: {
          role: ['edtior', 'admin'],
          title: '首页',
          icon: 'el-icon-s-grid',
          affix: true
        }
      }
    ]
  },
  {
    path: '/chart',
    component: Layout,
    redirect: '/charts/charts',
    children: [
      {
        path: 'charts',
        name: '图表',
        component: () => import('@/views/benchmark/index'),
        meta: {
          role: ['edtior', 'admin'],
          title: '图表',
          icon: 'el-icon-s-grid',
          affix: true
        }
      }
    ]
  },
  {
    path: '/user',
    component: Layout,
    redirect: '/user/detail',
    hidden: true,
    children: [
      {
        path: 'detail',
        name: 'detail',
        component: () => import('@/views/user/user'),
        meta: {
          role: ['edtior', 'admin'],
          title: 'User-Personal'
        }
      }
    ]
  },
  {
    path: '/attr',
    name: '/attr',
    component: Layout,
    redirect: '/attr/user',
    children: [
      {
        path: 'user',
        name: 'user',
        component: () => import('@/views/attr'),
        meta: {
          role: ['edtior', 'admin'],
          title: '对标1',
          icon: 'el-icon-s-flag'
        }
      }

    ]
  },
  {
    path: '/target-monitor',
    name: 'target-monitor',
    component: Layout,
    redirect: '/target-monitor/index',
    children: [
      {
        path: 'index',
        name: 'target-monitor-index',
        component: () => import('@/views/target-monitor'),
        meta: {
          role: ['edtior', 'admin'],
          title: '监视器',
          icon: 'el-icon-s-flag'
        }
      }

    ]
  },
  {
    path: '/random-number',
    name: 'random-number',
    component: Layout,
    redirect: '/random-number/index',
    children: [
      {
        path: 'index',
        name: 'random-number-index',
        component: () => import('@/views/random-number'),
        meta: {
          role: ['edtior', 'admin'],
          title: '随机数',
          icon: 'el-icon-s-opportunity'
        }
      }
    ]
  },
  // 404 must be at the end
  { path: '*', redirect: '/404', hidden: true }
]
export default new Router({
  scrollBehavior: () => ({y: 0}),
  routes: baseRoutes
})
