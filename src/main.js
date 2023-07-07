import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import '@/utils/vconsole.js'

Vue.prototype.$prot = process.env

console.log('环境：', process.env)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: (h) => h(App)
}).$mount('#app')
