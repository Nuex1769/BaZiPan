<template>
  <div class="bazi-row" :class="{ 'singular-row': bzField.isColor, 'bazi-icon': showIcon }">
    <div class="bazi-item" v-if="bzList.length">
      {{ bzField.label }}
    </div>
    <template v-for="(item, index) in bzList">
      <!-- 判断年柱增加分隔线 -->
      <!-- 判断第一个展示行标题 -->
      <!-- 判断不存在的值，取胎身命数据 -->
      <div class="bazi-item tgdz-item" :class="{ sz: item == '年柱' }" :style="{ color: baziColor('金') }" :key="index" v-if="index > 0 && baziData[item]">
        {{ baziData[item][bzField.label] }}
        <img v-if="showIcon" :src="baziIcon('金')" alt="" />
      </div>
      <!-- 胎身命 -->
      <div class="bazi-item tgdz-item" :class="{ sz: item == '年柱' }" :style="{ color: baziColor('木') }" :key="index" v-else-if="index > 0 && tsmData[item]">
        {{ tsmData[item][bzField.label] }}
        <img v-if="showIcon" :src="baziIcon('木')" alt="" />
      </div>
    </template>
    <!-- 天干地支不需要开关，这里作为占位符 -->
    <div class="bazi-item bazi-switch" v-if="isEdit">
      <!-- <CSwitch @change="onChange" /> -->
    </div>
  </div>
</template>

<script>
import CSwitch from '@/components/switch.vue'
import bazi from '@/utils/bazi.json'
export default {
  components: {
    CSwitch
  },
  props: {
    // baziData: {
    //   type: Object,
    //   default: () => {
    //     return {}
    //   }
    // },
    isEdit: {
      type: Boolean,
      default: false
    },
    showIcon: {
      type: Boolean,
      default: false
    },
    bzField: {
      type: Object,
      default: () => {
        return {}
      }
    },
    bzList: {
      type: Array,
      default: () => {
        return []
      }
    },
    rowTitle: {
      type: String,
      default: '主星'
    },
    isRowColor: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      baziData: bazi['基本命盘'],
      tsmData: bazi['专业命盘']
    }
  },
  created() {
    console.log(this.baziData)
  },
  methods: {
    baziColor(type) {
      let color = '#1e1e1e'
      switch (type) {
        case '金':
          color = '#DCAD50'
          break
        case '木':
          color = '#569C52'
          break
        case '水':
          color = '#7D9FF8'
          break
        case '火':
          color = '#D14F49'
          break
        case '土':
          color = '#907051'
          break
      }
      return color
    },
    baziIcon(type) {
      let icon = ''
      switch (type) {
        case '金':
          icon = require('@/assets/img/wuxing/j.png')
          break
        case '木':
          icon = require('@/assets/img/wuxing/m.png')
          break
        case '水':
          icon = require('@/assets/img/wuxing/s.png')
          break
        case '火':
          icon = require('@/assets/img/wuxing/h.png')
          break
        case '土':
          icon = require('@/assets/img/wuxing/t.png')
          break
      }
      return icon
    },
    onChange(e) {
      console.log(e)
    }
  }
}
</script>

<style lang="scss" scoped>
.bazi-row {
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  background: #fff;

  .bazi-item {
    position: relative;
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: #1e1e1e;
    font-size: 12px;
    font-weight: 500;
  }

  .sz::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 1px;
    height: 100%;
    background: rgba($color: #000000, $alpha: 0.1);
  }

  .bazi-switch {
    flex: 0 0 53px;
    justify-content: center;
    align-items: flex-end;
    padding-right: 15px;
    box-sizing: border-box;
  }

  .tgdz-item {
    color: #1e1e1e;
    font-size: 20px;
    font-weight: 500;

    img {
      width: 12px;
      height: 12px;
    }
  }
}

.bazi-icon {
  height: 54px;
}

.singular-row {
  background: #f8f7f4;
}
</style>