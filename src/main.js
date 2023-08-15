import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import '@/utils/vconsole.js'

import Toast from 'vant/lib/toast';
import 'vant/lib/toast/style';

Vue.prototype.$prot = process.env
Vue.prototype.$loading = (text) => {
  if (text === "hide") {
    text = "";
    setTimeout(() => {
      Toast.clear();
    });
  }
  Toast.loading({
    message: text || "加载中...",
    duration: 0,
    forbidClick: true,
  });
};
Vue.prototype.$hideLoading = () => {
  Toast.clear();
};
Vue.prototype.$Toast = (text) => {
  setTimeout(() => {
    Toast(text);
  });
};

console.log('环境：', process.env)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: (h) => h(App)
}).$mount('#app')
