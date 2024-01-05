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
    meta: {
      title: "动态详情",
    },
    component: () => import('@/views/community/bzView.vue')
  },
  {
    path: '/community/image/:id?',
    name: 'communityImage',
    meta: {
      title: "动态详情",
    },
    component: () => import('@/views/community/image.vue')
  },
  {
    path: '/community/video/:id?',
    name: 'communityVideo',
    meta: {
      title: "动态详情",
    },
    component: () => import('@/views/community/video.vue')
  },
  {
    path: '/bazi/share/:profileId?',
    name: 'baziShare',
    meta: {
      title: "真灵排盘",
    },
    component: () => import('@/views/community/paipan.vue')
  },
  {
    path: '/bazi/index',
    name: 'bazi',
    meta: {
      title: "真灵排盘",
    },
    component: baziIndex
  },
  {
    path: '/bazi/bzView',
    name: 'bazi',
    meta: {
      title: "真灵排盘",
    },
    component: bzView
  },
  {
    path: '/bazi/view',
    name: 'bazi',
    meta: {
      title: "启运宝典",
    },
    component: baziView
  },
  {
    path: '/bazi/edit',
    name: 'baziEdit',
    meta: {
      title: "启运宝典",
    },
    component: () => import('@/views/baziView/edit.vue')
  },
  {
    path: '/bazi/template',
    name: 'baziTemplate',
    meta: {
      title: "启运宝典",
    },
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

router.afterEach((route) => {
  // 从路由的元信息中获取 title 属性
  if (route.meta.title) {
    document.title = route.meta.title;
  }
  // 如果是 iOS 设备，则使用如下 hack 的写法实现页面标题的更新
  // if (navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)) {
  //   const hackIframe = document.createElement('iframe')
  //   hackIframe.style.display = 'none'
  //   hackIframe.src = '/static/html/fixIosTitle.html?r=' + Math.random()
  //   document.body.appendChild(hackIframe)
  //   setTimeout(() => {
  //     document.body.removeChild(hackIframe)
  //   }, 300)
  // }
});

export default router
