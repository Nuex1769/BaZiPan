<template>
  <div class="switch-box" :class="[isOpen ? 'open-switch' : '', sizeType]" @click="change">
    <div :class="[isOpen ? 'open-dot' : 'dot']"></div>
  </div>
</template>

<script>
export default {
  props: {
    value: Boolean,
    sizeType: {
      type: String,
      default: 'mini' // mini 小 middle 中 default 大
    }
  },
  // 这里用来定义v-model的值
  model: {
    prop: 'value', // v-model对应的属性
    event: 'change' // v-model对应的事件
  },
  data() {
    return {
      isOpen: false
    }
  },
  created() {
    this.isOpen = this.value
  },
  methods: {
    change() {
      this.isOpen = !this.isOpen
      this.$emit('change', this.isOpen)
    }
  }
}
</script>

<style lang="scss">
.switch-box {
  width: 40px;
  height: 22px;
  border-radius: 22px;
  background: #dbdbe2;
  padding: 2px;
  box-sizing: border-box;

  .dot {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    animation: closeDot 0.25s linear;
  }
}

.open-switch {
  background: #d9bf8f;

  .open-dot {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    animation: openDot 0.25s linear forwards;
  }
}

.mini {
  position: relative;
  width: 36px !important;
  height: 16px !important;

  .dot {
    width: 12px;
    height: 12px;
  }

  .open-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #fff;
    animation: openDot 0.25s linear forwards;
  }
}

.middle {
  position: relative;
  width: 40px !important;
  height: 16px !important;

  .dot {
    width: 12px;
    height: 12px;
  }

  .open-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #fff;
    animation: openDot 0.25s linear forwards;
  }
}

@keyframes closeDot {
  0% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(0);
  }
}
@keyframes openDot {
  0% {
    // transform: translateX(0);
    margin-left: 0;
  }

  100% {
    margin-left: calc(100%);
    transform: translateX(-100%);
  }
}
</style>