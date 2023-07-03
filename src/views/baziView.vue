<template>
  <div class="bazi-page">
    <customHeader bgColor="#111111" title="八字排盘" :isWhite="true" />
    <tab @change="onChange" />
    <div class="user-info">
      <div class="shenxiao">
        <img src="@/assets/logo.png" alt="" />
        <span>猴</span>
      </div>
      <div class="info">
        <p>张文龙（乾造）</p>
        <p>农历：1992年12月12日2时00分</p>
        <p>阳历：1993年01月23日2时00分</p>
      </div>
      <div class="switch">
        <span>胎命身</span>
      </div>
    </div>
  </div>
</template>
<script>
import customHeader from '@/components/customHeader.vue'
import tab from '@/components/tab.vue'
export default {
  components: {
    customHeader,
    tab
  },
  data() {
    return {
      idEdit: false
    }
  },
  methods: {
    // 1 基本信息 2 基本命盘 3 专业细盘
    onChange(val) {
      console.log(val)
    }
  }
}
</script>

