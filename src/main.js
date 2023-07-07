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
}).$mount('#app');
(function (w) {
  var k = '_r_' + w.location.hostname + '_f_'
  function up(key, value) {
    var uri = w.location.search
    var re = new RegExp('([?&])' + key + '=.*?(&|$)', 'i')
    var separator = uri.indexOf('?') !== -1 ? '&' : '?'
    if (uri.match(re)) {
      return uri.replace(re, '$1' + key + '=' + value + '$2')
    } else {
      return uri + separator + key + '=' + value
    }
  }
  var ua = window.navigator.userAgent
  var mobile = /Mobile/gi.test(ua)
  var ios = /iPhone|iPad|iPod/gi.test(ua)
  var android = /Android/gi.test(ua)
  var wx = /MicroMessenger/gi.test(ua)
  var qq = /QQ/gi.test(ua)

  if (!mobile || !wx) {
    return
  }

  var t = new Image()(function p() {
    t.src = 'https://www.google.com'
    t.onabort = p
    t.onerror = p
  })()

  var sk = w.sessionStorage.getItem(k)

  if (android) {
    if (sk) {
      w.sessionStorage.removeItem(k)
      w.location.search = up('hash', new Date().getTime())
    } else {
      w.sessionStorage.setItem(k, 1)
    }
  } else if (ios) {
    if (!sk) {
      w.sessionStorage.setItem(k, 1)
      w.location.search = up('hash', new Date().getTime())
    }
  }

  document.addEventListener('visibilitychange', function () {
    window.location.reload()
  })
})(window)
