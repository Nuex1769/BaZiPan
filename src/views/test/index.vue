<template>
  <div>
    <div>APP交互方法名字：{{ methodName }}</div>
    <div>
      <input v-model="methodName" placeholder="输入方法名字" />
      <button @click="toTigger">触发</button>
    </div>

    <div>寻找方法名字：</div>
    <div>
      <div>
        <input v-model="JSMethodName" placeholder="输入方法名字" />
      </div>
      <div>
        <input v-model="JSMethodParamKey" placeholder="输入入参名字" />
      </div>
      <div>
        <input v-model="JSMethodParamValue" placeholder="输入入参值" />
      </div>
      <button @click="findJSMethod">触发</button>
    </div>
    <div>触发结果：{{ callBackMsg }}</div>

    <div>脚本是否已近加载：{{ isReady }}</div>
  </div>
</template>

<script>
// eslint-disable-next-line no-unused-vars
let callMe = function (param) {
  console.log('参数', param)
  return param
}

export default {
  data() {
    return {
      methodName: '',
      JSMethodName: 'callMe',
      JSMethodParamKey: '',
      JSMethodParamValue: '',
      callBackMsg: '',
      // 脚本是否已经加载
      isReady: false
    }
  },
  created() {
    window['isScriptReady'] = () => {
      this.isReady = true
    }
  },
  methods: {
    toTigger() {
      this.appMethod()
    },
    appMethod(params = {}) {
      // 判断运行平台
      const isIos = () => !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)
      if (isIos()) {
        window.webkit.messageHandlers[this.methodName].postMessage(JSON.stringify(params))
      } else {
        window.Android_Method[this.methodName](JSON.stringify(params))
      }
    },
    findJSMethod() {
      let param = {}
      param[this.JSMethodParamKey] = this.JSMethodParamValue
      this.callBackMsg = eval(`${this.JSMethodName}(${JSON.stringify(param)})`)
    }
  }
}
</script>

<style></style>
