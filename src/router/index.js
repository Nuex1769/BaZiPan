import Vue from 'vue'
import VueRouter from 'vue-router'
import baziView from '../views/baziView'
import baziIndex from '../views/baziIndex'
import bzView from '../views/baziIndex/bzView'

Vue.use(VueRouter)

const routes = [
  {
    path: '/community/bazi/:id?/:profileId?',
    name: 'communityBazi',
    component: () => import('@/views/community/bzView.vue')
  },
  {
    path: '/community/image/:id?',
    name: 'communityImage',
    component: () => import('@/views/community/image.vue')
  },
  {
    path: '/community/video/:id?',
    name: 'communityVideo',
    component: () => import('@/views/community/video.vue')
  },
  {
    path: '/bazi/index',
    name: 'bazi',
    component: baziIndex
  },
  {
    path: '/bazi/bzView',
    name: 'bazi',
    component: bzView
  },
  {
    path: '/bazi/view',
    name: 'bazi',
    component: baziView
  },
  {
    path: '/bazi/edit',
    name: 'baziEdit',
    component: () => import('@/views/baziView/edit.vue')
  },
  {
    path: '/bazi/template',
    name: 'baziTemplate',
    component: () => import('@/views/baziTemplate/index.vue')
  },
  {
    path: '/test',
    name: 'test',
    component: () => import('@/views/test')
  },
  {
    path: '/test1',
    name: 'test1',
    component: () => import('@/views/test/jiben.vue')
  }
]

const router = new VueRouter({
  base: '/h5/',
  routes,
  mode: 'history',
  // 阻止跳转新页面滚动
  scrollBehavior() {
    return { x: 0, y: 0 }
  }
})

export default router
