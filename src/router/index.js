import Vue from 'vue'
import VueRouter from 'vue-router'
import baziView from '../views/baziView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: baziView
  },
  {
    path: '/test',
    name: 'test',
    component: () => import('@/views/test')
  },
  {
    path: '/test1',
    name: 'test1',
    component: () => import('@/views/test/dayun.vue')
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
