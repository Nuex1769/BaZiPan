<template>
  <div>
    <div>方法名字：{{ methodName }}</div>
    <div>
      <input v-model="methodName" placeholder="输入方法名字" />
      <button @click="toTigger">触发</button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      methodName: "",
    };
  },
  methods: {
    toTigger() {
      this.appMethod();
    },
    appMethod(params = {}) {
      // 判断运行平台
      const isIos = () =>
        !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
      if (isIos()) {
        window.webkit.messageHandlers[this.methodName].postMessage(
          JSON.stringify(params)
        );
      } else {
        window.Android_Method[this.methodName](JSON.stringify(params));
      }
    },
  },
};
</script>

<style></style>
