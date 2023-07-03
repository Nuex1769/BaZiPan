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
        <p class="user-name">
          张文龙
          <span>（乾造）</span>
        </p>
        <p class="birthday1">农历：1992年12月12日2时00分</p>
        <p class="birthday2">阳历：1993年01月23日2时00分</p>
      </div>
      <div class="switch">
        <span>胎命身</span>
        <CSwitch v-model="isShowTMS" @change="onSwitchChange" />
      </div>
    </div>
    <div class="bazi">
      <div class="bz-header">
        <template v-for="(item, index) in bzList">
          <div class="bz-column" :key="index">{{ item }}</div>
        </template>
      </div>
      <div class="bz-row">
        <div class=""></div>
      </div>
    </div>
  </div>
</template>
<script>
import customHeader from '@/components/customHeader.vue'
import CSwitch from '@/components/switch.vue'
import tab from '@/components/tab.vue'
export default {
  components: {
    customHeader,
    CSwitch,
    tab
  },
  data() {
    return {
      idEdit: false,
      isShowTMS: true,
      bzList1: ['时间', '大运', '流年', '年柱', '月柱', '日柱', '时柱'],
      bzList2: ['时间', '胎元', '命宫', '身宫', '年柱', '月柱', '日柱', '时柱'],
      bzField: [
        { label: '主星', field: 'zx' },
        { label: '天干', field: 'tg' },
        { label: '地支', field: 'dz' },
        { label: '藏干', field: 'zg' },
        { label: '副星', field: 'fx' },
        { label: '星运', field: 'xy' },
        { label: '自坐', field: 'zz' },
        { label: '空亡', field: 'kw' },
        { label: '纳音', field: 'ny' }
      ]
    }
  },
  computed: {
    bzList() {
      let arr = [...this.bzList1]
      // 编辑模式增加开关占位符
      if (this.idEdit) {
        arr.push('')
      }
      return this.isShowTMS ? this.bzList2 : arr
    }
  },
  methods: {
    // 1 基本信息 2 基本命盘 3 专业细盘
    onChange(val) {
      console.log(val)
    },
    // 开启/关闭胎命身
    onSwitchChange(e) {
      console.log(e, this.isShowTMS)
    }
  }
}
</script>
<style lang="scss" scoped>
p {
  margin: 0;
}
.user-info {
  display: flex;
  height: 100px;
  background: rgba($color: #111111, $alpha: 0.9);
  padding: 0 20px 0 15px;
  box-sizing: border-box;

  .shenxiao {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-right: 14px;

    img {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: #fff;
    }

    span {
      margin-top: 5px;
      color: #d8d8d8;
      font-size: 12px;
      font-weight: 400;
    }
  }

  .info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;

    .user-name {
      color: #d8d8d8;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 3px;
    }
    .user-name span {
      color: #d8d8d8;
      font-size: 12px;
      font-weight: 400;
    }

    .birthday1,
    .birthday2 {
      color: #d8d8d8ff;
      font-size: 12px;
      font-weight: 400;
    }

    .birthday1 {
      margin-top: 8px;
    }
    .birthday2 {
      margin-top: 4px;
    }
  }

  .switch {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-end;
    color: #d8d8d8ff;
    font-size: 14px;
    font-weight: 500;

    span {
      margin-bottom: 10px;
    }
  }
}

.bz-header {
  display: flex;
  height: 36px;
  align-items: center;
  background: #d8bf8f;

  .bz-column {
    flex: 1;
    color: #1e1e1e;
    font-size: 12px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
